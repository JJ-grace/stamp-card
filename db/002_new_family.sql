-- 集章卡：讓別的家庭自己開一家
-- 只動集章卡自己的東西：stampcard 這個 schema，和 public 裡 stampcard_ 開頭的函式。
-- 對外多開一個函式 stampcard_new；其餘權限不變。現有家庭的連結和章都不受影響。
begin;

-- 數量上限，只有一列。要改就跑：update stampcard.limits set per_day=50, total=500;
-- 設成 0 就是暫停開新家庭，已經有的家庭照常使用。
create table stampcard.limits(
  only_row boolean primary key default true check(only_row),
  per_day int not null check(per_day>=0),   -- 台灣時間每一天
  total int not null check(total>=0)        -- 全部加起來，包含已經有的
);
insert into stampcard.limits(per_day,total) values(30,200);
alter table stampcard.limits enable row level security;
revoke all on stampcard.limits from public, anon, authenticated;

-- 開一家。密鑰由手機產生並先記住，所以連按兩下、沒收到回覆而重送，都是同一把，只會有一家。
create function public.stampcard_new(p_key text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare h bytea; l stampcard.limits;
begin
  if p_key is null or p_key !~ '^[a-z0-9]{32}$' then
    raise exception 'stampcard: bad request' using errcode='22023';
  end if;
  h := sha256(convert_to(p_key,'UTF8'));
  if exists(select 1 from stampcard.families where key_hash=h) then return '{"ok":true}'; end if;
  select * into l from stampcard.limits for update;   -- 排隊，一次開一家，才不會同時擠過上限
  if exists(select 1 from stampcard.families where key_hash=h) then return '{"ok":true}'; end if;
  if (select count(*) from stampcard.families)>=coalesce(l.total,0) then return '{"ok":false,"why":"total"}'; end if;
  if (select count(*) from stampcard.families
      where created_at>=date_trunc('day',now() at time zone 'Asia/Taipei') at time zone 'Asia/Taipei')>=l.per_day
    then return '{"ok":false,"why":"day"}'; end if;
  insert into stampcard.families(key_hash) values(h);
  return '{"ok":true}';
end $$;
revoke all on function public.stampcard_new(text) from public, anon, authenticated;
grant execute on function public.stampcard_new(text) to anon;

-- 以前只有自家人有密鑰，現在誰都能開一家，所以每一家能佔的空間也要有上限。
-- 1) 獎品欄位不能夾帶一大包別的東西
create or replace function stampcard.reward_ok(r jsonb) returns boolean
language sql immutable set search_path='' as $$
  select octet_length(r::text)<=300 and coalesce(case r->>'t'
    when 's' then r->>'id' ~ '^[a-z0-9]{1,20}$'
    when 'r' then r->>'icon' ~ '^[a-z0-9]{1,20}$' and char_length(r->>'name') between 1 and 20
  end,false)
$$;
-- 2) 解鎖的圖案最多 100 種（現在有 14 種）
alter table stampcard.kids add constraint open_not_endless check(cardinality(open)<=100);
-- 3) 做過的動作只留最近 2000 筆（只用來認出重送的）。和 001 相比，只多了最後那一個 delete。
create or replace function public.stampcard_act(p_key text, p_ops jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare f stampcard.families; o jsonb; oid text; why text; res jsonb := '[]'; changed boolean := false;
begin
  select * into f from stampcard.families where key_hash=sha256(convert_to(coalesce(p_key,''),'UTF8')) for update;
  if not found then return '{"ok":false}'; end if;
  if jsonb_typeof(p_ops) is distinct from 'array' or jsonb_array_length(p_ops)>50 or pg_column_size(p_ops)>60000 then
    raise exception 'stampcard: bad request' using errcode='22023';
  end if;
  for o in select e from jsonb_array_elements(p_ops) with ordinality x(e,i) order by i loop
    oid := o->>'id';
    if oid is null or oid !~ '^[a-z0-9]{8,40}$' then
      raise exception 'stampcard: bad request' using errcode='22023';
    end if;
    select p.why into why from stampcard.ops p where p.family_id=f.id and p.id=oid;
    if not found then
      why := stampcard.apply(f.id,o);
      insert into stampcard.ops(family_id,id,why) values(f.id,oid,why);
      changed := changed or why is null;
    end if;
    res := res||jsonb_build_array(jsonb_build_object('id',oid,'why',why));
  end loop;
  if changed then
    update stampcard.families set rev=rev+1 where id=f.id returning rev into f.rev;
  end if;
  delete from stampcard.ops where family_id=f.id and at<now()-interval '180 days';
  delete from stampcard.ops where family_id=f.id and id in
    (select p.id from stampcard.ops p where p.family_id=f.id order by p.at desc offset 2000);
  return jsonb_build_object('ok',true,'rev',f.rev,'results',res,'state',stampcard.state(f.id));
end $$;

commit;

-- 看看有多少家、有哪些是開了 90 天以上卻從來沒用過的（rev=1 就是一個動作都沒做過）。只看，不刪：
-- select count(*) 全部, count(*) filter(where rev=1 and created_at<now()-interval '90 days') 空的 from stampcard.families;
