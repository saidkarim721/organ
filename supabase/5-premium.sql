-- O‘rgan, 5-bosqich: tekin va premium mashqlar, savolma-savol o‘yin.
-- 4-reyting.sql dan keyin. SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi.
-- Mashqlarning o‘zi bu yerda yo‘q: repo ochiq, premium savollar esa faqat bazada turadi.
begin;
alter table public.lessons add column if not exists access text not null default 'group' check (access in ('group','free','premium'));
alter table public.lessons add column if not exists code text unique;      -- tayyor mashqlar shu belgi bilan yangilanadi
create table if not exists public.premium(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  until timestamptz, asked_at timestamptz
);
create table if not exists public.settings(
  key text primary key check (key in ('premium_info')),
  value text not null check (char_length(value) <= 1000)
);
create table if not exists public.play_runs(               -- boshlangan o‘yin: birinchi javob hisobga olinadi
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  given jsonb not null default '{}', primary key (user_id, lesson_id)
);
alter table public.premium enable row level security;
alter table public.settings enable row level security;
alter table public.play_runs enable row level security;
revoke all on public.premium, public.settings, public.play_runs from public, anon, authenticated;
grant select on public.premium to authenticated;
grant select on public.settings to anon, authenticated;
drop policy if exists "premium: o‘ziniki yoki admin" on public.premium;
create policy "premium: o‘ziniki yoki admin" on public.premium for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists "sozlama: hamma ko‘radi" on public.settings;
create policy "sozlama: hamma ko‘radi" on public.settings for select to anon, authenticated using (true);

-- ---------- kim nimani ochadi ----------
create or replace function public.has_premium() returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_staff() or (public.is_active() and exists(select 1 from public.premium where user_id = (select auth.uid()) and until > now()))
$$;
-- tekin: har kirgan odam; premium: obunachi va ustoz; guruh: ustoz va guruh a’zosi (avvalgidek)
create or replace function public.lesson_open(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_admin() or exists(select 1 from public.lessons l where l.id = target and l.published
    and case l.access when 'free' then public.is_active() when 'premium' then public.has_premium() else public.can_read() end)
$$;
drop policy if exists "dars: ochiq dars yoki admin" on public.lessons;
create policy "dars: ochiq dars yoki admin" on public.lessons for select to authenticated
  using ((select public.is_admin()) or (published and case access when 'free' then (select public.is_active()) when 'premium' then (select public.has_premium()) else (select public.can_read()) end));
create or replace function public.can_open_material(path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_admin() or exists(select 1 from public.lessons l where (l.audio = path or l.image = path) and public.lesson_open(l.id))
$$;
drop policy if exists "organ materials: o‘qish" on storage.objects;
create policy "organ materials: o‘qish" on storage.objects for select to authenticated using (bucket_id = 'materials' and public.can_open_material(name));

-- bo‘limdagi darslar ro‘yxati. Yopiq premium darsning faqat nomi va savollar soni ko‘rinadi
create or replace function public.unit_lessons(uid text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_active() then raise exception 'not_allowed'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'kind', x.kind, 'title', x.title, 'sort', x.sort, 'published', x.published, 'access', x.access, 'open', x.op, 'n', x.n) order by x.sort, x.id), '[]')
    from (select l.*, public.lesson_open(l.id) op, (select count(*) from public.exercises e where e.lesson_id = l.id and not e.note) n from public.lessons l where l.unit_id = uid) x
    where x.op or (x.published and x.access = 'premium'));
end $$;

-- ---------- o‘yin: savolma-savol ----------
create or replace function public.play_start(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.lesson_open(target) or not exists(select 1 from public.lessons where id = target and access <> 'group') then raise exception 'not_allowed'; end if;
  perform public.hit('play_start', 200, 3600);
  insert into public.play_runs(user_id, lesson_id) values (auth.uid(), target) on conflict (user_id, lesson_id) do update set given = '{}';
end $$;
-- javobni tekshiradi va to‘g‘risini aytadi. Shu o‘yinda ikkinchi javob hisobga olinmaydi, oxirgi savolda natija yoziladi
create or replace function public.play_answer(target uuid, ex uuid, given text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare g jsonb; keys text[]; good boolean; t int; r int; res public.lesson_results;
begin
  if not public.lesson_open(target) then raise exception 'not_allowed'; end if;
  if char_length(coalesce(given, '')) > 500 then raise exception 'bad_question'; end if;
  perform public.hit('play_answer', 3000, 3600);
  select p.given into g from public.play_runs p where p.user_id = auth.uid() and p.lesson_id = target for update;
  if g is null then raise exception 'no_run'; end if;
  select k.answers into keys from public.answer_keys k join public.exercises e on e.id = k.exercise_id where e.id = ex and e.lesson_id = target;
  if keys is null then raise exception 'not_found'; end if;
  if g ? ex::text then good := (g->>ex::text)::boolean;
  else
    good := public.norm_answer(given) <> '' and exists(select 1 from unnest(keys) a where public.norm_answer(a) = public.norm_answer(given));
    g := g || jsonb_build_object(ex::text, good);
    update public.play_runs p set given = g where p.user_id = auth.uid() and p.lesson_id = target;
  end if;
  select count(*), count(*) filter (where (g->>e.id::text)::boolean) into t, r from public.exercises e where e.lesson_id = target and not e.note;
  if (select count(*) from public.exercises e where e.lesson_id = target and not e.note and g ? e.id::text) < t then
    return jsonb_build_object('ok', good, 'answers', to_jsonb(keys));
  end if;
  delete from public.play_runs p where p.user_id = auth.uid() and p.lesson_id = target;
  insert into public.lesson_results as lr(user_id, lesson_id, best, total, tries) values (auth.uid(), target, r, t, 1)
    on conflict (user_id, lesson_id) do update set tries = lr.tries + 1, updated_at = now(), total = t,
      best = case when lr.revealed then least(lr.best, t) else greatest(least(lr.best, t), r) end
    returning * into res;
  return jsonb_build_object('ok', good, 'answers', to_jsonb(keys), 'right', r, 'total', t, 'best', res.best);
end $$;

-- ---------- premium berish ----------
create or replace function public.request_premium() returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.hit('request_premium', 5, 86400);
  insert into public.premium(user_id, asked_at) values (auth.uid(), now()) on conflict (user_id) do update set asked_at = now();
end $$;
-- months: 1–24 oy qo‘shadi, 0 premiumni bekor qiladi, -1 faqat so‘rovni yopadi
create or replace function public.admin_set_premium(target uuid, months integer) returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare d timestamptz;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if months is null or months < -1 or months > 24 then raise exception 'bad_question'; end if;
  if not exists(select 1 from public.profiles where id = target) then raise exception 'not_found'; end if;
  insert into public.premium as p(user_id, until) values (target, case when months > 0 then now() + make_interval(months => months) end)
    on conflict (user_id) do update set asked_at = null, until = case when months > 0 then greatest(p.until, now()) + make_interval(months => months) when months < 0 then p.until end
    returning until into d;
  perform public.log_admin(case when months > 0 then 'premium_on' when months = 0 then 'premium_off' else 'premium_no' end, target, case when months > 0 then months || ' oy' end);
  return d;
end $$;
create or replace function public.admin_premium_info(info text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  insert into public.settings(key, value) values ('premium_info', btrim(info)) on conflict (key) do update set value = excluded.value;
  perform public.log_admin('premium_info', null);
end $$;

-- ---------- darsni saqlash: kimga ochiqligi ham yoziladi ----------
create or replace function public.save_lesson(p jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare lid uuid := nullif(p->>'id','')::uuid; q jsonb; n int := 0; eid uuid; opts text[]; ans text[]; is_note boolean;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if jsonb_typeof(coalesce(p->'questions','[]')) <> 'array' or jsonb_array_length(coalesce(p->'questions','[]')) > 200 then raise exception 'bad_question'; end if;
  if lid is null then
    insert into public.lessons(unit_id, kind, title, body, audio, image, access, sort, published)
      values (p->>'unit_id', p->>'kind', btrim(p->>'title'), coalesce(p->>'body',''), nullif(p->>'audio',''), nullif(p->>'image',''), coalesce(nullif(p->>'access',''), 'group'),
        coalesce((select max(l.sort) from public.lessons l where l.unit_id = p->>'unit_id'), 0) + 1, coalesce((p->>'published')::boolean, false))
      returning id into lid;
  else
    update public.lessons set kind = p->>'kind', title = btrim(p->>'title'), body = coalesce(p->>'body',''), audio = nullif(p->>'audio',''),
      image = nullif(p->>'image',''), access = coalesce(nullif(p->>'access',''), access), published = coalesce((p->>'published')::boolean, false), updated_at = now() where id = lid;
    if not found then raise exception 'not_found'; end if;
    delete from public.exercises where lesson_id = lid;
    delete from public.play_runs where lesson_id = lid;
  end if;
  for q in select value from jsonb_array_elements(coalesce(p->'questions','[]')) loop
    n := n + 1; is_note := coalesce((q->>'note')::boolean, false);
    opts := array(select btrim(o.v) from jsonb_array_elements_text(coalesce(q->'options','[]')) with ordinality o(v, i) where btrim(o.v) <> '' order by o.i);
    ans := array(select btrim(a.v) from jsonb_array_elements_text(coalesce(q->'answers','[]')) with ordinality a(v, i) where public.norm_answer(a.v) <> '' order by a.i);
    if is_note then opts := '{}';
    elsif cardinality(ans) = 0 or cardinality(opts) = 1 or (cardinality(opts) > 1 and not ans <@ opts) then raise exception 'bad_question' using detail = n::text; end if;
    insert into public.exercises(lesson_id, sort, note, prompt, options) values (lid, n, is_note, btrim(q->>'prompt'), opts) returning id into eid;
    if not is_note then insert into public.answer_keys(exercise_id, answers) values (eid, ans); end if;
  end loop;
  return lid;
end $$;

-- ---------- “tugatilgan unit” hisobida yopiq premium darslar talab qilinmaydi ----------
create or replace function public.my_points() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid(); w date := public.tk_week();
begin
  if not public.is_active() then raise exception 'not_allowed'; end if;
  return jsonb_build_object(
    'total', (select coalesce(sum(pts), 0) from public.points where user_id = me),
    'week', (select coalesce(sum(pts), 0) from public.points where user_id = me and week = w),
    'kinds', (select coalesce(jsonb_object_agg(k.kind, k.s), '{}') from (select kind, sum(pts) s from public.points where user_id = me group by kind) k),
    'correct', (select coalesce(max(correct), 0) from public.point_days where user_id = me and day = public.tk_day()),
    'avg', (select round(avg(g.score)) from public.grades g join public.submissions s on s.id = g.submission_id where s.user_id = me),
    'units', (select count(*) from (select l.unit_id from public.lessons l where l.published and (l.access <> 'premium' or public.has_premium()) and exists(select 1 from public.exercises e where e.lesson_id = l.id and not e.note)
        group by l.unit_id having bool_and(exists(select 1 from public.lesson_results r where r.lesson_id = l.id and r.user_id = me and r.total > 0 and r.best * 10 >= r.total * 7))) q),
    'groups', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'name', x.name, 'mine', x.mine, 'place', x.place, 'size', x.size) order by x.mine desc, x.created_at), '[]') from (
      select g.id, g.name, g.created_at, g.teacher_id = me as mine, (select count(*) from public.group_members m join public.profiles p on p.id = m.user_id where m.group_id = g.id and not p.blocked) as size,
        case when g.teacher_id <> me then 1 + (select count(*) from (select m.user_id from public.group_members m join public.profiles p on p.id = m.user_id and not p.blocked join public.points t on t.user_id = m.user_id and t.week = w
          where m.group_id = g.id group by m.user_id having sum(t.pts) > (select coalesce(sum(pts), 0) from public.points where user_id = me and week = w)) b) end as place
      from public.groups g where not g.archived and ((g.teacher_id = me and public.is_staff()) or exists(select 1 from public.group_members m where m.group_id = g.id and m.user_id = me))) x));
end $$;

-- ---------- tayyor mashqlarni yuklash (faqat SQL Editor dan) ----------
create or replace function public.seed_lessons(l jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare x jsonb; q record; lid uuid; eid uuid; n int := 0;
begin
  for x in select value from jsonb_array_elements(l) loop
    continue when not exists(select 1 from public.units where id = x->>'u');
    insert into public.lessons(unit_id, kind, title, body, access, code, sort, published)
      values (x->>'u', x->>'k', x->>'t', coalesce(x->>'b',''), x->>'a', x->>'c', (x->>'s')::int, true)
      on conflict (code) do update set kind = excluded.kind, title = excluded.title, body = excluded.body, access = excluded.access, sort = excluded.sort, updated_at = now()
      returning id into lid;
    delete from public.exercises where lesson_id = lid;
    delete from public.play_runs where lesson_id = lid;
    for q in select value v, ordinality i from jsonb_array_elements(coalesce(x->'q','[]')) with ordinality loop
      insert into public.exercises(lesson_id, sort, prompt, options) values (lid, q.i, q.v->>'p', array(select jsonb_array_elements_text(coalesce(q.v->'o','[]')))) returning id into eid;
      insert into public.answer_keys(exercise_id, answers) values (eid, array(select jsonb_array_elements_text(q.v->'a')));
    end loop;
    n := n + 1;
  end loop;
  return n;
end $$;

revoke execute on function public.has_premium(), public.lesson_open(uuid), public.can_open_material(text), public.unit_lessons(text), public.play_start(uuid), public.play_answer(uuid, uuid, text),
  public.request_premium(), public.admin_set_premium(uuid, integer), public.admin_premium_info(text), public.save_lesson(jsonb), public.my_points(), public.seed_lessons(jsonb) from public, anon, authenticated;
grant execute on function public.has_premium(), public.can_open_material(text), public.unit_lessons(text), public.play_start(uuid), public.play_answer(uuid, uuid, text),
  public.request_premium(), public.admin_set_premium(uuid, integer), public.admin_premium_info(text), public.save_lesson(jsonb), public.my_points() to authenticated;
commit;
