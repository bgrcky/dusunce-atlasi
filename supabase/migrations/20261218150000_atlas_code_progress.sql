begin;
create schema atlas_sync_private;
revoke all on schema atlas_sync_private from public, anon, authenticated;
create table atlas_sync_private.progress (
  code_hash bytea not null,
  atlas text not null check (atlas in ('west','far-east','india','middle-east')),
  version bigint not null default 1,
  data jsonb not null check (
    jsonb_typeof(data) = 'object'
    and data ?& array['read','notes','goal','dates']
    and jsonb_typeof(data -> 'read') = 'object'
    and jsonb_typeof(data -> 'notes') = 'object'
    and jsonb_typeof(data -> 'goal') = 'object'
    and jsonb_typeof(data -> 'dates') = 'object'
    and pg_column_size(data) <= 524288
  ),
  primary key (code_hash, atlas)
);
alter table atlas_sync_private.progress enable row level security;
revoke all on table atlas_sync_private.progress from public, anon, authenticated;

create function public.read_atlas_code_progress(p_code text, p_atlas text)
returns table(version bigint, data jsonb)
language sql stable security definer set search_path = ''
as $$
  select p.version,p.data from atlas_sync_private.progress p
  where p_code ~ '^[0-9a-f]{64}$'
    and p.code_hash = pg_catalog.sha256(pg_catalog.convert_to(p_code,'UTF8'))
    and p.atlas = p_atlas;
$$;

create function public.save_atlas_code_progress(
  p_code text, p_atlas text, p_expected_version bigint, p_data jsonb
)
returns table(version bigint)
language plpgsql security definer set search_path = ''
as $$
declare
  key_hash bytea;
begin
  if p_code is null or p_code !~ '^[0-9a-f]{64}$' or p_expected_version is null then
    return;
  end if;
  key_hash := pg_catalog.sha256(pg_catalog.convert_to(p_code,'UTF8'));
  if p_expected_version = 0 then
    return query insert into atlas_sync_private.progress as p (code_hash, atlas, data)
      values (key_hash,p_atlas,p_data)
      on conflict (code_hash,atlas) do nothing
      returning p.version;
  else
    return query update atlas_sync_private.progress p
      set data=p_data, version=p.version+1
      where p.code_hash=key_hash and p.atlas=p_atlas and p.version=p_expected_version
      returning p.version;
  end if;
end;
$$;
revoke all on function public.read_atlas_code_progress(text,text) from public, anon, authenticated;
revoke all on function public.save_atlas_code_progress(text,text,bigint,jsonb) from public, anon, authenticated;
grant execute on function public.read_atlas_code_progress(text,text) to anon, authenticated;
grant execute on function public.save_atlas_code_progress(text,text,bigint,jsonb) to anon, authenticated;
commit;
