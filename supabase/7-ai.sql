-- O‘rgan, 7-bosqich: ikki xil premium (Premium va Premium Plus) va AI suhbat hisobi.
-- 6-limit.sql dan keyin. SQL Editor ga to‘liq qo‘yib, Run bosing. Qayta ishga tushirsa ham bo‘ladi.
-- Eski premiumlar, natijalar va ballar o‘zgarmaydi. 5- yoki 6-faylni qayta ishga tushirsangiz, keyin buni ham qayta ishga tushiring.
begin;
alter table public.premium add column if not exists plus_until timestamptz;
alter table public.premium add column if not exists asked_plan text not null default 'premium';
alter table public.premium drop constraint if exists premium_asked_plan_check;
alter table public.premium add constraint premium_asked_plan_check check (asked_plan in ('premium','plus'));

create table if not exists public.ai_config(              -- bitta qator. Limitlar soniyada
  id boolean primary key default true check (id),
  enabled boolean not null default false,
  free_secs integer not null default 180,                 -- tekin: bir marta 3 daqiqa
  day_secs integer not null default 300,                  -- Premium: kuniga 5 daqiqa
  month_secs integer not null default 3600,               -- Premium: oyiga 60 daqiqa
  shared_month_secs integer not null default 360000       -- tekin va Premium hammasi birga: oyiga 100 soat (xarajat chegarasi)
);
insert into public.ai_config default values on conflict do nothing;
create table if not exists public.ai_usage(               -- faqat vaqt yoziladi, suhbat matni va ovozi saqlanmaydi
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null, secs integer not null default 0, capped integer not null default 0,
  primary key (user_id, day)
);
create index if not exists ai_usage_day on public.ai_usage(day);
create table if not exists public.ai_sessions(            -- har kimda bitta ochiq suhbat
  user_id uuid primary key references public.profiles(id) on delete cascade,
  id uuid not null default gen_random_uuid(), started_at timestamptz not null default now(), turns integer not null default 0
);
alter table public.ai_config enable row level security;
alter table public.ai_usage enable row level security;
alter table public.ai_sessions enable row level security;
revoke all on public.ai_config, public.ai_usage, public.ai_sessions from public, anon, authenticated;

create or replace function public.has_plus() returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_staff() or (public.is_active() and exists(select 1 from public.premium where user_id = (select auth.uid()) and plus_until > now()))
$$;
create or replace function public.has_premium() returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_staff() or (public.is_active() and exists(select 1 from public.premium where user_id = (select auth.uid()) and (until > now() or plus_until > now())))
$$;

-- ---------- AI vaqti ----------
create or replace function public.ai_left() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare c public.ai_config; d int; m int; a int; pl text; l int;
begin
  if not public.is_active() then raise exception 'not_allowed'; end if;
  select * into c from public.ai_config;
  if public.has_plus() then return jsonb_build_object('on', c.enabled, 'plan', 'plus', 'left', null); end if;
  select coalesce(sum(secs) filter (where day = public.tk_day()), 0), coalesce(sum(secs) filter (where day >= date_trunc('month', public.tk_day())::date), 0), coalesce(sum(secs), 0)
    into d, m, a from public.ai_usage where user_id = auth.uid();
  if public.has_premium() then pl := 'premium'; l := least(c.day_secs - d, c.month_secs - m);
  else pl := 'free'; l := c.free_secs - a; end if;
  return jsonb_build_object('on', c.enabled, 'plan', pl, 'left', greatest(l, 0), 'day', c.day_secs, 'month', c.month_secs, 'free', c.free_secs, 'month_left', greatest(c.month_secs - m, 0));
end $$;
create or replace function public.ai_start() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s jsonb; sid uuid;
begin
  perform public.hit('ai_start', 40, 3600);
  s := public.ai_left();
  if not (s->>'on')::boolean and not public.is_admin() then raise exception 'ai_off'; end if;
  if s->>'left' is not null then
    if (s->>'left')::int < 5 then raise exception 'ai_limit'; end if;
    if (select coalesce(sum(capped), 0) from public.ai_usage where day >= date_trunc('month', public.tk_day())::date) >= (select shared_month_secs from public.ai_config) then raise exception 'ai_busy'; end if;
  end if;
  insert into public.ai_sessions(user_id) values (auth.uid())
    on conflict (user_id) do update set id = gen_random_uuid(), started_at = now(), turns = 0 returning id into sid;
  return s || jsonb_build_object('session', sid);
end $$;
-- speak = true: o‘quvchi gapirdi (vaqti qolmagan bo‘lsa to‘xtaydi). false: AI javobi, u doim yoziladi
create or replace function public.ai_charge(sid uuid, secs integer, speak boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s jsonb;
begin
  if secs is null or speak is null or secs < 1 or secs > 130 then raise exception 'ai_bad'; end if;
  perform public.hit('ai_charge', 900, 3600);
  perform pg_advisory_xact_lock(hashtextextended('ai:' || auth.uid()::text, 0));
  if not exists(select 1 from public.ai_sessions x where x.user_id = auth.uid() and x.id = sid and x.started_at > now() - interval '3 hours') then raise exception 'ai_session'; end if;
  s := public.ai_left();
  if not (s->>'on')::boolean and not public.is_admin() then raise exception 'ai_off'; end if;
  if speak and s->>'left' is not null and (s->>'left')::int <= 0 then raise exception 'ai_limit'; end if;
  insert into public.ai_usage as u(user_id, day, secs, capped) values (auth.uid(), public.tk_day(), ai_charge.secs, case when s->>'left' is null then 0 else ai_charge.secs end)
    on conflict (user_id, day) do update set secs = u.secs + excluded.secs, capped = u.capped + excluded.capped;
  if speak then update public.ai_sessions x set turns = x.turns + 1 where x.user_id = auth.uid(); end if;
  return public.ai_left();
end $$;
-- yakuniy tahlil: har suhbatga bir marta, kamida 2 ta javobdan keyin
create or replace function public.ai_finish(sid uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_active() then raise exception 'not_allowed'; end if;
  delete from public.ai_sessions x where x.user_id = auth.uid() and x.id = sid and x.turns >= 2;
  if not found then raise exception 'ai_session'; end if;
end $$;
create or replace function public.admin_ai(turn_on boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if turn_on is not null then
    update public.ai_config set enabled = turn_on where true;
    perform public.log_admin(case when turn_on then 'ai_on' else 'ai_off' end, null);
  end if;
  return (select jsonb_build_object('on', (select enabled from public.ai_config), 'secs', coalesce(sum(secs), 0), 'capped', coalesce(sum(capped), 0), 'users', count(distinct user_id), 'cap', (select shared_month_secs from public.ai_config))
    from public.ai_usage where day >= date_trunc('month', public.tk_day())::date);
end $$;

-- ---------- tarif so‘rash va berish ----------
create or replace function public.request_premium(plan text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if plan is null or plan not in ('premium','plus') then raise exception 'bad_question'; end if;
  perform public.hit('request_premium', 5, 86400);
  insert into public.premium(user_id, asked_at, asked_plan) values (auth.uid(), now(), plan) on conflict (user_id) do update set asked_at = now(), asked_plan = excluded.asked_plan;
end $$;
create or replace function public.request_premium() returns void
language sql security definer set search_path = '' as $$ select public.request_premium('premium') $$;
-- Plus olinganda qolgan oddiy premium kunlari kuymaydi: ular Plus tugagach davom etadi. months = 0: shu tarif bekor bo‘ladi
create or replace function public.admin_set_premium(target uuid, months integer, plan text) returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare d timestamptz;
begin
  if plan = 'premium' then return public.admin_set_premium(target, months); end if;
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if plan is distinct from 'plus' or months is null or months < 0 or months > 24 then raise exception 'bad_question'; end if;
  if not exists(select 1 from public.profiles where id = target) then raise exception 'not_found'; end if;
  insert into public.premium as p(user_id, plus_until) values (target, case when months > 0 then now() + make_interval(months => months) end)
    on conflict (user_id) do update set asked_at = null,
      until = case when months > 0 and p.until > now() then p.until + make_interval(months => months) else p.until end,
      plus_until = case when months > 0 then greatest(p.plus_until, now()) + make_interval(months => months) end
    returning plus_until into d;
  perform public.log_admin(case when months > 0 then 'plus_on' else 'plus_off' end, target, case when months > 0 then months || ' oy' end);
  return d;
end $$;

revoke execute on function public.has_plus(), public.has_premium(), public.ai_left(), public.ai_start(), public.ai_charge(uuid, integer, boolean), public.ai_finish(uuid), public.admin_ai(boolean),
  public.request_premium(text), public.request_premium(), public.admin_set_premium(uuid, integer, text) from public, anon, authenticated;
grant execute on function public.has_plus(), public.has_premium(), public.ai_left(), public.ai_start(), public.ai_charge(uuid, integer, boolean), public.ai_finish(uuid), public.admin_ai(boolean),
  public.request_premium(text), public.request_premium(), public.admin_set_premium(uuid, integer, text) to authenticated;
notify pgrst, 'reload schema';
commit;
