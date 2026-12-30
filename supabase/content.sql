-- Editable website text. Anyone can read it; only officials can change it.
create table if not exists site_pages (
  slug text primary key,
  title text not null check (trim(title) <> ''),
  body text not null check (trim(body) <> ''),
  updated_by uuid,
  updated_at timestamptz not null default now()
);
create or replace function stamp_page() returns trigger language plpgsql set search_path = public as $$
begin new.updated_by := auth.uid(); new.updated_at := now(); return new; end $$;
drop trigger if exists stamp on site_pages;
create trigger stamp before insert or update on site_pages for each row execute function stamp_page();
alter table site_pages enable row level security;
drop policy if exists read_pages on site_pages;
create policy read_pages on site_pages for select to anon, authenticated using (true);
drop policy if exists add_pages on site_pages;
create policy add_pages on site_pages for insert to authenticated with check (is_official());
drop policy if exists edit_pages on site_pages;
create policy edit_pages on site_pages for update to authenticated using (is_official()) with check (is_official());
grant usage on schema public to anon, authenticated;
grant select on site_pages to anon, authenticated;
grant insert, update on site_pages to authenticated;

create table if not exists posts (
  id bigint generated always as identity primary key,
  kind text not null default 'News' check (kind in ('News','Story')),
  title text not null check (trim(title) <> ''),
  body text not null check (trim(body) <> ''),
  created_at timestamptz not null default now()
);
alter table posts enable row level security;
drop policy if exists read_posts on posts;
create policy read_posts on posts for select to anon, authenticated using (true);
drop policy if exists add_posts on posts;
create policy add_posts on posts for insert to authenticated with check (is_official());
drop policy if exists edit_posts on posts;
create policy edit_posts on posts for update to authenticated using (is_official()) with check (is_official());
drop policy if exists remove_posts on posts;
create policy remove_posts on posts for delete to authenticated using (is_official());
grant select on posts to anon, authenticated;
grant insert, update, delete on posts to authenticated;
grant select on members to authenticated;
