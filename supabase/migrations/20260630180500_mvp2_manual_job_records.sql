create table public.companies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  website_url text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint companies_id_user_unique unique (id, user_id),
  constraint companies_name_not_empty check (length(btrim(name)) > 0)
);

create unique index companies_user_name_unique
  on public.companies (user_id, lower(name));

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  company_id uuid not null,
  title text not null,
  job_url text,
  location text,
  employment_type text not null default 'unspecified',
  source_platform text,
  posting_text text,
  status text not null default 'draft',
  captured_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint jobs_id_user_unique unique (id, user_id),
  constraint jobs_id_user_company_unique unique (id, user_id, company_id),
  constraint jobs_company_owned_by_user
    foreign key (company_id, user_id)
    references public.companies (id, user_id)
    on delete restrict,
  constraint jobs_title_not_empty check (length(btrim(title)) > 0),
  constraint jobs_employment_type_check
    check (
      employment_type in (
        'full_time',
        'part_time',
        'contract',
        'internship',
        'temporary',
        'volunteer',
        'unspecified'
      )
    ),
  constraint jobs_status_check
    check (status in ('draft', 'saved', 'interested', 'applied', 'archived'))
);

create index jobs_user_status_idx
  on public.jobs (user_id, status, created_at desc);

create index jobs_user_company_idx
  on public.jobs (user_id, company_id, created_at desc);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid not null,
  company_id uuid not null,
  status text not null default 'draft',
  next_step text,
  notes text,
  started_at timestamptz,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint applications_job_owned_by_user
    foreign key (job_id, user_id, company_id)
    references public.jobs (id, user_id, company_id)
    on delete cascade,
  constraint applications_one_per_job unique (user_id, job_id),
  constraint applications_submitted_after_started_check
    check (started_at is null or submitted_at is null or submitted_at >= started_at),
  constraint applications_status_check
    check (
      status in (
        'draft',
        'ready',
        'submitted',
        'interviewing',
        'offer',
        'rejected',
        'withdrawn',
        'archived'
      )
    )
);

create index applications_user_status_idx
  on public.applications (user_id, status, created_at desc);

create index applications_user_company_idx
  on public.applications (user_id, company_id, created_at desc);

create trigger companies_set_updated_at
  before update on public.companies
  for each row execute function public.set_updated_at();

create trigger jobs_set_updated_at
  before update on public.jobs
  for each row execute function public.set_updated_at();

create trigger applications_set_updated_at
  before update on public.applications
  for each row execute function public.set_updated_at();

alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;

create policy "Users can read own companies"
  on public.companies for select
  using (auth.uid() = user_id);

create policy "Users can create own companies"
  on public.companies for insert
  with check (auth.uid() = user_id);

create policy "Users can update own companies"
  on public.companies for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own companies"
  on public.companies for delete
  using (auth.uid() = user_id);

create policy "Users can read own jobs"
  on public.jobs for select
  using (auth.uid() = user_id);

create policy "Users can create own jobs"
  on public.jobs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own jobs"
  on public.jobs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own jobs"
  on public.jobs for delete
  using (auth.uid() = user_id);

create policy "Users can read own applications"
  on public.applications for select
  using (auth.uid() = user_id);

create policy "Users can create own applications"
  on public.applications for insert
  with check (auth.uid() = user_id);

create policy "Users can update own applications"
  on public.applications for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own applications"
  on public.applications for delete
  using (auth.uid() = user_id);
