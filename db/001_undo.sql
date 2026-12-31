-- 整個拿掉集章卡（含所有章）。說話遊戲不受影響。
begin;
drop function if exists public.stampcard_pull(text,bigint), public.stampcard_act(text,jsonb);
drop schema if exists stampcard cascade;
commit;
