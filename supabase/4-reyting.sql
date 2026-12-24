-- O‘rgan, 4-bosqich: ball, daraja va guruh reytingi.
-- 3-vazifalar.sql dan keyin. SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi.
-- Ballni faqat baza hisoblaydi: mashq turi 10 gacha, kutubxona darsi 10 gacha (ikkalasida faqat oshgan qismi),
-- vazifa bahosining yarmi (50 gacha), kunida 10 ta to‘g‘ri javob uchun 5. Hafta dushanba 00:00 da (Toshkent) boshlanadi.
begin;
create table if not exists public.points(
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('mashq','dars','vazifa','kun')),
  ref text not null, week date not null, pts integer not null check (pts >= 0),
  primary key (user_id, kind, ref, week)
);
create index if not exists points_week on public.points(week, user_id);
create table if not exists public.point_days(              -- bugungi to‘g‘ri javoblar va mashq balli (kunlik chegara uchun)
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null, correct integer not null default 0, used integer not null default 0,
  primary key (user_id, day)
);
alter table public.points enable row level security;
alter table public.point_days enable row level security;
revoke all on public.points, public.point_days from public, anon, authenticated;   -- faqat pastdagi amallar orqali ko‘rinadi

create or replace function public.tk_day() returns date
language sql stable set search_path = '' as $$ select (now() at time zone 'Asia/Tashkent')::date $$;
create or replace function public.tk_week() returns date
language sql stable set search_path = '' as $$ select date_trunc('week', now() at time zone 'Asia/Tashkent')::date $$;

-- shu ish uchun oldin berilganidan ko‘pi bo‘lsa, faqat farqini qo‘shadi
create or replace function public.award(uid uuid, k text, r text, target integer, room integer default 1000) returns integer
language plpgsql security definer set search_path = '' as $$
declare d integer;
begin
  select least(target - coalesce(sum(pts), 0), room) into d from public.points where user_id = uid and kind = k and ref = r;
  if d <= 0 then return 0; end if;
  insert into public.points as p(user_id, kind, ref, week, pts) values (uid, k, r, public.tk_week(), d)
    on conflict (user_id, kind, ref, week) do update set pts = p.pts + excluded.pts;
  return d;
end $$;
create or replace function public.add_correct(uid uuid, n integer) returns void
language plpgsql security definer set search_path = '' as $$
declare c integer;
begin
  if n <= 0 then return; end if;
  insert into public.point_days as d(user_id, day, correct) values (uid, public.tk_day(), least(n, 10000))
    on conflict (user_id, day) do update set correct = least(d.correct + excluded.correct, 100000) returning correct into c;
  if c >= 10 then perform public.award(uid, 'kun', public.tk_day()::text, 5); end if;
end $$;
-- natija ichidan o‘qish: buzuq qiymatlar tashlab ketiladi
create or replace function public.best_points(d jsonb) returns table(ref text, target integer)
language sql immutable set search_path = '' as $$
  select e.key, round(least(greatest(e.value::text::numeric, 0), 100) / 10)::int
  from jsonb_each(case when jsonb_typeof(d->'best') = 'object' then d->'best' else '{}' end) e
  where jsonb_typeof(e.value) = 'number' and e.key ~ '^x([1-9]|[1-3][0-9]|4[0-2])(t|p|pp|wf|wp|ga|gb|gc|gd|exam)$'
$$;
create or replace function public.right_answers(d jsonb) returns integer
language sql immutable set search_path = '' as $$
  select coalesce(sum(least(greatest((e.value->0)::text::numeric, 0), 100000)), 0)::int
  from jsonb_each(case when jsonb_typeof(d->'st') = 'object' then d->'st' else '{}' end) e
  where jsonb_typeof(e.value) = 'array' and jsonb_typeof(e.value->0) = 'number'
$$;
-- Destination B1 mashqlari brauzerda tekshiriladi, shuning uchun ularga kuniga 150 ball chegara bor (qolgani ertasiga qo‘shiladi)
create or replace function public.on_progress_points() returns trigger
language plpgsql security definer set search_path = '' as $$
declare f record; u integer;
begin
  begin
    perform public.add_correct(new.user_id, public.right_answers(new.data) - case when tg_op = 'UPDATE' then public.right_answers(old.data) else 0 end);
    insert into public.point_days(user_id, day) values (new.user_id, public.tk_day()) on conflict do nothing;
    select used into u from public.point_days where user_id = new.user_id and day = public.tk_day() for update;
    for f in select b.ref, b.target from public.best_points(new.data) b
      left join (select ref, sum(pts) s from public.points where user_id = new.user_id and kind = 'mashq' group by ref) h on h.ref = b.ref
      where b.target > coalesce(h.s, 0) order by b.ref loop
      exit when u >= 150;
      u := u + public.award(new.user_id, 'mashq', f.ref, f.target, 150 - u);
    end loop;
    update public.point_days set used = u where user_id = new.user_id and day = public.tk_day() and used <> u;
  exception when others then raise warning 'ball: %', sqlerrm;      -- ball xatosi natijani saqlashga xalaqit bermaydi
  end;
  return null;
end $$;
drop trigger if exists organ_points on public.progress;
create trigger organ_points after insert or update of data on public.progress for each row execute function public.on_progress_points();

create or replace function public.on_lesson_points() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.total > 0 then
    perform public.add_correct(new.user_id, new.best - case when tg_op = 'UPDATE' then old.best else 0 end);
    perform public.award(new.user_id, 'dars', new.lesson_id::text, round(10.0 * least(new.best, new.total) / new.total)::int);
  end if;
  return null;
end $$;
drop trigger if exists organ_points on public.lesson_results;
create trigger organ_points after insert or update of best, total on public.lesson_results for each row execute function public.on_lesson_points();

-- vazifa: ustoz bahoni tuzatsa, ball ham o‘zgaradi; ish qaytarilsa, ball olib qo‘yiladi
create or replace function public.on_grade_points() returns trigger
language plpgsql security definer set search_path = '' as $$
declare uid uuid;
begin
  if tg_op = 'DELETE' then delete from public.points where kind = 'vazifa' and ref = old.submission_id::text; return null; end if;
  select user_id into uid from public.submissions where id = new.submission_id;
  update public.points set pts = round(new.score / 2.0)::int where user_id = uid and kind = 'vazifa' and ref = new.submission_id::text;
  if not found then insert into public.points(user_id, kind, ref, week, pts) values (uid, 'vazifa', new.submission_id::text, public.tk_week(), round(new.score / 2.0)::int); end if;
  return null;
end $$;
drop trigger if exists organ_points on public.grades;
create trigger organ_points after insert or update of score or delete on public.grades for each row execute function public.on_grade_points();

-- ---------- ko‘rish ----------
-- o‘z ballim va guruhlarimdagi o‘rnim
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
    'units', (select count(*) from (select l.unit_id from public.lessons l where l.published and exists(select 1 from public.exercises e where e.lesson_id = l.id and not e.note)
        group by l.unit_id having bool_and(exists(select 1 from public.lesson_results r where r.lesson_id = l.id and r.user_id = me and r.total > 0 and r.best * 10 >= r.total * 7))) q),
    'groups', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'name', x.name, 'mine', x.mine, 'place', x.place, 'size', x.size) order by x.mine desc, x.created_at), '[]') from (
      select g.id, g.name, g.created_at, g.teacher_id = me as mine, (select count(*) from public.group_members m join public.profiles p on p.id = m.user_id where m.group_id = g.id and not p.blocked) as size,
        case when g.teacher_id <> me then 1 + (select count(*) from (select m.user_id from public.group_members m join public.profiles p on p.id = m.user_id and not p.blocked join public.points t on t.user_id = m.user_id and t.week = w
          where m.group_id = g.id group by m.user_id having sum(t.pts) > (select coalesce(sum(pts), 0) from public.points where user_id = me and week = w)) b) end as place
      from public.groups g where not g.archived and ((g.teacher_id = me and public.is_staff()) or exists(select 1 from public.group_members m where m.group_id = g.id and m.user_id = me))) x));
end $$;
-- guruh reytingi: faqat ism va ball, login ham, id ham chiqmaydi. Faqat a’zolar va guruh ustozi ko‘radi
create or replace function public.group_rating(gid uuid, weekly boolean) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.in_group(gid) or public.teaches(gid)) then raise exception 'not_allowed'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('place', r.place, 'name', r.name, 'pts', r.pts, 'me', r.uid = auth.uid()) order by r.place, r.name), '[]') from (
    select p.id uid, p.name, coalesce(sum(t.pts), 0) pts, rank() over (order by coalesce(sum(t.pts), 0) desc) place
    from public.group_members m join public.profiles p on p.id = m.user_id left join public.points t on t.user_id = p.id and (not weekly or t.week = public.tk_week())
    where m.group_id = gid and not p.blocked group by p.id, p.name) r);
end $$;

-- ---------- oldingi natijalar: umumiy ballga qo‘shiladi, shu haftaning poygasi esa noldan boshlanadi ----------
do $$ begin
  if not exists(select 1 from public.points) then
    insert into public.points(user_id, kind, ref, week, pts) select p.user_id, 'mashq', b.ref, public.tk_week() - 7, b.target from public.progress p, public.best_points(p.data) b where b.target > 0;
    insert into public.points(user_id, kind, ref, week, pts) select user_id, 'dars', lesson_id::text, public.tk_week() - 7, round(10.0 * least(best, total) / total)::int from public.lesson_results where total > 0 and best > 0;
    insert into public.points(user_id, kind, ref, week, pts) select s.user_id, 'vazifa', s.id::text, date_trunc('week', g.graded_at at time zone 'Asia/Tashkent')::date, round(g.score / 2.0)::int from public.grades g join public.submissions s on s.id = g.submission_id;
  end if;
end $$;

revoke execute on function public.tk_day(), public.tk_week(), public.award(uuid, text, text, integer, integer), public.add_correct(uuid, integer), public.best_points(jsonb), public.right_answers(jsonb),
  public.on_progress_points(), public.on_lesson_points(), public.on_grade_points(), public.my_points(), public.group_rating(uuid, boolean) from public, anon, authenticated;
grant execute on function public.my_points(), public.group_rating(uuid, boolean) to authenticated;
commit;
