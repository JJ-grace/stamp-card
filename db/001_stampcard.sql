-- 集章卡：家人共用
-- 全部放在自己的 schema「stampcard」，不碰說話遊戲的任何資料表。
-- 對外只開兩個函式：stampcard_pull（讀）和 stampcard_act（改），都要帶家庭連結裡的密鑰。
-- 資料庫只存密鑰的 SHA-256，從資料庫看不出連結；家庭由管理者新增，公開金鑰不能自己開家庭。
begin;

create schema stampcard;
revoke all on schema stampcard from public;

create table stampcard.families(
  id uuid primary key default gen_random_uuid(),
  key_hash bytea not null unique check(octet_length(key_hash)=32),
  rev bigint not null default 1,
  created_at timestamptz not null default now()
);

create table stampcard.kids(
  family_id uuid not null references stampcard.families(id) on delete cascade,
  id text not null check(id ~ '^[a-z0-9]{1,24}$'),
  born bigint not null,
  fruit text not null check(fruit ~ '^[a-z0-9]{1,20}$'),
  name text not null check(char_length(name) between 1 and 20),
  open text[] not null default '{}',
  gone boolean not null default false,
  card_id text check(card_id ~ '^[a-z0-9]{1,24}$'),
  card_size int check(card_size between 1 and 100),
  card_reward jsonb,
  stamps jsonb not null default '[]' check(jsonb_typeof(stamps)='array'),
  last_card jsonb,               -- 剛兌換的那張，只用來復原
  primary key(family_id,id),
  check((card_id is null)=(card_size is null) and (card_id is null)=(card_reward is null)),
  constraint never_over_size check(jsonb_array_length(stamps)<=coalesce(card_size,0))
);

create table stampcard.rewards(
  family_id uuid not null references stampcard.families(id) on delete cascade,
  id text not null check(id ~ '^[a-z0-9]{1,24}$'),
  born bigint not null,
  icon text not null check(icon ~ '^[a-z0-9]{1,20}$'),
  name text not null check(char_length(name) between 1 and 20),
  gone boolean not null default false,
  primary key(family_id,id)
);

-- 做過的動作：手機沒收到回覆而重送時，不會算兩次
create table stampcard.ops(
  family_id uuid not null references stampcard.families(id) on delete cascade,
  id text not null check(id ~ '^[a-z0-9]{8,40}$'),
  why text,                      -- null = 成功，其他 = 沒算進去的原因
  at timestamptz not null default now(),
  primary key(family_id,id)
);

alter table stampcard.families enable row level security;
alter table stampcard.kids enable row level security;
alter table stampcard.rewards enable row level security;
alter table stampcard.ops enable row level security;
revoke all on all tables in schema stampcard from public, anon, authenticated;

create function stampcard.reward_ok(r jsonb) returns boolean
language sql immutable set search_path='' as $$
  select coalesce(case r->>'t'
    when 's' then r->>'id' ~ '^[a-z0-9]{1,20}$'
    when 'r' then r->>'icon' ~ '^[a-z0-9]{1,20}$' and char_length(r->>'name') between 1 and 20
  end,false)
$$;

-- 一個動作。回傳 null = 成功。呼叫前 families 那一列已經鎖住，所以同一家的動作一個一個來。
create function stampcard.apply(f uuid, o jsonb) returns text
language plpgsql set search_path='' as $$
declare
  k stampcard.kids; t text := o->>'t'; n int; w jsonb;
begin
  if t='kid_add' then
    if (select count(*) from stampcard.kids where family_id=f)>=60 then return 'many'; end if;
    insert into stampcard.kids(family_id,id,born,fruit,name)
      values(f,o->>'kid',(o->>'born')::bigint,o->>'fruit',o->>'name') on conflict do nothing;
    return null;
  elsif t='reward_add' then
    if (select count(*) from stampcard.rewards where family_id=f)>=200 then return 'many'; end if;
    insert into stampcard.rewards(family_id,id,born,icon,name)
      values(f,o->>'reward',(o->>'born')::bigint,o->>'icon',o->>'name') on conflict do nothing;
    return null;
  elsif t='reward_edit' then
    update stampcard.rewards set icon=o->>'icon',name=o->>'name' where family_id=f and id=o->>'reward';
    return case when found then null else 'gone' end;
  elsif t='reward_gone' then
    update stampcard.rewards set gone=(o->>'gone')::boolean where family_id=f and id=o->>'reward';
    return case when found then null else 'gone' end;
  end if;

  select * into k from stampcard.kids where family_id=f and id=o->>'kid';
  if not found then return 'gone'; end if;
  if t='kid_edit' then
    update stampcard.kids set fruit=o->>'fruit',name=o->>'name' where family_id=f and id=k.id;
    return null;
  elsif t='kid_gone' then
    update stampcard.kids set gone=(o->>'gone')::boolean where family_id=f and id=k.id;
    return null;
  end if;
  if k.gone then return 'gone'; end if;

  if t='card_open' then
    if k.card_id is not null then return 'has_card'; end if;
    if not stampcard.reward_ok(o->'reward') then return 'bad'; end if;
    update stampcard.kids set card_id=o->>'card',card_size=(o->>'size')::int,card_reward=o->'reward',stamps='[]'
      where family_id=f and id=k.id;
    return null;
  elsif t='unredeem' then
    if k.card_id is not null or k.last_card->>'id' is distinct from o->>'card' then return 'card'; end if;
    update stampcard.kids set card_id=last_card->>'id',card_size=(last_card->>'size')::int,
        card_reward=last_card->'reward',stamps=last_card->'stamps',last_card=null,
        open=case when (last_card->>'unlocked')::boolean then array_remove(open,last_card->'reward'->>'id') else open end
      where family_id=f and id=k.id;
    return null;
  end if;

  if k.card_id is null or k.card_id is distinct from o->>'card' then return 'card'; end if;
  n := jsonb_array_length(k.stamps);
  if t='card_edit' then
    if (o->>'size')::int<n then return 'size'; end if;
    if not stampcard.reward_ok(o->'reward') then return 'bad'; end if;
    update stampcard.kids set card_size=(o->>'size')::int,card_reward=o->'reward' where family_id=f and id=k.id;
    return null;
  elsif t='stamp' then
    if n>=k.card_size then return 'full'; end if;
    if coalesce(o->>'s','') !~ '^[a-z0-9]{1,40}$' or coalesce(o->>'p','') !~ '^[a-z0-9]{1,20}$' then return 'bad'; end if;
    update stampcard.kids set stamps=stamps||jsonb_build_array(jsonb_build_object('s',o->>'s','p',o->>'p'))
      where family_id=f and id=k.id;
    return null;
  elsif t='peel' then -- 指定拿掉哪一個章，兩支手機同時扣同一個只會扣一次
    update stampcard.kids set stamps=coalesce((select jsonb_agg(e order by i)
        from jsonb_array_elements(k.stamps) with ordinality x(e,i) where e->>'s' is distinct from o->>'s'),'[]')
      where family_id=f and id=k.id;
    return null;
  elsif t='redeem' then
    if n<k.card_size then return 'notfull'; end if;
    w := k.card_reward;
    update stampcard.kids set card_id=null,card_size=null,card_reward=null,stamps='[]',
        last_card=jsonb_build_object('id',k.card_id,'size',k.card_size,'reward',w,'stamps',k.stamps,
          'unlocked',w->>'t'='s' and not (w->>'id'=any(k.open))),
        open=case when w->>'t'='s' and not (w->>'id'=any(k.open)) then open||(w->>'id') else open end
      where family_id=f and id=k.id;
    return null;
  end if;
  return 'bad';
exception when data_exception or integrity_constraint_violation then
  return 'bad';                  -- 看不懂的動作只丟掉它自己，不卡住後面的
end $$;

create function stampcard.state(f uuid) returns jsonb
language sql stable set search_path='' as $$
  select jsonb_build_object(
    'kids',coalesce((select jsonb_agg(jsonb_build_object('id',id,'born',born,'fruit',fruit,'name',name,'open',open,'gone',gone,
        'card',case when card_id is not null then jsonb_build_object('id',card_id,'size',card_size,'reward',card_reward,'stamps',stamps) end,
        'last',last_card) order by born,id) from stampcard.kids where family_id=f),'[]'),
    'rewards',coalesce((select jsonb_agg(jsonb_build_object('id',id,'born',born,'icon',icon,'name',name,'gone',gone) order by born,id)
        from stampcard.rewards where family_id=f),'[]'))
$$;

-- 讀：rev 沒變就只回 rev，省流量
create function public.stampcard_pull(p_key text, p_rev bigint default 0) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare f stampcard.families;
begin
  select * into f from stampcard.families where key_hash=sha256(convert_to(coalesce(p_key,''),'UTF8'));
  if not found then return '{"ok":false}'; end if;
  if f.rev=p_rev then return jsonb_build_object('ok',true,'rev',f.rev); end if;
  return jsonb_build_object('ok',true,'rev',f.rev,'state',stampcard.state(f.id));
end $$;

-- 改：一次最多 50 個動作，照順序做；每個動作有自己的 id，重送只算一次
create function public.stampcard_act(p_key text, p_ops jsonb) returns jsonb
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
  return jsonb_build_object('ok',true,'rev',f.rev,'results',res,'state',stampcard.state(f.id));
end $$;

revoke all on all functions in schema stampcard from public, anon, authenticated;
revoke all on function public.stampcard_pull(text,bigint), public.stampcard_act(text,jsonb) from public, anon, authenticated;
grant execute on function public.stampcard_pull(text,bigint), public.stampcard_act(text,jsonb) to anon;

commit;
