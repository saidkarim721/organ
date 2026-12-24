-- Faqat telefon yo‘qolib, ikki bosqichli himoya kodini kirita olmay qolganda. LOGIN o‘rniga loginni yozib, Run bosing.
delete from auth.mfa_factors where user_id = (select id from public.profiles where nick = 'LOGIN');
