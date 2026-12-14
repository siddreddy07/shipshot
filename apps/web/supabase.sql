-- Run this once in Supabase: SQL Editor, paste, Run.

-- What people say about shipshot. Nothing shows on the site until you tick
-- "approved" for that row in the Table Editor.
create table testimonials (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 60),
  about text not null check (char_length(about) between 2 and 80),
  message text not null check (char_length(message) between 10 and 400),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Questions and problems. Only you can read these.
create table messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 60),
  email text not null check (char_length(email) between 5 and 120),
  message text not null check (char_length(message) between 10 and 1000),
  created_at timestamptz not null default now()
);

alter table testimonials enable row level security;
alter table messages enable row level security;

-- visitors may add, but never approve their own
create policy "anyone can add" on testimonials for insert to anon with check (approved = false);
create policy "anyone can read approved" on testimonials for select to anon using (approved);
create policy "anyone can write" on messages for insert to anon with check (true);

grant insert, select on testimonials to anon;
grant insert on messages to anon;
