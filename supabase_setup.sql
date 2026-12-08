-- Run this complete script in Supabase Dashboard > SQL Editor.
-- It creates the posts table, access policies, and public image bucket.

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('news','achievement')),
  title jsonb not null,
  body jsonb not null,
  image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.posts enable row level security;

-- Public visitors can only read published posts.
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
on public.posts for select
using (published = true);

-- Authorized administrators can also read drafts and unpublished posts.
drop policy if exists "Admins can read all posts" on public.posts;
create policy "Admins can read all posts"
on public.posts for select to authenticated
using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- Only users listed in admin_users can create, update, or delete posts.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

-- A signed-in user can see only their own admin membership.
drop policy if exists "Admins can read own membership" on public.admin_users;
create policy "Admins can read own membership"
on public.admin_users for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Admins can insert posts" on public.posts;
create policy "Admins can insert posts"
on public.posts for insert to authenticated
with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "Admins can update posts" on public.posts;
create policy "Admins can update posts"
on public.posts for update to authenticated
using (exists (select 1 from public.admin_users where user_id = auth.uid()))
with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "Admins can delete posts" on public.posts;
create policy "Admins can delete posts"
on public.posts for delete to authenticated
using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- Public image bucket for hospital news photos (no patient-identifying images).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hospital-images','hospital-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Public can view hospital images" on storage.objects;
create policy "Public can view hospital images"
on storage.objects for select
using (bucket_id = 'hospital-images');

drop policy if exists "Admins can upload hospital images" on storage.objects;
create policy "Admins can upload hospital images"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'hospital-images'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

drop policy if exists "Admins can delete hospital images" on storage.objects;
create policy "Admins can delete hospital images"
on storage.objects for delete to authenticated
using (
  bucket_id = 'hospital-images'
  and exists (select 1 from public.admin_users where user_id = auth.uid())
);

-- After creating your first user in Authentication > Users, add that user's UUID:
-- insert into public.admin_users (user_id) values ('PASTE-AUTH-USER-UUID-HERE');
