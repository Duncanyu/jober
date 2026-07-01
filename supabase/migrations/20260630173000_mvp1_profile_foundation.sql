create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  headline text,
  location text,
  website_url text,
  linkedin_url text,
  github_url text,
  target_roles text[] not null default '{}',
  preferred_locations text[] not null default '{}',
  remote_preference text not null default 'flexible',
  work_authorization text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_remote_preference_check
    check (remote_preference in ('remote', 'hybrid', 'onsite', 'flexible'))
);

create table public.user_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text,
  proficiency text,
  years_experience numeric(4, 1),
  is_featured boolean not null default false,
  evidence text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_skills_name_not_empty check (length(btrim(name)) > 0),
  constraint user_skills_proficiency_check
    check (proficiency is null or proficiency in ('beginner', 'intermediate', 'advanced', 'expert')),
  constraint user_skills_years_experience_check
    check (years_experience is null or years_experience >= 0)
);

create unique index user_skills_user_name_unique
  on public.user_skills (user_id, lower(name));

create table public.user_experiences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  company text not null,
  title text not null,
  location text,
  start_date date,
  end_date date,
  is_current boolean not null default false,
  description text,
  highlights text[] not null default '{}',
  skills text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_experiences_company_not_empty check (length(btrim(company)) > 0),
  constraint user_experiences_title_not_empty check (length(btrim(title)) > 0),
  constraint user_experiences_date_order_check
    check (start_date is null or end_date is null or end_date >= start_date)
);

create index user_experiences_user_start_date_idx
  on public.user_experiences (user_id, start_date desc nulls last);

create table public.user_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  url text,
  source_url text,
  start_date date,
  end_date date,
  highlights text[] not null default '{}',
  skills text[] not null default '{}',
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_projects_name_not_empty check (length(btrim(name)) > 0),
  constraint user_projects_date_order_check
    check (start_date is null or end_date is null or end_date >= start_date)
);

create index user_projects_user_featured_idx
  on public.user_projects (user_id, is_featured desc, created_at desc);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  title text not null,
  storage_bucket text,
  storage_path text,
  mime_type text,
  size_bytes bigint,
  checksum text,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint documents_kind_check
    check (kind in ('resume', 'cover_letter', 'portfolio', 'transcript', 'other')),
  constraint documents_title_not_empty check (length(btrim(title)) > 0),
  constraint documents_size_bytes_check check (size_bytes is null or size_bytes >= 0),
  constraint documents_storage_pair_check
    check (
      (storage_bucket is null and storage_path is null)
      or (storage_bucket is not null and storage_path is not null)
    )
);

create unique index documents_user_storage_path_unique
  on public.documents (user_id, storage_bucket, storage_path)
  where storage_bucket is not null and storage_path is not null;

create index documents_user_kind_idx
  on public.documents (user_id, kind, created_at desc);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger user_skills_set_updated_at
  before update on public.user_skills
  for each row execute function public.set_updated_at();

create trigger user_experiences_set_updated_at
  before update on public.user_experiences
  for each row execute function public.set_updated_at();

create trigger user_projects_set_updated_at
  before update on public.user_projects
  for each row execute function public.set_updated_at();

create trigger documents_set_updated_at
  before update on public.documents
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.user_skills enable row level security;
alter table public.user_experiences enable row level security;
alter table public.user_projects enable row level security;
alter table public.documents enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can create own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

create policy "Users can read own skills"
  on public.user_skills for select
  using (auth.uid() = user_id);

create policy "Users can create own skills"
  on public.user_skills for insert
  with check (auth.uid() = user_id);

create policy "Users can update own skills"
  on public.user_skills for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own skills"
  on public.user_skills for delete
  using (auth.uid() = user_id);

create policy "Users can read own experiences"
  on public.user_experiences for select
  using (auth.uid() = user_id);

create policy "Users can create own experiences"
  on public.user_experiences for insert
  with check (auth.uid() = user_id);

create policy "Users can update own experiences"
  on public.user_experiences for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own experiences"
  on public.user_experiences for delete
  using (auth.uid() = user_id);

create policy "Users can read own projects"
  on public.user_projects for select
  using (auth.uid() = user_id);

create policy "Users can create own projects"
  on public.user_projects for insert
  with check (auth.uid() = user_id);

create policy "Users can update own projects"
  on public.user_projects for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own projects"
  on public.user_projects for delete
  using (auth.uid() = user_id);

create policy "Users can read own documents"
  on public.documents for select
  using (auth.uid() = user_id);

create policy "Users can create own documents"
  on public.documents for insert
  with check (auth.uid() = user_id);

create policy "Users can update own documents"
  on public.documents for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own documents"
  on public.documents for delete
  using (auth.uid() = user_id);
