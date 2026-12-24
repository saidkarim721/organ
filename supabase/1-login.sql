-- O‘rgan, 1-bosqich: login, rollar, natijani saqlash.
-- Supabase > SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi.
begin;
create extension if not exists pgcrypto with schema extensions;

-- ---------- jadvallar ----------
create table if not exists public.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  nick text not null unique check (nick ~ '^[a-z][a-z0-9_]{2,19}$'),
  name text not null check (char_length(btrim(name)) between 2 and 30 and name !~ '[<>[:cntrl:]]'),
  role text not null default 'student' check (role in ('student','teacher','admin')),
  blocked boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.teacher_requests(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  note text not null check (char_length(btrim(note)) between 3 and 200),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create table if not exists public.progress(
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 500000),
  ver integer not null default 1,
  updated_at timestamptz not null default now()
);

-- ---------- triggerlar ----------
-- yangi foydalanuvchi: login emailning @ gacha qismidan olinadi, rol har doim o‘quvchi
create or replace function public.on_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n text := lower(split_part(new.email, '@', 1));
begin
  if n in ('admin','administrator','moderator','organ','ustoz','support') then raise exception 'nick_reserved'; end if;
  insert into public.profiles(id, nick, name) values (new.id, n, n);
  return new;
end $$;
drop trigger if exists organ_new_user on auth.users;
create trigger organ_new_user after insert on auth.users for each row execute function public.on_new_user();

create or replace function public.bump_progress() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.ver := case when tg_op = 'UPDATE' then old.ver + 1 else 1 end;
  return new;
end $$;
drop trigger if exists organ_bump on public.progress;
create trigger organ_bump before insert or update on public.progress for each row execute function public.bump_progress();

-- ---------- yordamchi ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles where id = (select auth.uid()) and role = 'admin' and not blocked)
$$;

-- ---------- ruxsatlar (RLS) ----------
alter table public.profiles enable row level security;
alter table public.teacher_requests enable row level security;
alter table public.progress enable row level security;
revoke all on public.profiles, public.teacher_requests, public.progress from public, anon, authenticated;
grant select on public.profiles, public.teacher_requests to authenticated;
grant update (name) on public.profiles to authenticated;          -- rol, login va blokni o‘zgartirib bo‘lmaydi
grant select on public.progress to authenticated;
grant insert (user_id, data), update (data) on public.progress to authenticated;

drop policy if exists "profil: o‘zi yoki admin ko‘radi" on public.profiles;
create policy "profil: o‘zi yoki admin ko‘radi" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists "profil: o‘z ismini o‘zgartiradi" on public.profiles;
create policy "profil: o‘z ismini o‘zgartiradi" on public.profiles for update to authenticated
  using (id = (select auth.uid()) and not blocked) with check (id = (select auth.uid()));
drop policy if exists "so‘rov: o‘zi yoki admin ko‘radi" on public.teacher_requests;
create policy "so‘rov: o‘zi yoki admin ko‘radi" on public.teacher_requests for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists "natija: faqat o‘ziniki" on public.progress;
create policy "natija: faqat o‘ziniki" on public.progress for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ---------- amallar ----------
create or replace function public.request_teacher(note text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student' and not p.blocked) then raise exception 'not_allowed'; end if;
  insert into public.teacher_requests as t(user_id, note) values (auth.uid(), btrim(request_teacher.note))
  on conflict (user_id) do update set note = excluded.note, status = 'pending', created_at = now(), decided_at = null
    where t.status <> 'pending';
end $$;

create or replace function public.admin_decide_teacher(target uuid, ok boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  update public.teacher_requests set status = case when ok then 'approved' else 'rejected' end, decided_at = now()
    where user_id = target and status = 'pending';
  if not found then raise exception 'not_found'; end if;
  if ok then update public.profiles set role = 'teacher' where id = target and role = 'student'; end if;
end $$;

create or replace function public.admin_set_role(target uuid, new_role text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if target = auth.uid() then raise exception 'self'; end if;      -- saytda admin qolmay qolmasin
  if new_role is null or new_role not in ('student','teacher','admin') then raise exception 'bad_role'; end if;
  update public.profiles set role = new_role where id = target;
  if not found then raise exception 'not_found'; end if;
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
end $$;

-- vaqtinchalik parol: admin uni egasiga aytadi, egasi profilida almashtiradi
create or replace function public.admin_reset_password(target uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare abc text := 'abcdefghijkmnpqrstuvwxyz23456789'; b bytea := extensions.gen_random_bytes(10); pw text := '';
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if target = auth.uid() then raise exception 'self'; end if;
  if exists(select 1 from public.profiles where id = target and role = 'admin') then raise exception 'not_allowed'; end if;
  for i in 0..9 loop pw := pw || substr(abc, get_byte(b, i) % 32 + 1, 1); end loop;
  update auth.users set encrypted_password = extensions.crypt(pw, extensions.gen_salt('bf', 10)), updated_at = now() where id = target;
  if not found then raise exception 'not_found'; end if;
  delete from auth.sessions where user_id = target;
  return pw;
end $$;

revoke execute on function public.on_new_user(), public.bump_progress(), public.is_admin(), public.request_teacher(text),
  public.admin_decide_teacher(uuid, boolean), public.admin_set_role(uuid, text), public.admin_set_blocked(uuid, boolean),
  public.admin_reset_password(uuid) from public, anon, authenticated;
grant execute on function public.is_admin(), public.request_teacher(text), public.admin_decide_teacher(uuid, boolean),
  public.admin_set_role(uuid, text), public.admin_set_blocked(uuid, boolean), public.admin_reset_password(uuid) to authenticated;
commit;
