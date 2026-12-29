create sequence member_no_seq;
create table members (
  user_id uuid primary key references auth.users on delete restrict,
  member_no text unique not null default 'BFOM-M-' || lpad(nextval('member_no_seq')::text, 4, '0'),
  full_name text not null, phone text not null, national_id text unique not null,
  dob date not null check (dob > '1900-01-01'), location text not null,
  kin_name text not null, kin_phone text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  fee_method text check (fee_method in ('cash','bank')), fee_reference text unique,
  fee_verified_by uuid, fee_verified_at timestamptz, consented_at timestamptz not null default now()
);
create table officials (user_id uuid primary key references auth.users);
create table audit_log (id bigint generated always as identity primary key, actor uuid not null, action text not null, target uuid not null, at timestamptz not null default now());

create function is_official() returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from officials where user_id = auth.uid()) $$;

create function new_member() returns trigger language plpgsql security definer set search_path = public as $$
declare d jsonb := new.raw_user_meta_data;
begin
  if (d->>'dob')::date > current_date - interval '18 years' then raise exception 'Must be 18 or older'; end if;
  insert into members (user_id, full_name, phone, national_id, dob, location, kin_name, kin_phone)
  values (new.id, d->>'full_name', d->>'phone', d->>'national_id', (d->>'dob')::date, d->>'location', d->>'kin_name', d->>'kin_phone');
  update auth.users set raw_user_meta_data = '{}' where id = new.id;
  return new;
end $$;
create trigger on_signup after insert on auth.users for each row execute function new_member();

create function verify_fee(target uuid, method text, reference text) returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_official() or target = auth.uid() then raise exception 'Not allowed'; end if;
  update members set fee_method = method, fee_reference = reference, fee_verified_by = auth.uid(), fee_verified_at = now()
  where user_id = target and status = 'pending' and fee_verified_at is null;
  if not found then raise exception 'Nothing to verify'; end if;
  insert into audit_log (actor, action, target) values (auth.uid(), 'verify_fee', target);
end $$;

create function decide(target uuid, approve boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_official() or target = auth.uid() then raise exception 'Not allowed'; end if;
  update members set status = case when approve then 'approved' else 'rejected' end
  where user_id = target and status = 'pending' and (not approve or fee_verified_at is not null);
  if not found then raise exception 'Verify the fee first, or already decided'; end if;
  insert into audit_log (actor, action, target) values (auth.uid(), case when approve then 'approve' else 'reject' end, target);
end $$;

alter table members enable row level security;
alter table officials enable row level security;
alter table audit_log enable row level security;
create policy read_members on members for select to authenticated using (user_id = auth.uid() or is_official());
revoke execute on function verify_fee, decide from public, anon;
grant execute on function verify_fee, decide to authenticated;
