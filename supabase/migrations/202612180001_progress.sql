begin;
create table public.student_progress (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  revision integer not null default 1 check (revision > 0),
  snapshot jsonb not null check (jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=10000000)
);
alter table public.student_progress enable row level security;
revoke all on public.student_progress from public, anon, authenticated;
grant select, insert(snapshot), update(snapshot,revision) on public.student_progress to authenticated;
create policy own_progress on public.student_progress to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

-- SECURITY INVOKER keeps reads and writes subject to the caller's RLS policies.
create function public.save_progress(expected integer, payload jsonb)
returns integer language plpgsql security invoker set search_path='' as $$
declare saved integer;
begin
  if expected=0 then
    insert into public.student_progress(snapshot) values(payload)
      on conflict do nothing returning revision into saved;
  else
    update public.student_progress set snapshot=payload, revision=revision+1
      where owner=auth.uid() and revision=expected returning revision into saved;
  end if;
  if saved is null then raise exception 'Revision conflict' using errcode='40001'; end if;
  return saved;
end $$;
-- No caller-supplied ID. The authenticated account and its dependent row are removed together.
create function public.delete_my_account() returns void language sql security definer set search_path=''
as $$ delete from auth.users where id=auth.uid() $$;
revoke all on function public.delete_my_account(), public.save_progress(integer,jsonb) from public,anon;
grant execute on function public.delete_my_account(), public.save_progress(integer,jsonb) to authenticated;
commit;
