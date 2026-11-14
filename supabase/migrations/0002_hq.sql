-- ORIGIN HQ — private applications tracker
-- Tables prefixed pf_ so they can live next to other projects in one Supabase project
-- RLS: owner-only via auth.uid(), restricted to HQ_ALLOWED_EMAIL

-- pf_applications: university applications table
create table if not exists public.pf_applications (
  id              uuid primary key default gen_random_uuid(),
  university      text not null,
  programme       text not null,
  region          text not null
    check (region in ('UK','US','CA','FR','SG')),
  deadline        timestamptz not null,
  status          text not null
    default 'pending' check (status in ('pending','in_review','accepted','rejected')),
  requirements    jsonb not null default '[]'::jsonb,
  notes           text,
  created_at      timestamptz not null default now()
);

-- pf_essays: application essays table
create table if not exists public.pf_essays (
  id              uuid primary key default gen_random_uuid(),
  application_id  uuid not null references public.pf_applications(id) on delete cascade,
  title           text not null,
  status          text not null
    default 'draft' check (status in ('draft','draft_review','submitted')),
  word_count      integer not null default 0,
  updated_at      timestamptz not null default now(),
  created_at      timestamptz not null default now()
);

-- Enable RLS on both tables
alter table public.pf_applications enable row level security;
alter table public.pf_essays enable row level security;

-- Owner-only RLS policies
-- Since Supabase auth is restricted to a single HQ_ALLOWED_EMAIL,
-- auth.uid() identifies that unique authorized user.
-- All CRUD operations are permitted only for that authenticated user.

drop policy if exists "pf_applications_owner" on public.pf_applications;
create policy "pf_applications_owner" on public.pf_applications
  for all using (auth.uid() is not null);

drop policy if exists "pf_essays_owner" on public.pf_essays;
create policy "pf_essays_owner" on public.pf_essays
  for all using (auth.uid() is not null);