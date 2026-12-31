-- 收回 002：不能再開新家庭。已經開好的家庭和章都留著，照常使用。
begin;
drop function if exists public.stampcard_new(text);
drop table if exists stampcard.limits;
alter table stampcard.kids drop constraint if exists open_not_endless;
create or replace function stampcard.reward_ok(r jsonb) returns boolean
language sql immutable set search_path='' as $$
  select coalesce(case r->>'t'
    when 's' then r->>'id' ~ '^[a-z0-9]{1,20}$'
    when 'r' then r->>'icon' ~ '^[a-z0-9]{1,20}$' and char_length(r->>'name') between 1 and 20
  end,false)
$$;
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
  return jsonb_build_object('ok',true,'rev',f.rev,'results',res,'state',stampcard.state(f.id));
end $$;
commit;
