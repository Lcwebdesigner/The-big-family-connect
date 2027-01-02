-- Safe to run more than once
revoke execute on function next_member_no() from public, anon, authenticated;

create or replace function decide(target uuid, approve boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_official() or target = auth.uid() then raise exception 'Not allowed'; end if;
  update members set status = case when approve then 'approved' else 'rejected' end
  where user_id = target and status = 'pending'
    and (not approve or (fee_verified_at is not null and fee_verified_by is distinct from auth.uid()));
  if not found then raise exception 'Not saved. The fee must be verified, and a different official must approve.'; end if;
  insert into audit_log (actor, action, target) values (auth.uid(), case when approve then 'approve' else 'reject' end, target);
end $$;
