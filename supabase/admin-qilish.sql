-- Birinchi adminni belgilash. Avval saytda ro‘yxatdan o‘ting, keyin LOGIN o‘rniga o‘z loginingizni yozib, Run bosing.
update public.profiles set role = 'admin' where nick = 'LOGIN' returning nick, role;
