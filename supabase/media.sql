-- Photos, videos and events. Run after content.sql. Safe to run more than once.
alter table posts add column if not exists media_url text check (media_url is null or media_url like 'https://%');

create table if not exists events (
  id bigint generated always as identity primary key,
  title text not null check (trim(title) <> ''),
  location text not null check (trim(location) <> ''),
  body text not null default '',
  starts_at timestamptz not null,
  media_url text check (media_url is null or media_url like 'https://%'),
  created_at timestamptz not null default now()
);
alter table events enable row level security;
drop policy if exists read_events on events;
create policy read_events on events for select to anon, authenticated using (true);
drop policy if exists add_events on events;
create policy add_events on events for insert to authenticated with check (is_official());
drop policy if exists edit_events on events;
create policy edit_events on events for update to authenticated using (is_official()) with check (is_official());
drop policy if exists remove_events on events;
create policy remove_events on events for delete to authenticated using (is_official());
grant select on events to anon, authenticated;
grant insert, update, delete on events to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800, array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists media_read on storage.objects;
create policy media_read on storage.objects for select to authenticated using (bucket_id = 'media' and public.is_official());
drop policy if exists media_add on storage.objects;
create policy media_add on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_official());
drop policy if exists media_remove on storage.objects;
create policy media_remove on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_official());
