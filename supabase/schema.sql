-- Touchpoint Cleaning Hub — admin content setup
-- Run this once in the Supabase SQL editor (Dashboard → SQL Editor → New query).

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  tag text not null default '',
  location text not null default '',
  note text not null default '',
  before_url text not null,
  after_url text not null,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists projects_published_order_idx
  on public.projects (published, sort_order, created_at);

alter table public.projects enable row level security;

-- Visitors can read only the projects the client has published.
drop policy if exists "Published projects are public" on public.projects;
create policy "Published projects are public"
  on public.projects for select
  to anon, authenticated
  using (published = true);

-- Public bucket that holds the before/after photos.
insert into storage.buckets (id, name, public)
values ('project-media', 'project-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Project photos are public" on storage.objects;
create policy "Project photos are public"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'project-media');

-- Seed the current showcase once the table is empty, so the gallery keeps
-- working until the client adds their own projects.
insert into public.projects (title, tag, location, note, before_url, after_url, published, sort_order)
select seed.title, seed.tag, seed.location, seed.note, seed.before_url, seed.after_url, true, seed.sort_order
from (values
  (
    'Living room reset',
    'Deep clean',
    'Lagos',
    'Post-renovation clutter cleared, floors cleaned and every surface wiped down.',
    '/images/results/living-room-before.webp',
    '/images/results/living-room-after.webp',
    1
  ),
  (
    'Toilet restoration',
    'Bathroom',
    'Lagos',
    'Heavy staining lifted from the bowl, seat and surrounding tiles.',
    '/images/results/toilet-before.webp',
    '/images/results/toilet-after.webp',
    2
  ),
  (
    'Shower deep clean',
    'Bathroom',
    'Lagos',
    'Grime and build-up removed from the tray, tiles and glass.',
    '/images/results/shower-before.webp',
    '/images/results/shower-after.webp',
    3
  ),
  (
    'Post-construction clean',
    'Post-build',
    'Lagos',
    'Paint splatter and builder''s dust removed from the door, cabinet and floor.',
    '/images/results/post-construction-before.webp',
    '/images/results/post-construction-after.webp',
    4
  ),
  (
    'Site clean-up',
    'Post-build',
    'Lagos',
    'Debris cleared and every surface scrubbed after renovation work.',
    '/images/results/site-bathroom-before.webp',
    '/images/results/site-bathroom-after.webp',
    5
  ),
  (
    'Kitchen post-construction clean',
    'Post-build',
    'Lagos',
    'Builder''s dust and debris cleared throughout — protective cabinet film removed, island and floors left spotless.',
    '/images/results/kitchen-before.webp',
    '/images/results/kitchen-after.webp',
    6
  ),
  (
    'Paving pressure wash',
    'Exterior',
    'Lagos',
    'Dirt, algae and loose debris pressure-washed from the interlocking paving.',
    '/images/results/paving-before.webp',
    '/images/results/paving-after.webp',
    7
  )
) as seed (title, tag, location, note, before_url, after_url, sort_order)
where not exists (select 1 from public.projects);
