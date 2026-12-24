-- O‘rgan, 2-bosqich: kutubxona. Avval 1-login.sql ishga tushirilgan bo‘lishi kerak.
-- Supabase > SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi: siz o‘zgartirgan nomlar saqlanadi.
begin;
-- ---------- jadvallar ----------
create table if not exists public.books(
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(id) <= 60),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  about text not null default '' check (char_length(about) <= 300),
  levels text[] not null default '{}' check (levels <@ array['A1','A2','B1','B2','C1','C2','IELTS']),
  hue integer not null default 214 check (hue between 0 and 360),
  sort integer not null default 1000
);
create table if not exists public.parts(
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(id) <= 80),
  book_id text not null references public.books(id) on delete restrict,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  grp text not null default '' check (char_length(grp) <= 40),
  levels text[] not null default '{}' check (levels <@ array['A1','A2','B1','B2','C1','C2','IELTS']),
  sections text[] not null default '{}' check (sections <@ array['lesson','words','reading','listening','writing','speaking']),
  note text not null default '' check (char_length(note) <= 300),
  sort integer not null default 1000
);
create table if not exists public.units(
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(id) <= 100),
  part_id text not null references public.parts(id) on delete restrict,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  sort integer not null default 1000,
  ready boolean not null default false            -- darsi bor-yo‘qligini baza o‘zi belgilaydi
);
create table if not exists public.lessons(
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references public.units(id) on delete restrict,
  kind text not null check (kind in ('lesson','words','reading','listening','writing','speaking')),
  title text not null check (char_length(btrim(title)) between 1 and 160),
  body text not null default '' check (char_length(body) <= 100000),
  audio text check (char_length(audio) <= 300),
  image text check (char_length(image) <= 300),
  sort integer not null default 1000,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);
create table if not exists public.exercises(
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  sort integer not null,
  note boolean not null default false,             -- true: savol emas, sarlavha yoki ko‘rsatma
  prompt text not null check (char_length(btrim(prompt)) between 1 and 2000),
  options text[] not null default '{}' check (cardinality(options) <= 12)
);
create table if not exists public.answer_keys(
  exercise_id uuid primary key references public.exercises(id) on delete cascade,
  answers text[] not null check (cardinality(answers) between 1 and 20)
);
create table if not exists public.lesson_results(
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  best integer not null default 0, total integer not null default 0, tries integer not null default 0,
  revealed boolean not null default false,         -- javoblar ko‘rilgach natija oshmaydi
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
create index if not exists parts_book on public.parts(book_id);
create index if not exists units_part on public.units(part_id);
create index if not exists lessons_unit on public.lessons(unit_id);
create index if not exists exercises_lesson on public.exercises(lesson_id);
create index if not exists lesson_results_lesson on public.lesson_results(lesson_id);

-- ---------- yordamchilar ----------
-- Darslarni kim ochadi: hozircha ustoz va admin. 3-bosqichda guruh a’zolari ham qo‘shiladi.
create or replace function public.can_read() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles where id = (select auth.uid()) and role in ('teacher','admin') and not blocked)
$$;
-- katta-kichik harf, ortiqcha probel, tirnoq turi va oxirgi nuqta javobga ta’sir qilmaydi
create or replace function public.norm_answer(t text) returns text
language sql immutable set search_path = '' as $$
  select btrim(regexp_replace(regexp_replace(lower(translate(coalesce(t,''), '‘’ʻʼ`“”–—', '''''''''''""--')), '[[:space:]]+', ' ', 'g'), '[[:space:].,!?;:]+$', ''))
$$;
create or replace function public.mark_ready() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.units u set ready = exists(select 1 from public.lessons l where l.unit_id = u.id and l.published)
    where u.id in (case when tg_op <> 'INSERT' then old.unit_id end, case when tg_op <> 'DELETE' then new.unit_id end);
  return null;
end $$;
drop trigger if exists organ_ready on public.lessons;
create trigger organ_ready after insert or update or delete on public.lessons for each row execute function public.mark_ready();

-- ---------- ruxsatlar (RLS) ----------
do $$ declare t text; begin
  foreach t in array array['books','parts','units','lessons','exercises','answer_keys','lesson_results'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from public, anon, authenticated', t);
  end loop;
  foreach t in array array['books','parts','units'] loop            -- ro‘yxatni hamma ko‘radi, admin o‘zgartiradi
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('drop policy if exists "hamma ko‘radi" on public.%I', t);
    execute format('create policy "hamma ko‘radi" on public.%I for select to anon, authenticated using (true)', t);
    execute format('drop policy if exists "admin qo‘shadi" on public.%I', t);
    execute format('create policy "admin qo‘shadi" on public.%I for insert to authenticated with check ((select public.is_admin()))', t);
    execute format('drop policy if exists "admin o‘zgartiradi" on public.%I', t);
    execute format('create policy "admin o‘zgartiradi" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('drop policy if exists "admin o‘chiradi" on public.%I', t);
    execute format('create policy "admin o‘chiradi" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
  end loop;
end $$;
grant insert, delete, update (title, about, levels, hue, sort) on public.books to authenticated;
grant insert, delete, update (title, grp, levels, sections, note, sort) on public.parts to authenticated;
grant insert (id, part_id, title, sort), delete, update (title, sort) on public.units to authenticated;
grant select, delete on public.lessons to authenticated;
grant select on public.exercises, public.answer_keys, public.lesson_results to authenticated;

drop policy if exists "dars: ochiq dars yoki admin" on public.lessons;
create policy "dars: ochiq dars yoki admin" on public.lessons for select to authenticated
  using ((published and (select public.can_read())) or (select public.is_admin()));
drop policy if exists "dars: admin o‘chiradi" on public.lessons;
create policy "dars: admin o‘chiradi" on public.lessons for delete to authenticated using ((select public.is_admin()));
drop policy if exists "savol: darsi ochiq bo‘lsa" on public.exercises;
create policy "savol: darsi ochiq bo‘lsa" on public.exercises for select to authenticated
  using (exists(select 1 from public.lessons l where l.id = lesson_id));      -- lessons qoidasi bu yerda ham ishlaydi
drop policy if exists "javob: faqat admin" on public.answer_keys;
create policy "javob: faqat admin" on public.answer_keys for select to authenticated using ((select public.is_admin()));
drop policy if exists "natija: faqat o‘ziniki" on public.lesson_results;
create policy "natija: faqat o‘ziniki" on public.lesson_results for select to authenticated using (user_id = (select auth.uid()));

-- ---------- fayllar (audio va rasm) ----------
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
  values ('materials', 'materials', false, 52428800, array['audio/mpeg','audio/mp3','audio/mp4','audio/x-m4a','audio/m4a','audio/aac','audio/ogg','audio/wav','audio/x-wav','audio/webm','image/jpeg','image/png','image/webp','image/gif'])
  on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "organ materials: o‘qish" on storage.objects;
create policy "organ materials: o‘qish" on storage.objects for select to authenticated using (bucket_id = 'materials' and (select public.can_read()));
drop policy if exists "organ materials: admin yuklaydi" on storage.objects;
create policy "organ materials: admin yuklaydi" on storage.objects for insert to authenticated with check (bucket_id = 'materials' and (select public.is_admin()));
drop policy if exists "organ materials: admin o‘chiradi" on storage.objects;
create policy "organ materials: admin o‘chiradi" on storage.objects for delete to authenticated using (bucket_id = 'materials' and (select public.is_admin()));

-- ---------- amallar ----------
-- darsni savollari va javoblari bilan bir yo‘la saqlaydi
create or replace function public.save_lesson(p jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare lid uuid := nullif(p->>'id','')::uuid; q jsonb; n int := 0; eid uuid; opts text[]; ans text[]; is_note boolean;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if jsonb_typeof(coalesce(p->'questions','[]')) <> 'array' or jsonb_array_length(coalesce(p->'questions','[]')) > 200 then raise exception 'bad_question'; end if;
  if lid is null then
    insert into public.lessons(unit_id, kind, title, body, audio, image, sort, published)
      values (p->>'unit_id', p->>'kind', btrim(p->>'title'), coalesce(p->>'body',''), nullif(p->>'audio',''), nullif(p->>'image',''),
        coalesce((select max(l.sort) from public.lessons l where l.unit_id = p->>'unit_id'), 0) + 1, coalesce((p->>'published')::boolean, false))
      returning id into lid;
  else
    update public.lessons set kind = p->>'kind', title = btrim(p->>'title'), body = coalesce(p->>'body',''), audio = nullif(p->>'audio',''),
      image = nullif(p->>'image',''), published = coalesce((p->>'published')::boolean, false), updated_at = now() where id = lid;
    if not found then raise exception 'not_found'; end if;
    delete from public.exercises where lesson_id = lid;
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

create or replace function public.lesson_open(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.lessons l where l.id = target and ((l.published and public.can_read()) or public.is_admin()))
$$;
-- javoblarni bazada tekshiradi: qaysi savol to‘g‘riligini aytadi, to‘g‘ri javobning o‘zini bermaydi
create or replace function public.check_lesson(target uuid, given jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare ok jsonb; r int; t int; res public.lesson_results;
begin
  if not public.lesson_open(target) then raise exception 'not_allowed'; end if;
  if given is null or jsonb_typeof(given) <> 'object' or octet_length(given::text) > 100000 then raise exception 'bad_question'; end if;
  select coalesce(jsonb_object_agg(x.id, x.good), '{}'), count(*) filter (where x.good), count(*) into ok, r, t from (
    select e.id, public.norm_answer(given->>e.id::text) <> '' and exists(select 1 from unnest(k.answers) a where public.norm_answer(a) = public.norm_answer(given->>e.id::text)) as good
    from public.exercises e join public.answer_keys k on k.exercise_id = e.id where e.lesson_id = target) x;
  if t = 0 then raise exception 'not_found'; end if;
  insert into public.lesson_results as lr(user_id, lesson_id, best, total, tries) values (auth.uid(), target, r, t, 1)
    on conflict (user_id, lesson_id) do update set tries = lr.tries + 1, updated_at = now(),
      best = case when lr.revealed then least(lr.best, t) else greatest(least(lr.best, t), r) end, total = t
    returning * into res;
  return jsonb_build_object('ok', ok, 'right', r, 'total', t, 'best', res.best, 'revealed', res.revealed);
end $$;
-- to‘g‘ri javoblar faqat kamida bir marta urinib ko‘rgandan keyin ochiladi
create or replace function public.reveal_lesson(target uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not public.lesson_open(target) then raise exception 'not_allowed'; end if;
  update public.lesson_results set revealed = true where user_id = auth.uid() and lesson_id = target;
  if not found then raise exception 'not_allowed'; end if;
  return (select coalesce(jsonb_object_agg(e.id, to_jsonb(k.answers)), '{}') from public.exercises e join public.answer_keys k on k.exercise_id = e.id where e.lesson_id = target);
end $$;
revoke execute on function public.can_read(), public.norm_answer(text), public.mark_ready(), public.save_lesson(jsonb), public.lesson_open(uuid),
  public.check_lesson(uuid, jsonb), public.reveal_lesson(uuid) from public, anon, authenticated;
grant execute on function public.can_read(), public.save_lesson(jsonb), public.check_lesson(uuid, jsonb), public.reveal_lesson(uuid) to authenticated;

-- ---------- boshlang‘ich ro‘yxat ----------
-- Faqat kitob va unit nomlari. Kitob matnini admin saytdan yuklaydi.
insert into public.books(id,title,about,levels,hue,sort) values
('destination','Destination','Grammatika va lug‘at: tushuntirish, keyin mashq','{"B1","B2","C1","C2"}',214,1),
('words4000','4000 Essential English Words','Eng kerakli 4000 so‘z, har unitda matn bilan','{"A2","B1","B2","C1"}',32,2),
('reading-challenge','Reading Challenge','Qiziqarli matnlar va o‘qib tushunish savollari','{"B1","B2"}',172,3),
('listening-strategies','Listening Strategies for the IELTS Test','IELTS Listening uchun usullar va mashqlar','{"IELTS"}',262,4),
('cambridge-ielts','Cambridge IELTS','1 dan 21 gacha to‘liq imtihon testlari','{"IELTS"}',354,5)
on conflict (id) do nothing;
insert into public.parts(id,book_id,title,grp,levels,sections,note,sort) values
('destination-b1','destination','B1','','{"B1"}','{}','',1),
('destination-b2','destination','B2','','{"B2"}','{}','',2),
('destination-c1c2','destination','C1&C2','','{"C1","C2"}','{}','',3),
('words-1','words4000','1','','{"A2"}','{}','',1),
('words-2','words4000','2','','{"A2"}','{}','',2),
('words-3','words4000','3','','{"B1"}','{}','',3),
('words-4','words4000','4','','{"B2"}','{}','',4),
('words-5','words4000','5','','{"B2"}','{}','',5),
('words-6','words4000','6','','{"C1"}','{}','',6),
('rc-1','reading-challenge','1','','{"B1"}','{}','',1),
('rc-2','reading-challenge','2','','{"B1","B2"}','{}','',2),
('rc-3','reading-challenge','3','','{"B2"}','{}','',3),
('listening-strategies-1','listening-strategies','Listening Strategies for the IELTS Test','','{"IELTS"}','{}','',1),
('cam-ac-1','cambridge-ielts','1','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',1),
('cam-ac-2','cambridge-ielts','2','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',2),
('cam-ac-3','cambridge-ielts','3','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',3),
('cam-ac-4','cambridge-ielts','4','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',4),
('cam-ac-5','cambridge-ielts','5','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',5),
('cam-ac-6','cambridge-ielts','6','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',6),
('cam-ac-7','cambridge-ielts','7','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',7),
('cam-ac-8','cambridge-ielts','8','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',8),
('cam-ac-9','cambridge-ielts','9','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',9),
('cam-ac-10','cambridge-ielts','10','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',10),
('cam-ac-11','cambridge-ielts','11','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',11),
('cam-ac-12','cambridge-ielts','12','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',12),
('cam-ac-13','cambridge-ielts','13','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',13),
('cam-ac-14','cambridge-ielts','14','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',14),
('cam-ac-15','cambridge-ielts','15','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',15),
('cam-ac-16','cambridge-ielts','16','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',16),
('cam-ac-17','cambridge-ielts','17','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',17),
('cam-ac-18','cambridge-ielts','18','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',18),
('cam-ac-19','cambridge-ielts','19','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',19),
('cam-ac-20','cambridge-ielts','20','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',20),
('cam-ac-21','cambridge-ielts','21','Academic','{"IELTS"}','{"listening","reading","writing","speaking"}','',21),
('cam-gt-1','cambridge-ielts','1','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',22),
('cam-gt-2','cambridge-ielts','2','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',23),
('cam-gt-3','cambridge-ielts','3','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',24),
('cam-gt-4','cambridge-ielts','4','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',25),
('cam-gt-5','cambridge-ielts','5','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',26),
('cam-gt-6','cambridge-ielts','6','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',27),
('cam-gt-7','cambridge-ielts','7','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',28),
('cam-gt-8','cambridge-ielts','8','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',29),
('cam-gt-9','cambridge-ielts','9','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',30),
('cam-gt-10','cambridge-ielts','10','General Training','{"IELTS"}','{"reading","writing"}','Listening va Speaking qismlari shu sonning Academic bo‘limida, ular ikkala imtihon uchun bir xil.',31),
('cam-gt-11','cambridge-ielts','11','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',32),
('cam-gt-12','cambridge-ielts','12','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',33),
('cam-gt-13','cambridge-ielts','13','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',34),
('cam-gt-14','cambridge-ielts','14','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',35),
('cam-gt-15','cambridge-ielts','15','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',36),
('cam-gt-16','cambridge-ielts','16','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',37),
('cam-gt-17','cambridge-ielts','17','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',38),
('cam-gt-18','cambridge-ielts','18','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',39),
('cam-gt-19','cambridge-ielts','19','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',40),
('cam-gt-20','cambridge-ielts','20','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',41),
('cam-gt-21','cambridge-ielts','21','General Training','{"IELTS"}','{"listening","reading","writing","speaking"}','',42)
on conflict (id) do nothing;
insert into public.units(id,part_id,title,sort) values
('destination-b2-1','destination-b2','Present time',1),
('destination-b2-2','destination-b2','Travel and transport',2),
('destination-b2-3','destination-b2','Past time',3),
('destination-b2-4','destination-b2','Hobbies, sport and games',4),
('destination-b2-5','destination-b2','Future time',5),
('destination-b2-6','destination-b2','Science and technology',6),
('destination-b2-7','destination-b2','Articles, countable and uncountable nouns, quantifiers',7),
('destination-b2-8','destination-b2','The media',8),
('destination-b2-9','destination-b2','Conditionals',9),
('destination-b2-10','destination-b2','People and society',10),
('destination-b2-11','destination-b2','Comparatives and superlatives',11),
('destination-b2-12','destination-b2','The law and crime',12),
('destination-b2-13','destination-b2','Modals',13),
('destination-b2-14','destination-b2','Health and fitness',14),
('destination-b2-15','destination-b2','The passive and the causative',15),
('destination-b2-16','destination-b2','Food and drink',16),
('destination-b2-17','destination-b2','-ing form or infinitive',17),
('destination-b2-18','destination-b2','Education and learning',18),
('destination-b2-19','destination-b2','Questions',19),
('destination-b2-20','destination-b2','Weather and the environment',20),
('destination-b2-21','destination-b2','Reported speech',21),
('destination-b2-22','destination-b2','Money and shopping',22),
('destination-b2-23','destination-b2','Relative clauses and participles',23),
('destination-b2-24','destination-b2','Entertainment',24),
('destination-b2-25','destination-b2','Unreal past, wishes, contrast',25),
('destination-b2-26','destination-b2','Fashion and design',26),
('destination-b2-27','destination-b2','Inversions and possessives',27),
('destination-b2-28','destination-b2','Work and business',28),
('destination-c1c2-1','destination-c1c2','Present time',1),
('destination-c1c2-2','destination-c1c2','Thinking and learning',2),
('destination-c1c2-3','destination-c1c2','Past time',3),
('destination-c1c2-4','destination-c1c2','Change and technology',4),
('destination-c1c2-5','destination-c1c2','Future time',5),
('destination-c1c2-6','destination-c1c2','Time and work',6),
('destination-c1c2-7','destination-c1c2','Passives and causatives',7),
('destination-c1c2-8','destination-c1c2','Movement and transport',8),
('destination-c1c2-9','destination-c1c2','Modals and semi-modals',9),
('destination-c1c2-10','destination-c1c2','Communication and the media',10),
('destination-c1c2-11','destination-c1c2','Conditionals',11),
('destination-c1c2-12','destination-c1c2','Chance and nature',12),
('destination-c1c2-13','destination-c1c2','Unreal time',13),
('destination-c1c2-14','destination-c1c2','Quantity and money',14),
('destination-c1c2-15','destination-c1c2','Adjectives and adverbs',15),
('destination-c1c2-16','destination-c1c2','Materials and the built environment',16),
('destination-c1c2-17','destination-c1c2','Clauses',17),
('destination-c1c2-18','destination-c1c2','Reactions and health',18),
('destination-c1c2-19','destination-c1c2','Complex sentences',19),
('destination-c1c2-20','destination-c1c2','Power and social issues',20),
('destination-c1c2-21','destination-c1c2','Noun phrases',21),
('destination-c1c2-22','destination-c1c2','Quality and the arts',22),
('destination-c1c2-23','destination-c1c2','Verbal complements',23),
('destination-c1c2-24','destination-c1c2','Relationships and people',24),
('destination-c1c2-25','destination-c1c2','Reporting',25),
('destination-c1c2-26','destination-c1c2','Preference and leisure activities',26),
('words-1-1','words-1','Unit 1',1),
('words-1-2','words-1','Unit 2',2),
('words-1-3','words-1','Unit 3',3),
('words-1-4','words-1','Unit 4',4),
('words-1-5','words-1','Unit 5',5),
('words-1-6','words-1','Unit 6',6),
('words-1-7','words-1','Unit 7',7),
('words-1-8','words-1','Unit 8',8),
('words-1-9','words-1','Unit 9',9),
('words-1-10','words-1','Unit 10',10),
('words-1-11','words-1','Unit 11',11),
('words-1-12','words-1','Unit 12',12),
('words-1-13','words-1','Unit 13',13),
('words-1-14','words-1','Unit 14',14),
('words-1-15','words-1','Unit 15',15),
('words-1-16','words-1','Unit 16',16),
('words-1-17','words-1','Unit 17',17),
('words-1-18','words-1','Unit 18',18),
('words-1-19','words-1','Unit 19',19),
('words-1-20','words-1','Unit 20',20),
('words-1-21','words-1','Unit 21',21),
('words-1-22','words-1','Unit 22',22),
('words-1-23','words-1','Unit 23',23),
('words-1-24','words-1','Unit 24',24),
('words-1-25','words-1','Unit 25',25),
('words-1-26','words-1','Unit 26',26),
('words-1-27','words-1','Unit 27',27),
('words-1-28','words-1','Unit 28',28),
('words-1-29','words-1','Unit 29',29),
('words-1-30','words-1','Unit 30',30),
('words-2-1','words-2','Unit 1',1),
('words-2-2','words-2','Unit 2',2),
('words-2-3','words-2','Unit 3',3),
('words-2-4','words-2','Unit 4',4),
('words-2-5','words-2','Unit 5',5),
('words-2-6','words-2','Unit 6',6),
('words-2-7','words-2','Unit 7',7),
('words-2-8','words-2','Unit 8',8),
('words-2-9','words-2','Unit 9',9),
('words-2-10','words-2','Unit 10',10),
('words-2-11','words-2','Unit 11',11),
('words-2-12','words-2','Unit 12',12),
('words-2-13','words-2','Unit 13',13),
('words-2-14','words-2','Unit 14',14),
('words-2-15','words-2','Unit 15',15),
('words-2-16','words-2','Unit 16',16),
('words-2-17','words-2','Unit 17',17),
('words-2-18','words-2','Unit 18',18),
('words-2-19','words-2','Unit 19',19),
('words-2-20','words-2','Unit 20',20),
('words-2-21','words-2','Unit 21',21),
('words-2-22','words-2','Unit 22',22),
('words-2-23','words-2','Unit 23',23),
('words-2-24','words-2','Unit 24',24),
('words-2-25','words-2','Unit 25',25),
('words-2-26','words-2','Unit 26',26),
('words-2-27','words-2','Unit 27',27),
('words-2-28','words-2','Unit 28',28),
('words-2-29','words-2','Unit 29',29),
('words-2-30','words-2','Unit 30',30),
('words-3-1','words-3','Unit 1',1),
('words-3-2','words-3','Unit 2',2),
('words-3-3','words-3','Unit 3',3),
('words-3-4','words-3','Unit 4',4),
('words-3-5','words-3','Unit 5',5),
('words-3-6','words-3','Unit 6',6),
('words-3-7','words-3','Unit 7',7),
('words-3-8','words-3','Unit 8',8),
('words-3-9','words-3','Unit 9',9),
('words-3-10','words-3','Unit 10',10),
('words-3-11','words-3','Unit 11',11),
('words-3-12','words-3','Unit 12',12),
('words-3-13','words-3','Unit 13',13),
('words-3-14','words-3','Unit 14',14),
('words-3-15','words-3','Unit 15',15),
('words-3-16','words-3','Unit 16',16),
('words-3-17','words-3','Unit 17',17),
('words-3-18','words-3','Unit 18',18),
('words-3-19','words-3','Unit 19',19),
('words-3-20','words-3','Unit 20',20),
('words-3-21','words-3','Unit 21',21),
('words-3-22','words-3','Unit 22',22),
('words-3-23','words-3','Unit 23',23),
('words-3-24','words-3','Unit 24',24),
('words-3-25','words-3','Unit 25',25),
('words-3-26','words-3','Unit 26',26),
('words-3-27','words-3','Unit 27',27),
('words-3-28','words-3','Unit 28',28),
('words-3-29','words-3','Unit 29',29),
('words-3-30','words-3','Unit 30',30),
('words-4-1','words-4','Unit 1',1),
('words-4-2','words-4','Unit 2',2),
('words-4-3','words-4','Unit 3',3),
('words-4-4','words-4','Unit 4',4),
('words-4-5','words-4','Unit 5',5),
('words-4-6','words-4','Unit 6',6),
('words-4-7','words-4','Unit 7',7),
('words-4-8','words-4','Unit 8',8),
('words-4-9','words-4','Unit 9',9),
('words-4-10','words-4','Unit 10',10),
('words-4-11','words-4','Unit 11',11),
('words-4-12','words-4','Unit 12',12),
('words-4-13','words-4','Unit 13',13),
('words-4-14','words-4','Unit 14',14),
('words-4-15','words-4','Unit 15',15),
('words-4-16','words-4','Unit 16',16),
('words-4-17','words-4','Unit 17',17),
('words-4-18','words-4','Unit 18',18),
('words-4-19','words-4','Unit 19',19),
('words-4-20','words-4','Unit 20',20),
('words-4-21','words-4','Unit 21',21),
('words-4-22','words-4','Unit 22',22),
('words-4-23','words-4','Unit 23',23),
('words-4-24','words-4','Unit 24',24),
('words-4-25','words-4','Unit 25',25),
('words-4-26','words-4','Unit 26',26),
('words-4-27','words-4','Unit 27',27),
('words-4-28','words-4','Unit 28',28),
('words-4-29','words-4','Unit 29',29),
('words-4-30','words-4','Unit 30',30),
('words-5-1','words-5','Unit 1',1),
('words-5-2','words-5','Unit 2',2),
('words-5-3','words-5','Unit 3',3),
('words-5-4','words-5','Unit 4',4),
('words-5-5','words-5','Unit 5',5),
('words-5-6','words-5','Unit 6',6),
('words-5-7','words-5','Unit 7',7),
('words-5-8','words-5','Unit 8',8),
('words-5-9','words-5','Unit 9',9),
('words-5-10','words-5','Unit 10',10),
('words-5-11','words-5','Unit 11',11),
('words-5-12','words-5','Unit 12',12),
('words-5-13','words-5','Unit 13',13),
('words-5-14','words-5','Unit 14',14),
('words-5-15','words-5','Unit 15',15),
('words-5-16','words-5','Unit 16',16),
('words-5-17','words-5','Unit 17',17),
('words-5-18','words-5','Unit 18',18),
('words-5-19','words-5','Unit 19',19),
('words-5-20','words-5','Unit 20',20),
('words-5-21','words-5','Unit 21',21),
('words-5-22','words-5','Unit 22',22),
('words-5-23','words-5','Unit 23',23),
('words-5-24','words-5','Unit 24',24),
('words-5-25','words-5','Unit 25',25),
('words-5-26','words-5','Unit 26',26),
('words-5-27','words-5','Unit 27',27),
('words-5-28','words-5','Unit 28',28),
('words-5-29','words-5','Unit 29',29),
('words-5-30','words-5','Unit 30',30),
('words-6-1','words-6','Unit 1',1),
('words-6-2','words-6','Unit 2',2),
('words-6-3','words-6','Unit 3',3),
('words-6-4','words-6','Unit 4',4),
('words-6-5','words-6','Unit 5',5),
('words-6-6','words-6','Unit 6',6),
('words-6-7','words-6','Unit 7',7),
('words-6-8','words-6','Unit 8',8),
('words-6-9','words-6','Unit 9',9),
('words-6-10','words-6','Unit 10',10),
('words-6-11','words-6','Unit 11',11),
('words-6-12','words-6','Unit 12',12),
('words-6-13','words-6','Unit 13',13),
('words-6-14','words-6','Unit 14',14),
('words-6-15','words-6','Unit 15',15),
('words-6-16','words-6','Unit 16',16),
('words-6-17','words-6','Unit 17',17),
('words-6-18','words-6','Unit 18',18),
('words-6-19','words-6','Unit 19',19),
('words-6-20','words-6','Unit 20',20),
('words-6-21','words-6','Unit 21',21),
('words-6-22','words-6','Unit 22',22),
('words-6-23','words-6','Unit 23',23),
('words-6-24','words-6','Unit 24',24),
('words-6-25','words-6','Unit 25',25),
('words-6-26','words-6','Unit 26',26),
('words-6-27','words-6','Unit 27',27),
('words-6-28','words-6','Unit 28',28),
('words-6-29','words-6','Unit 29',29),
('words-6-30','words-6','Unit 30',30),
('rc-1-1','rc-1','The Ice Hotel',1),
('rc-1-2','rc-1','Food Firsts',2),
('rc-1-3','rc-1','Typhoon Who?',3),
('rc-1-4','rc-1','How Did Those Get in There?',4),
('rc-1-5','rc-1','A Bug’s Sleep',5),
('rc-1-6','rc-1','He Just Did It!',6),
('rc-1-7','rc-1','Not the Normal News',7),
('rc-1-8','rc-1','The Wright Way to Fly',8),
('rc-1-9','rc-1','Don’t Trust Me!',9),
('rc-1-10','rc-1','Bugs for Sale',10),
('rc-1-11','rc-1','Mona Who?',11),
('rc-1-12','rc-1','Borrowed Words',12),
('rc-1-13','rc-1','Growing Deserts',13),
('rc-1-14','rc-1','The Importance of Water',14),
('rc-1-15','rc-1','Animal Forecasters',15),
('rc-1-16','rc-1','A Fantastic Mind',16),
('rc-1-17','rc-1','Seeing Red',17),
('rc-1-18','rc-1','Worth Collecting',18),
('rc-1-19','rc-1','Can’t Beat Them? Join Them!',19),
('rc-1-20','rc-1','Rich Dogs',20),
('rc-2-1','rc-2','In the Name of Beauty',1),
('rc-2-2','rc-2','Who Took That Tooth?',2),
('rc-2-3','rc-2','The Ring of Fire',3),
('rc-2-4','rc-2','Myths about Pimples',4),
('rc-2-5','rc-2','I Cut the Cheese!',5),
('rc-2-6','rc-2','Mr. Nintendo',6),
('rc-2-7','rc-2','Are Sports Bad for Kids?',7),
('rc-2-8','rc-2','May I Have Your Autograph?',8),
('rc-2-9','rc-2','Where Are Our Jetpacks?',9),
('rc-2-10','rc-2','Desert Delivery',10),
('rc-2-11','rc-2','Shakespeare, Where Are You Now?',11),
('rc-2-12','rc-2','What’s in a Name?',12),
('rc-2-13','rc-2','Out of Rainforests',13),
('rc-2-14','rc-2','For a Quick Pickup',14),
('rc-2-15','rc-2','The Misunderstood Tomato',15),
('rc-2-16','rc-2','The Greatest of the Century',16),
('rc-2-17','rc-2','Rights of Lefties',17),
('rc-2-18','rc-2','The Snowy Slopes of Dubai',18),
('rc-2-19','rc-2','Not All Hackers Are the Same',19),
('rc-2-20','rc-2','Weird Inventions',20),
('rc-3-1','rc-3','Read It or See It?',1),
('rc-3-2','rc-3','Superstitions about Birds',2),
('rc-3-3','rc-3','Alaska Is Melting',3),
('rc-3-4','rc-3','Working on Your Workout',4),
('rc-3-5','rc-3','Smart Exercise',5),
('rc-3-6','rc-3','Rescuing Relics',6),
('rc-3-7','rc-3','Tweenbots',7),
('rc-3-8','rc-3','Back to the Future',8),
('rc-3-9','rc-3','A Better Robot',9),
('rc-3-10','rc-3','Flower Power',10),
('rc-3-11','rc-3','A Controversial Restoration',11),
('rc-3-12','rc-3','The Flood',12),
('rc-3-13','rc-3','Naturally Better Homes',13),
('rc-3-14','rc-3','Eat Better, Look Better',14),
('rc-3-15','rc-3','Imagine That!',15),
('rc-3-16','rc-3','Madonna’s Downloads',16),
('rc-3-17','rc-3','Remembering Memories',17),
('rc-3-18','rc-3','Taking Home the World Cup',18),
('rc-3-19','rc-3','No Phishing Allowed',19),
('rc-3-20','rc-3','Take a Ghost Tour',20),
('listening-strategies-1-1','listening-strategies-1','Unit 1',1),
('listening-strategies-1-2','listening-strategies-1','Unit 2',2),
('listening-strategies-1-3','listening-strategies-1','Unit 3',3),
('listening-strategies-1-4','listening-strategies-1','Unit 4',4),
('listening-strategies-1-5','listening-strategies-1','Unit 5',5),
('listening-strategies-1-6','listening-strategies-1','Unit 6',6),
('listening-strategies-1-7','listening-strategies-1','Unit 7 (testlar)',7),
('cam-ac-1-1','cam-ac-1','Test 1',1),
('cam-ac-1-2','cam-ac-1','Test 2',2),
('cam-ac-1-3','cam-ac-1','Test 3',3),
('cam-ac-1-4','cam-ac-1','Test 4',4),
('cam-ac-2-1','cam-ac-2','Test 1',1),
('cam-ac-2-2','cam-ac-2','Test 2',2),
('cam-ac-2-3','cam-ac-2','Test 3',3),
('cam-ac-2-4','cam-ac-2','Test 4',4),
('cam-ac-3-1','cam-ac-3','Test 1',1),
('cam-ac-3-2','cam-ac-3','Test 2',2),
('cam-ac-3-3','cam-ac-3','Test 3',3),
('cam-ac-3-4','cam-ac-3','Test 4',4),
('cam-ac-4-1','cam-ac-4','Test 1',1),
('cam-ac-4-2','cam-ac-4','Test 2',2),
('cam-ac-4-3','cam-ac-4','Test 3',3),
('cam-ac-4-4','cam-ac-4','Test 4',4),
('cam-ac-5-1','cam-ac-5','Test 1',1),
('cam-ac-5-2','cam-ac-5','Test 2',2),
('cam-ac-5-3','cam-ac-5','Test 3',3),
('cam-ac-5-4','cam-ac-5','Test 4',4),
('cam-ac-6-1','cam-ac-6','Test 1',1),
('cam-ac-6-2','cam-ac-6','Test 2',2),
('cam-ac-6-3','cam-ac-6','Test 3',3),
('cam-ac-6-4','cam-ac-6','Test 4',4),
('cam-ac-7-1','cam-ac-7','Test 1',1),
('cam-ac-7-2','cam-ac-7','Test 2',2),
('cam-ac-7-3','cam-ac-7','Test 3',3),
('cam-ac-7-4','cam-ac-7','Test 4',4),
('cam-ac-8-1','cam-ac-8','Test 1',1),
('cam-ac-8-2','cam-ac-8','Test 2',2),
('cam-ac-8-3','cam-ac-8','Test 3',3),
('cam-ac-8-4','cam-ac-8','Test 4',4),
('cam-ac-9-1','cam-ac-9','Test 1',1),
('cam-ac-9-2','cam-ac-9','Test 2',2),
('cam-ac-9-3','cam-ac-9','Test 3',3),
('cam-ac-9-4','cam-ac-9','Test 4',4),
('cam-ac-10-1','cam-ac-10','Test 1',1),
('cam-ac-10-2','cam-ac-10','Test 2',2),
('cam-ac-10-3','cam-ac-10','Test 3',3),
('cam-ac-10-4','cam-ac-10','Test 4',4),
('cam-ac-11-1','cam-ac-11','Test 1',1),
('cam-ac-11-2','cam-ac-11','Test 2',2),
('cam-ac-11-3','cam-ac-11','Test 3',3),
('cam-ac-11-4','cam-ac-11','Test 4',4),
('cam-ac-12-1','cam-ac-12','Test 1',1),
('cam-ac-12-2','cam-ac-12','Test 2',2),
('cam-ac-12-3','cam-ac-12','Test 3',3),
('cam-ac-12-4','cam-ac-12','Test 4',4),
('cam-ac-13-1','cam-ac-13','Test 1',1),
('cam-ac-13-2','cam-ac-13','Test 2',2),
('cam-ac-13-3','cam-ac-13','Test 3',3),
('cam-ac-13-4','cam-ac-13','Test 4',4),
('cam-ac-14-1','cam-ac-14','Test 1',1),
('cam-ac-14-2','cam-ac-14','Test 2',2),
('cam-ac-14-3','cam-ac-14','Test 3',3),
('cam-ac-14-4','cam-ac-14','Test 4',4),
('cam-ac-15-1','cam-ac-15','Test 1',1),
('cam-ac-15-2','cam-ac-15','Test 2',2),
('cam-ac-15-3','cam-ac-15','Test 3',3),
('cam-ac-15-4','cam-ac-15','Test 4',4),
('cam-ac-16-1','cam-ac-16','Test 1',1),
('cam-ac-16-2','cam-ac-16','Test 2',2),
('cam-ac-16-3','cam-ac-16','Test 3',3),
('cam-ac-16-4','cam-ac-16','Test 4',4),
('cam-ac-17-1','cam-ac-17','Test 1',1),
('cam-ac-17-2','cam-ac-17','Test 2',2),
('cam-ac-17-3','cam-ac-17','Test 3',3),
('cam-ac-17-4','cam-ac-17','Test 4',4),
('cam-ac-18-1','cam-ac-18','Test 1',1),
('cam-ac-18-2','cam-ac-18','Test 2',2),
('cam-ac-18-3','cam-ac-18','Test 3',3),
('cam-ac-18-4','cam-ac-18','Test 4',4),
('cam-ac-19-1','cam-ac-19','Test 1',1),
('cam-ac-19-2','cam-ac-19','Test 2',2),
('cam-ac-19-3','cam-ac-19','Test 3',3),
('cam-ac-19-4','cam-ac-19','Test 4',4),
('cam-ac-20-1','cam-ac-20','Test 1',1),
('cam-ac-20-2','cam-ac-20','Test 2',2),
('cam-ac-20-3','cam-ac-20','Test 3',3),
('cam-ac-20-4','cam-ac-20','Test 4',4),
('cam-ac-21-1','cam-ac-21','Test 1',1),
('cam-ac-21-2','cam-ac-21','Test 2',2),
('cam-ac-21-3','cam-ac-21','Test 3',3),
('cam-ac-21-4','cam-ac-21','Test 4',4),
('cam-gt-3-1','cam-gt-3','Test A',1),
('cam-gt-3-2','cam-gt-3','Test B',2),
('cam-gt-4-1','cam-gt-4','Test A',1),
('cam-gt-4-2','cam-gt-4','Test B',2),
('cam-gt-5-1','cam-gt-5','Test A',1),
('cam-gt-5-2','cam-gt-5','Test B',2),
('cam-gt-6-1','cam-gt-6','Test A',1),
('cam-gt-6-2','cam-gt-6','Test B',2),
('cam-gt-7-1','cam-gt-7','Test A',1),
('cam-gt-7-2','cam-gt-7','Test B',2),
('cam-gt-8-1','cam-gt-8','Test A',1),
('cam-gt-8-2','cam-gt-8','Test B',2),
('cam-gt-10-1','cam-gt-10','Test A',1),
('cam-gt-10-2','cam-gt-10','Test B',2),
('cam-gt-11-1','cam-gt-11','Test 1',1),
('cam-gt-11-2','cam-gt-11','Test 2',2),
('cam-gt-11-3','cam-gt-11','Test 3',3),
('cam-gt-11-4','cam-gt-11','Test 4',4),
('cam-gt-12-1','cam-gt-12','Test 1',1),
('cam-gt-12-2','cam-gt-12','Test 2',2),
('cam-gt-12-3','cam-gt-12','Test 3',3),
('cam-gt-12-4','cam-gt-12','Test 4',4),
('cam-gt-13-1','cam-gt-13','Test 1',1),
('cam-gt-13-2','cam-gt-13','Test 2',2),
('cam-gt-13-3','cam-gt-13','Test 3',3),
('cam-gt-13-4','cam-gt-13','Test 4',4),
('cam-gt-14-1','cam-gt-14','Test 1',1),
('cam-gt-14-2','cam-gt-14','Test 2',2),
('cam-gt-14-3','cam-gt-14','Test 3',3),
('cam-gt-14-4','cam-gt-14','Test 4',4),
('cam-gt-15-1','cam-gt-15','Test 1',1),
('cam-gt-15-2','cam-gt-15','Test 2',2),
('cam-gt-15-3','cam-gt-15','Test 3',3),
('cam-gt-15-4','cam-gt-15','Test 4',4),
('cam-gt-16-1','cam-gt-16','Test 1',1),
('cam-gt-16-2','cam-gt-16','Test 2',2),
('cam-gt-16-3','cam-gt-16','Test 3',3),
('cam-gt-16-4','cam-gt-16','Test 4',4),
('cam-gt-17-1','cam-gt-17','Test 1',1),
('cam-gt-17-2','cam-gt-17','Test 2',2),
('cam-gt-17-3','cam-gt-17','Test 3',3),
('cam-gt-17-4','cam-gt-17','Test 4',4),
('cam-gt-18-1','cam-gt-18','Test 1',1),
('cam-gt-18-2','cam-gt-18','Test 2',2),
('cam-gt-18-3','cam-gt-18','Test 3',3),
('cam-gt-18-4','cam-gt-18','Test 4',4),
('cam-gt-19-1','cam-gt-19','Test 1',1),
('cam-gt-19-2','cam-gt-19','Test 2',2),
('cam-gt-19-3','cam-gt-19','Test 3',3),
('cam-gt-19-4','cam-gt-19','Test 4',4),
('cam-gt-20-1','cam-gt-20','Test 1',1),
('cam-gt-20-2','cam-gt-20','Test 2',2),
('cam-gt-20-3','cam-gt-20','Test 3',3),
('cam-gt-20-4','cam-gt-20','Test 4',4),
('cam-gt-21-1','cam-gt-21','Test 1',1),
('cam-gt-21-2','cam-gt-21','Test 2',2),
('cam-gt-21-3','cam-gt-21','Test 3',3),
('cam-gt-21-4','cam-gt-21','Test 4',4)
on conflict (id) do nothing;
commit;
