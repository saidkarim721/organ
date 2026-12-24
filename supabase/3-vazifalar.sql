-- O‘rgan, 3-bosqich: guruhlar, uy vazifasi, baholash, admin nazorati va himoya.
-- 1-login.sql va 2-kutubxona.sql dan keyin. SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi.
begin;
-- ---------- jadvallar ----------
create table if not exists public.groups(
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 60),
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.group_codes(            -- kodni faqat ustoz ko‘radi, shuning uchun alohida
  group_id uuid primary key references public.groups(id) on delete cascade,
  code text not null unique
);
create table if not exists public.group_members(
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create table if not exists public.assignments(
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 2 and 120),
  body text not null default '' check (char_length(body) <= 5000),
  link text check (link ~ '^#(unit-[0-9]{1,2}|dars-[a-z0-9-]{1,100})$'),
  due_at timestamptz not null,
  created_at timestamptz not null default now()
);
create table if not exists public.submissions(
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete restrict,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null default '' check (char_length(body) <= 20000),
  status text not null default 'sent' check (status in ('sent','returned','graded')),
  late boolean not null default false,
  sent_at timestamptz not null default now(),
  unique (assignment_id, user_id)
);
create table if not exists public.submission_files(
  path text primary key,
  submission_id uuid not null references public.submissions(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  mime text not null, size bigint not null default 0
);
create table if not exists public.grades(
  submission_id uuid primary key references public.submissions(id) on delete cascade,
  score integer not null check (score between 0 and 100),
  note text not null default '' check (char_length(note) <= 3000),
  graded_by uuid references public.profiles(id) on delete set null,
  graded_at timestamptz not null default now()
);
create table if not exists public.comments(
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);
create table if not exists public.admin_log(               -- admin nima qilgani; hech kim o‘chira olmaydi
  id bigint generated always as identity primary key,
  admin_id uuid, admin_nick text, action text not null, target uuid, target_nick text, detail text,
  at timestamptz not null default now()
);
create table if not exists public.rate_hits(
  user_id uuid not null references public.profiles(id) on delete cascade,
  action text not null, since timestamptz not null default now(), n integer not null default 1,
  primary key (user_id, action)
);
create index if not exists groups_teacher on public.groups(teacher_id);
create index if not exists members_user on public.group_members(user_id);
create index if not exists assignments_group on public.assignments(group_id);
create index if not exists submissions_user on public.submissions(user_id);
create index if not exists files_submission on public.submission_files(submission_id);
create index if not exists comments_submission on public.comments(submission_id);
create index if not exists comments_time on public.comments(created_at desc);
create index if not exists comments_author on public.comments(author_id);
create index if not exists admin_log_time on public.admin_log(at desc);

-- ---------- himoya yordamchilari ----------
-- ikki bosqichli himoyani yoqqan odam kodni kiritmaguncha hech narsaga yetolmaydi
create or replace function public.mfa_ok() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(auth.jwt()->>'aal', 'aal1') = 'aal2'
    or not exists(select 1 from auth.mfa_factors f where f.user_id = (select auth.uid()) and f.status = 'verified')
$$;
create or replace function public.is_active() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles where id = (select auth.uid()) and not blocked) and public.mfa_ok()
$$;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles where id = (select auth.uid()) and role = 'admin' and not blocked) and public.mfa_ok()
$$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles where id = (select auth.uid()) and role in ('teacher','admin') and not blocked) and public.mfa_ok()
$$;
create or replace function public.teaches(gid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.groups where id = gid and teacher_id = (select auth.uid())) and public.is_staff()
$$;
create or replace function public.in_group(gid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.group_members where group_id = gid and user_id = (select auth.uid())) and public.is_active()
$$;
-- darslarni ustoz, admin va faol guruh a’zosi ochadi
create or replace function public.can_read() returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_staff() or (public.is_active() and exists(select 1 from public.group_members m join public.groups g on g.id = m.group_id
    where m.user_id = (select auth.uid()) and not g.archived))
$$;
-- ustoz o‘z o‘quvchisining, o‘quvchi o‘z ustozining ismini ko‘radi
create or replace function public.knows(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_active() and exists(select 1 from public.group_members m join public.groups g on g.id = m.group_id
    where (g.teacher_id = (select auth.uid()) and m.user_id = target and public.is_staff()) or (m.user_id = (select auth.uid()) and g.teacher_id = target))
$$;
create or replace function public.owns_work(sub uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.submissions where id = sub and user_id = (select auth.uid())) and public.is_active()
$$;
create or replace function public.checks_work(sub uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.submissions s join public.assignments a on a.id = s.assignment_id where s.id = sub and public.teaches(a.group_id))
$$;
-- bir amalni juda ko‘p takrorlashni to‘xtatadi (kod topishga urinish, spam)
create or replace function public.hit(act text, most integer, secs integer) returns void
language plpgsql security definer set search_path = '' as $$
declare c int;
begin
  if not public.is_active() then raise exception 'not_allowed'; end if;
  insert into public.rate_hits as r(user_id, action) values (auth.uid(), act)
    on conflict (user_id, action) do update set
      n = case when r.since < now() - make_interval(secs => secs) then 1 else r.n + 1 end,
      since = case when r.since < now() - make_interval(secs => secs) then now() else r.since end
    returning n into c;
  if c > most then raise exception 'too_many'; end if;
end $$;
create or replace function public.log_admin(act text, who uuid, info text default null) returns void
language sql security definer set search_path = '' as $$
  insert into public.admin_log(admin_id, admin_nick, action, target, target_nick, detail)
    values (auth.uid(), (select nick from public.profiles where id = auth.uid()), act, who, (select nick from public.profiles where id = who), info)
$$;
create or replace function public.guard_name() returns trigger
language plpgsql set search_path = '' as $$
begin
  if (tg_op = 'INSERT' or (new.role <> 'admin' and new.name is distinct from old.name)) and lower(new.name) ~ '(admin|админ|moderator|o[^a-z]?rgan$)' then raise exception 'name_reserved'; end if;
  return new;
end $$;
drop trigger if exists organ_guard_name on public.profiles;
create trigger organ_guard_name before insert or update of name on public.profiles for each row execute function public.guard_name();

-- ---------- ruxsatlar (RLS): bu jadvallarga hech kim to‘g‘ridan yozolmaydi, faqat pastdagi amallar orqali ----------
do $$ declare t text; begin
  foreach t in array array['groups','group_codes','group_members','assignments','submissions','submission_files','grades','comments','admin_log','rate_hits'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from public, anon, authenticated', t);
    if t <> 'rate_hits' then execute format('grant select on public.%I to authenticated', t); end if;
    execute format('drop policy if exists "organ: o‘qish" on public.%I', t);
  end loop;
end $$;
create policy "organ: o‘qish" on public.groups for select to authenticated using (public.teaches(id) or public.in_group(id) or (select public.is_admin()));
create policy "organ: o‘qish" on public.group_codes for select to authenticated using (public.teaches(group_id));
create policy "organ: o‘qish" on public.group_members for select to authenticated
  using ((user_id = (select auth.uid()) and (select public.is_active())) or public.teaches(group_id) or (select public.is_admin()));
create policy "organ: o‘qish" on public.assignments for select to authenticated using (public.teaches(group_id) or public.in_group(group_id));
-- ish va izohlar: egasi va guruh ustozi. Admin ularni faqat jurnalga yoziladigan admin_user / admin_messages orqali ko‘radi
create policy "organ: o‘qish" on public.submissions for select to authenticated
  using ((user_id = (select auth.uid()) and (select public.is_active())) or public.checks_work(id));
create policy "organ: o‘qish" on public.submission_files for select to authenticated using (public.owns_work(submission_id) or public.checks_work(submission_id));
create policy "organ: o‘qish" on public.grades for select to authenticated using (public.owns_work(submission_id) or public.checks_work(submission_id));
create policy "organ: o‘qish" on public.comments for select to authenticated using (public.owns_work(submission_id) or public.checks_work(submission_id));
create policy "organ: o‘qish" on public.admin_log for select to authenticated using ((select public.is_admin()));

drop policy if exists "profil: o‘zi yoki admin ko‘radi" on public.profiles;
create policy "profil: o‘zi yoki admin ko‘radi" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()) or public.knows(id));
drop policy if exists "profil: o‘z ismini o‘zgartiradi" on public.profiles;
create policy "profil: o‘z ismini o‘zgartiradi" on public.profiles for update to authenticated
  using (id = (select auth.uid()) and (select public.is_active())) with check (id = (select auth.uid()));
drop policy if exists "natija: faqat o‘ziniki" on public.progress;
create policy "natija: faqat o‘ziniki" on public.progress for all to authenticated
  using (user_id = (select auth.uid()) and (select public.is_active())) with check (user_id = (select auth.uid()) and (select public.is_active()));

-- ---------- topshirilgan fayllar ----------
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
  values ('homework', 'homework', false, 20971520, array['image/jpeg','image/png','image/webp','image/heic','image/heif','audio/mpeg','audio/mp3','audio/mp4','audio/x-m4a','audio/m4a','audio/aac','audio/ogg','audio/webm','audio/wav','audio/x-wav',
    'application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document','text/plain'])
  on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
-- yo‘l: foydalanuvchi/vazifa/fayl. Faqat o‘z papkasiga, o‘z guruhi vazifasiga, 12 tagacha
create or replace function public.can_upload(path text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare aid uuid;
begin
  if path !~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[a-z0-9._-]{1,100}$' or split_part(path, '/', 1) <> auth.uid()::text then return false; end if;
  aid := split_part(path, '/', 2)::uuid;
  return exists(select 1 from public.assignments a join public.groups g on g.id = a.group_id where a.id = aid and not g.archived and public.in_group(a.group_id))
    and not exists(select 1 from public.submissions s where s.assignment_id = aid and s.user_id = auth.uid() and s.status = 'graded')
    and (select count(*) from storage.objects o where o.bucket_id = 'homework' and o.name like split_part(path, '/', 1) || '/' || split_part(path, '/', 2) || '/%') < 12;
exception when others then return false;
end $$;
create or replace function public.can_open_file(path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select (split_part(path, '/', 1) = (select auth.uid())::text and public.is_active()) or public.is_admin()
    or exists(select 1 from public.submission_files f where f.path = can_open_file.path and public.checks_work(f.submission_id))
$$;
create or replace function public.can_drop_file(path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select split_part(path, '/', 1) = (select auth.uid())::text and public.is_active() and not exists(select 1 from public.submission_files f where f.path = can_drop_file.path)
$$;
drop policy if exists "organ homework: yuklash" on storage.objects;
create policy "organ homework: yuklash" on storage.objects for insert to authenticated with check (bucket_id = 'homework' and public.can_upload(name));
drop policy if exists "organ homework: o‘qish" on storage.objects;
create policy "organ homework: o‘qish" on storage.objects for select to authenticated using (bucket_id = 'homework' and public.can_open_file(name));
drop policy if exists "organ homework: o‘chirish" on storage.objects;
create policy "organ homework: o‘chirish" on storage.objects for delete to authenticated using (bucket_id = 'homework' and public.can_drop_file(name));

-- ---------- guruh amallari ----------
create or replace function public.fresh_code() returns text
language plpgsql volatile set search_path = '' as $$
declare abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := extensions.gen_random_bytes(8); c text := '';
begin for i in 0..7 loop c := c || substr(abc, get_byte(b, i) % 32 + 1, 1); end loop; return c; end $$;
create or replace function public.create_group(title text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare gid uuid;
begin
  if not public.is_staff() then raise exception 'not_allowed'; end if;
  perform public.hit('group', 20, 86400);
  if (select count(*) from public.groups where teacher_id = auth.uid() and not archived) >= 50 then raise exception 'too_many'; end if;
  insert into public.groups(teacher_id, name) values (auth.uid(), btrim(title)) returning id into gid;
  insert into public.group_codes(group_id, code) values (gid, public.fresh_code());
  return gid;
end $$;
create or replace function public.edit_group(gid uuid, title text, archive boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.teaches(gid) then raise exception 'not_allowed'; end if;
  update public.groups set name = btrim(title), archived = archive where id = gid;
end $$;
create or replace function public.renew_code(gid uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare c text := public.fresh_code();
begin
  if not public.teaches(gid) then raise exception 'not_allowed'; end if;
  update public.group_codes set code = c where group_id = gid; return c;
end $$;
-- noto‘g‘ri kodda xato emas, null qaytadi: shunda urinishlar soni saqlanib qoladi
create or replace function public.join_group(given text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare gid uuid;
begin
  perform public.hit('join', 10, 900);
  select g.id into gid from public.group_codes c join public.groups g on g.id = c.group_id
    where c.code = upper(regexp_replace(coalesce(given, ''), '[^A-Za-z0-9]', '', 'g')) and not g.archived and g.teacher_id <> auth.uid();
  if gid is null then return null; end if;
  if (select count(*) from public.group_members where group_id = gid) >= 200 then raise exception 'group_full'; end if;
  insert into public.group_members(group_id, user_id) values (gid, auth.uid()) on conflict do nothing;
  return gid;
end $$;
create or replace function public.leave_group(gid uuid, who uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not ((who = auth.uid() and public.in_group(gid)) or public.teaches(gid)) then raise exception 'not_allowed'; end if;
  delete from public.group_members where group_id = gid and user_id = who;
end $$;

-- ---------- vazifa amallari ----------
create or replace function public.save_assignment(p jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare aid uuid := nullif(p->>'id', '')::uuid; gid uuid := (p->>'group_id')::uuid; due timestamptz := (p->>'due_at')::timestamptz;
begin
  if aid is not null then select group_id into gid from public.assignments where id = aid; end if;
  if gid is null or not public.teaches(gid) then raise exception 'not_allowed'; end if;
  perform public.hit('assign', 60, 3600);
  if due is null or due > now() + interval '2 years' then raise exception 'bad_due'; end if;
  if aid is null then
    if due < now() then raise exception 'bad_due'; end if;
    insert into public.assignments(group_id, title, body, link, due_at) values (gid, btrim(p->>'title'), coalesce(p->>'body', ''), nullif(p->>'link', ''), due) returning id into aid;
  else update public.assignments set title = btrim(p->>'title'), body = coalesce(p->>'body', ''), link = nullif(p->>'link', ''), due_at = due where id = aid; end if;
  return aid;
end $$;
create or replace function public.delete_assignment(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists(select 1 from public.assignments a where a.id = target and public.teaches(a.group_id)) then raise exception 'not_allowed'; end if;
  if exists(select 1 from public.submissions where assignment_id = target) then raise exception 'has_work'; end if;
  delete from public.assignments where id = target;
end $$;
create or replace function public.submit_work(target uuid, content text, files jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare a public.assignments; sid uuid; st text; f jsonb; o record; n int := 0;
begin
  select x.* into a from public.assignments x join public.groups g on g.id = x.group_id where x.id = target and not g.archived;
  if a.id is null or not public.in_group(a.group_id) then raise exception 'not_allowed'; end if;
  perform public.hit('submit', 40, 3600);
  files := coalesce(files, '[]');
  if jsonb_typeof(files) <> 'array' or jsonb_array_length(files) > 5 then raise exception 'too_many_files'; end if;
  if btrim(coalesce(content, '')) = '' and jsonb_array_length(files) = 0 then raise exception 'empty_work'; end if;
  select id, status into sid, st from public.submissions where assignment_id = target and user_id = auth.uid() for update;
  if st = 'graded' then raise exception 'graded'; end if;
  if sid is null then insert into public.submissions(assignment_id, user_id, body, late) values (target, auth.uid(), coalesce(content, ''), now() > a.due_at) returning id into sid;
  else update public.submissions set body = coalesce(content, ''), status = 'sent', sent_at = now(), late = case when st = 'returned' then late else now() > a.due_at end where id = sid;
    delete from public.submission_files where submission_id = sid; end if;
  for f in select value from jsonb_array_elements(files) loop
    select s.name, s.metadata into o from storage.objects s where s.bucket_id = 'homework' and s.name = f->>'path' and s.name like auth.uid()::text || '/' || target::text || '/%';
    if o.name is null then raise exception 'file_missing'; end if;
    insert into public.submission_files(path, submission_id, name, mime, size) values (o.name, sid, left(coalesce(nullif(btrim(f->>'name'), ''), 'fayl'), 120),
      coalesce(o.metadata->>'mimetype', 'application/octet-stream'), coalesce((o.metadata->>'size')::bigint, 0));
  end loop;
  return sid;
end $$;
-- bahoni faqat shu guruh ustozi qo‘yadi
create or replace function public.grade_work(target uuid, points integer, remark text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.checks_work(target) then raise exception 'not_allowed'; end if;
  if points is null or points not between 0 and 100 then raise exception 'bad_score'; end if;
  insert into public.grades(submission_id, score, note, graded_by) values (target, points, btrim(coalesce(remark, '')), auth.uid())
    on conflict (submission_id) do update set score = excluded.score, note = excluded.note, graded_by = excluded.graded_by, graded_at = now();
  update public.submissions set status = 'graded' where id = target;
end $$;
create or replace function public.return_work(target uuid, remark text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.checks_work(target) then raise exception 'not_allowed'; end if;
  if btrim(coalesce(remark, '')) = '' then raise exception 'empty_work'; end if;
  delete from public.grades where submission_id = target;
  update public.submissions set status = 'returned' where id = target;
  insert into public.comments(submission_id, author_id, body) values (target, auth.uid(), btrim(remark));
end $$;
create or replace function public.add_comment(target uuid, content text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not (public.owns_work(target) or public.checks_work(target)) then raise exception 'not_allowed'; end if;
  perform public.hit('comment', 30, 600);
  insert into public.comments(submission_id, author_id, body) values (target, auth.uid(), btrim(content));
end $$;

-- ---------- admin: nazorat, hammasi jurnalga yoziladi ----------
create or replace function public.admin_user(target uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  select jsonb_build_object('id', p.id, 'nick', p.nick, 'name', p.name, 'role', p.role, 'blocked', p.blocked, 'created_at', p.created_at, 'last_sign_in_at', u.last_sign_in_at,
    'mfa', exists(select 1 from auth.mfa_factors f where f.user_id = p.id and f.status = 'verified'), 'synced_at', (select g.updated_at from public.progress g where g.user_id = p.id),
    'days', coalesce((select g.data->'days' from public.progress g where g.user_id = p.id), '{}'), 'lessons', (select count(*) from public.lesson_results x where x.user_id = p.id),
    'teaches', coalesce((select jsonb_agg(jsonb_build_object('name', g.name, 'archived', g.archived, 'members', (select count(*) from public.group_members m where m.group_id = g.id)) order by g.created_at) from public.groups g where g.teacher_id = p.id), '[]'),
    'member', coalesce((select jsonb_agg(jsonb_build_object('name', g.name, 'teacher', t.name) order by m.joined_at) from public.group_members m join public.groups g on g.id = m.group_id join public.profiles t on t.id = g.teacher_id where m.user_id = p.id), '[]'),
    'works', coalesce((select jsonb_agg(w.x order by w.d desc) from (select s.sent_at d, jsonb_build_object('title', a.title, 'group', g.name, 'body', s.body, 'status', s.status, 'late', s.late, 'sent_at', s.sent_at, 'score', gr.score, 'note', gr.note,
        'files', coalesce((select jsonb_agg(jsonb_build_object('path', f.path, 'name', f.name, 'mime', f.mime)) from public.submission_files f where f.submission_id = s.id), '[]')) x
      from public.submissions s join public.assignments a on a.id = s.assignment_id join public.groups g on g.id = a.group_id left join public.grades gr on gr.submission_id = s.id where s.user_id = p.id order by s.sent_at desc limit 30) w), '[]'),
    'comments', coalesce((select jsonb_agg(w.x order by w.d desc) from (select c.created_at d, jsonb_build_object('id', c.id, 'body', c.body, 'at', c.created_at, 'title', a.title) x
      from public.comments c join public.submissions s on s.id = c.submission_id join public.assignments a on a.id = s.assignment_id where c.author_id = p.id order by c.created_at desc limit 50) w), '[]'))
    into r from public.profiles p join auth.users u on u.id = p.id where p.id = target;
  if r is null then raise exception 'not_found'; end if;
  perform public.log_admin('view_user', target); return r;
end $$;
create or replace function public.admin_messages(search text default '', before timestamptz default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb; q text := left(btrim(coalesce(search, '')), 80);
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  select coalesce(jsonb_agg(w.x order by w.d desc), '[]') into r from (select c.created_at d, jsonb_build_object('id', c.id, 'body', c.body, 'at', c.created_at, 'title', a.title, 'group', g.name, 'author', p.id, 'nick', p.nick, 'name', p.name) x
    from public.comments c join public.submissions s on s.id = c.submission_id join public.assignments a on a.id = s.assignment_id join public.groups g on g.id = a.group_id left join public.profiles p on p.id = c.author_id
    where (before is null or c.created_at < before) and (q = '' or position(lower(q) in lower(c.body)) > 0 or p.nick = lower(q)) order by c.created_at desc limit 30) w;
  perform public.log_admin('view_messages', null, nullif(q, '')); return r;
end $$;
create or replace function public.admin_delete_comment(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare c public.comments;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  delete from public.comments where id = target returning * into c;
  if c.id is null then raise exception 'not_found'; end if;
  perform public.log_admin('delete_comment', c.author_id, left(c.body, 200));
end $$;
create or replace function public.admin_decide_teacher(target uuid, ok boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  update public.teacher_requests set status = case when ok then 'approved' else 'rejected' end, decided_at = now() where user_id = target and status = 'pending';
  if not found then raise exception 'not_found'; end if;
  if ok then update public.profiles set role = 'teacher' where id = target and role = 'student'; end if;
  perform public.log_admin(case when ok then 'approve_teacher' else 'reject_teacher' end, target);
end $$;
create or replace function public.admin_set_role(target uuid, new_role text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if target = auth.uid() then raise exception 'self'; end if;
  if new_role is null or new_role not in ('student','teacher','admin') then raise exception 'bad_role'; end if;
  update public.profiles set role = new_role where id = target;
  if not found then raise exception 'not_found'; end if;
  perform public.log_admin('set_role', target, new_role);
end $$;
create or replace function public.admin_set_blocked(target uuid, block boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if target = auth.uid() then raise exception 'self'; end if;
  update public.profiles set blocked = block where id = target;
  if not found then raise exception 'not_found'; end if;
  update auth.users set banned_until = case when block then now() + interval '100 years' end where id = target;
  if block then delete from auth.sessions where user_id = target; end if;
  perform public.log_admin(case when block then 'block' else 'unblock' end, target);
end $$;
create or replace function public.admin_reset_password(target uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare abc text := 'abcdefghijkmnpqrstuvwxyz23456789'; b bytea := extensions.gen_random_bytes(12); pw text := '';
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if target = auth.uid() then raise exception 'self'; end if;
  if exists(select 1 from public.profiles where id = target and role = 'admin') then raise exception 'not_allowed'; end if;
  for i in 0..11 loop pw := pw || substr(abc, get_byte(b, i) % 32 + 1, 1); end loop;
  update auth.users set encrypted_password = extensions.crypt(pw, extensions.gen_salt('bf', 10)), updated_at = now() where id = target;
  if not found then raise exception 'not_found'; end if;
  delete from auth.sessions where user_id = target;
  perform public.log_admin('reset_password', target); return pw;
end $$;
-- oldingi amallarga ham takrorlash chegarasi
create or replace function public.request_teacher(note text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student') then raise exception 'not_allowed'; end if;
  perform public.hit('request', 5, 86400);
  insert into public.teacher_requests as t(user_id, note) values (auth.uid(), btrim(request_teacher.note))
  on conflict (user_id) do update set note = excluded.note, status = 'pending', created_at = now(), decided_at = null where t.status <> 'pending';
end $$;
create or replace function public.limit_checks() returns trigger
language plpgsql security definer set search_path = '' as $$ begin perform public.hit('check', 100, 600); return new; end $$;
drop trigger if exists organ_limit_checks on public.lesson_results;
create trigger organ_limit_checks before update of tries on public.lesson_results for each row execute function public.limit_checks();

-- ---------- funksiyalarni yopish: faqat keraklisi, faqat kirganlarga ----------
do $$ declare f record; begin
  for f in select p.oid::regprocedure s from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname in
    ('mfa_ok','is_active','is_admin','is_staff','teaches','in_group','can_read','knows','owns_work','checks_work','hit','log_admin','guard_name','can_upload','can_open_file','can_drop_file','fresh_code','create_group','edit_group','renew_code','join_group','leave_group',
     'save_assignment','delete_assignment','submit_work','grade_work','return_work','add_comment','admin_user','admin_messages','admin_delete_comment','admin_decide_teacher','admin_set_role','admin_set_blocked','admin_reset_password','request_teacher','limit_checks') loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.s);
  end loop;
end $$;
grant execute on function public.is_active(), public.is_admin(), public.is_staff(), public.teaches(uuid), public.in_group(uuid), public.can_read(), public.knows(uuid), public.owns_work(uuid), public.checks_work(uuid),
  public.can_upload(text), public.can_open_file(text), public.can_drop_file(text), public.create_group(text), public.edit_group(uuid, text, boolean), public.renew_code(uuid), public.join_group(text), public.leave_group(uuid, uuid),
  public.save_assignment(jsonb), public.delete_assignment(uuid), public.submit_work(uuid, text, jsonb), public.grade_work(uuid, integer, text), public.return_work(uuid, text), public.add_comment(uuid, text),
  public.admin_user(uuid), public.admin_messages(text, timestamptz), public.admin_delete_comment(uuid), public.admin_decide_teacher(uuid, boolean), public.admin_set_role(uuid, text), public.admin_set_blocked(uuid, boolean),
  public.admin_reset_password(uuid), public.request_teacher(text) to authenticated;
commit;
