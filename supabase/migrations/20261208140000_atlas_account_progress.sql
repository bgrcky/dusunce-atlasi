begin;

create table public.atlas_account_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  atlas text not null check (atlas in ('west', 'far-east', 'india', 'middle-east')),
  data jsonb not null check (
    jsonb_typeof(data) = 'object'
    and data ?& array['read', 'notes', 'goal', 'dates']
    and jsonb_typeof(data -> 'read') = 'object'
    and jsonb_typeof(data -> 'notes') = 'object'
    and jsonb_typeof(data -> 'goal') = 'object'
    and jsonb_typeof(data -> 'dates') = 'object'
  ),
  version bigint not null default 1,
  updated_at timestamptz not null default now(),
  primary key (user_id, atlas)
);

alter table public.atlas_account_progress enable row level security;
revoke all on public.atlas_account_progress from public, anon, authenticated;
grant select on public.atlas_account_progress to authenticated;
grant insert (atlas, data) on public.atlas_account_progress to authenticated;

create policy atlas_progress_read_own
  on public.atlas_account_progress for select to authenticated
  using (user_id = (select auth.uid()));

create policy atlas_progress_insert_own
  on public.atlas_account_progress for insert to authenticated
  with check (user_id = (select auth.uid()));

-- An update must match the last version read by the client.
-- A concurrent update returns no rows and leaves the later snapshot intact.
create function public.save_atlas_account_progress(
  p_atlas text,
  p_expected_version bigint,
  p_data jsonb
)
returns table (version bigint, updated_at timestamptz)
language sql
security definer
set search_path = ''
as $$
  update public.atlas_account_progress as progress
  set data = p_data,
      version = progress.version + 1,
      updated_at = pg_catalog.statement_timestamp()
  where progress.user_id = (select auth.uid())
    and progress.atlas = p_atlas
    and progress.version = p_expected_version
  returning progress.version, progress.updated_at;
$$;

revoke all on function public.save_atlas_account_progress(text, bigint, jsonb)
  from public, anon, authenticated;
grant execute on function public.save_atlas_account_progress(text, bigint, jsonb)
  to authenticated;

commit;
