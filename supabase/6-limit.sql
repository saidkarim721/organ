-- O‘rgan, 6-bosqich: premium mashqlar hammaga ochiq, tekin foydalanuvchiga kuniga 3 ta.
-- 5-premium.sql dan keyin. SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi.
-- Natijalar, ballar va darslarga tegmaydi: faqat bitta yangi jadval va ruxsat qoidalari.
begin;
create table if not exists public.premium_opens(          -- tekin foydalanuvchi qaysi kuni qaysi premium mashqni ochgan
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  day date not null, opened_at timestamptz not null default now(),
  primary key (user_id, day, lesson_id)
);
create index if not exists premium_opens_lesson on public.premium_opens(lesson_id);
alter table public.premium_opens enable row level security;
revoke all on public.premium_opens from public, anon, authenticated;      -- faqat pastdagi funksiyalar orqali

-- kunlik son shu yerda. O‘zgartirish uchun 3 ni almashtirib, faylni qayta ishga tushiring
create or replace function public.premium_limit() returns integer
language sql immutable set search_path = '' as $$ select 3 $$;

-- hozir ochiq turganlari: bugun ochilgani, yarim tunda bo‘linib qolmasligi uchun oxirgi 2 soatdagisi ham
create or replace function public.opened_now() returns uuid[]
language sql stable security definer set search_path = '' as $$
  select coalesce(array_agg(o.lesson_id), '{}') from public.premium_opens o
    where o.user_id = (select auth.uid()) and (o.day = public.tk_day() or o.opened_at > now() - interval '2 hours') and public.is_active()
$$;
-- savol, matn, audio, o‘yin, check_lesson va reveal_lesson: hammasi shu tekshiruvdan o‘tadi
create or replace function public.lesson_open(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_admin() or exists(select 1 from public.lessons l where l.id = target and l.published
    and case l.access when 'free' then public.is_active() when 'premium' then public.has_premium() or l.id = any(public.opened_now()) else public.can_read() end)
$$;
drop policy if exists "dars: ochiq dars yoki admin" on public.lessons;
create policy "dars: ochiq dars yoki admin" on public.lessons for select to authenticated
  using ((select public.is_admin()) or (published and case access when 'free' then (select public.is_active())
    when 'premium' then (select public.has_premium()) or id = any((select public.opened_now())::uuid[]) else (select public.can_read()) end));

-- cheksiz bo‘lsa limit va left bo‘sh qaytadi
create or replace function public.premium_left() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_active() then raise exception 'not_allowed'; end if;
  if public.has_premium() then return jsonb_build_object('limit', null, 'left', null); end if;
  return jsonb_build_object('limit', public.premium_limit(), 'left',
    greatest(0, public.premium_limit() - (select count(*) from public.premium_opens where user_id = auth.uid() and day = public.tk_day())));
end $$;
-- premium mashqni ochadi va kunlik hisobdan bittasini oladi. Bugun ochilgani qayta hisoblanmaydi
create or replace function public.unlock_lesson(target uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform public.hit('unlock', 60, 3600);
  if not exists(select 1 from public.lessons where id = target and published and access = 'premium') then raise exception 'not_found'; end if;
  if not public.has_premium() then
    perform pg_advisory_xact_lock(hashtextextended('premium_opens:' || auth.uid()::text, 0));   -- bir vaqtda bosilsa ham 3 tadan oshmaydi
    if not exists(select 1 from public.premium_opens where user_id = auth.uid() and lesson_id = target and day = public.tk_day()) then
      if (select count(*) from public.premium_opens where user_id = auth.uid() and day = public.tk_day()) >= public.premium_limit() then raise exception 'daily_limit'; end if;
      insert into public.premium_opens(user_id, lesson_id, day) values (auth.uid(), target, public.tk_day());
    end if;
  end if;
  return public.premium_left();
end $$;

revoke execute on function public.premium_limit(), public.opened_now(), public.lesson_open(uuid), public.premium_left(), public.unlock_lesson(uuid) from public, anon, authenticated;
grant execute on function public.premium_limit() to anon, authenticated;
grant execute on function public.opened_now(), public.premium_left(), public.unlock_lesson(uuid) to authenticated;
commit;
