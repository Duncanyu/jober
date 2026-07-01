# Database Design

Relationships should prioritize auditability over convenience. The database is
the source of truth.

## MVP 1 Profile Foundation

Migration:
`supabase/migrations/20260630173000_mvp1_profile_foundation.sql`

MVP 1 stores authenticated user-owned profile data only. It does not add job
scraping, AI extraction, browser automation, or a backend outside Supabase.

### Tables

#### profiles

One row per authenticated Supabase user.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. References `auth.users(id)` with cascade delete. |
| full_name | text | User display name. |
| headline | text | Short positioning statement. |
| location | text | Current location. |
| website_url | text | Personal website. |
| linkedin_url | text | LinkedIn profile URL. |
| github_url | text | GitHub profile URL. |
| target_roles | text[] | Desired role titles. Defaults to empty array. |
| preferred_locations | text[] | Desired job locations. Defaults to empty array. |
| remote_preference | text | `remote`, `hybrid`, `onsite`, or `flexible`. |
| work_authorization | text | User-provided work authorization note. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

#### user_skills

Normalized skill records owned by a user.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| name | text | Required skill name. |
| category | text | Optional grouping such as engineering or product. |
| proficiency | text | Optional: `beginner`, `intermediate`, `advanced`, `expert`. |
| years_experience | numeric(4, 1) | Optional non-negative value. |
| is_featured | boolean | Defaults to false. |
| evidence | text | Optional evidence or context. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Indexes:

- Unique index on `(user_id, lower(name))`.

#### user_experiences

Employment, contract, volunteer, or comparable experience records.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| company | text | Required organization name. |
| title | text | Required role title. |
| location | text | Optional location. |
| start_date | date | Optional start date. |
| end_date | date | Optional end date. Must not precede `start_date`. |
| is_current | boolean | Defaults to false. |
| description | text | Optional summary. |
| highlights | text[] | Achievement bullets. Defaults to empty array. |
| skills | text[] | Related skill names. Defaults to empty array. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Indexes:

- `(user_id, start_date desc nulls last)`.

#### user_projects

Portfolio or proof-of-work records.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| name | text | Required project name. |
| description | text | Optional summary. |
| url | text | Optional public project URL. |
| source_url | text | Optional source repository URL. |
| start_date | date | Optional start date. |
| end_date | date | Optional end date. Must not precede `start_date`. |
| highlights | text[] | Outcome bullets. Defaults to empty array. |
| skills | text[] | Related skill names. Defaults to empty array. |
| is_featured | boolean | Defaults to false. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Indexes:

- `(user_id, is_featured desc, created_at desc)`.

#### documents

Metadata for user-uploaded profile documents. File storage remains in Supabase
Storage and is not implemented by this migration.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| kind | text | `resume`, `cover_letter`, `portfolio`, `transcript`, or `other`. |
| title | text | Required document label. |
| storage_bucket | text | Optional Supabase Storage bucket. |
| storage_path | text | Optional Supabase Storage path. |
| mime_type | text | Optional MIME type. |
| size_bytes | bigint | Optional non-negative size. |
| checksum | text | Optional content checksum. |
| is_primary | boolean | Defaults to false. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Indexes:

- Unique partial index on `(user_id, storage_bucket, storage_path)` when both
  storage fields are present.
- `(user_id, kind, created_at desc)`.

### Row Level Security

RLS is enabled on every MVP 1 table.

Each table has owner-scoped policies for `select`, `insert`, `update`, and
`delete`:

- `profiles` uses `auth.uid() = id`.
- `user_skills` uses `auth.uid() = user_id`.
- `user_experiences` uses `auth.uid() = user_id`.
- `user_projects` uses `auth.uid() = user_id`.
- `documents` uses `auth.uid() = user_id`.

This means authenticated users can only read or mutate their own records.
Unauthenticated requests do not satisfy these predicates.

## MVP 2 Manual Job Records

Migration:
`supabase/migrations/20260630180500_mvp2_manual_job_records.sql`

MVP 2 adds manually entered job postings and application tracking records. It
does not add AI extraction, browser automation, job scraping, or automatic
submission.

### Tables

#### companies

User-owned company records. Companies are not global in MVP 2.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| name | text | Required company name. |
| website_url | text | Optional company website. |
| notes | text | Optional user notes. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Constraints and indexes:

- Unique constraint on `(id, user_id)` for owned foreign keys.
- Unique index on `(user_id, lower(name))`.

#### jobs

Structured posting records created from manual input.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| company_id | uuid | Required owned company reference. |
| title | text | Required job title. |
| job_url | text | Optional posting URL. |
| location | text | Optional location. |
| employment_type | text | `full_time`, `part_time`, `contract`, `internship`, `temporary`, `volunteer`, or `unspecified`. |
| source_platform | text | Manual source such as company site or job board name. |
| posting_text | text | Pasted posting or job description. |
| status | text | `draft`, `saved`, `interested`, `applied`, or `archived`. |
| captured_at | timestamptz | Time the posting was captured. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Constraints and indexes:

- Owned company foreign key on `(company_id, user_id)` to `companies`.
- Unique constraints on `(id, user_id)` and `(id, user_id, company_id)` for
  downstream owned references.
- Indexes on `(user_id, status, created_at desc)` and
  `(user_id, company_id, created_at desc)`.

#### applications

Tracking records prepared from manual job intake. MVP 2 does not submit
applications.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | Primary key. Defaults to `gen_random_uuid()`. |
| user_id | uuid | References `auth.users(id)` with cascade delete. |
| job_id | uuid | Required owned job reference. |
| company_id | uuid | Required owned company reference through the job. |
| status | text | `draft`, `ready`, `submitted`, `interviewing`, `offer`, `rejected`, `withdrawn`, or `archived`. |
| next_step | text | Optional user-entered next action. |
| notes | text | Optional tracking notes. |
| started_at | timestamptz | Optional start time. |
| submitted_at | timestamptz | Optional submission time. Must not precede `started_at`. |
| created_at | timestamptz | Defaults to `now()`. |
| updated_at | timestamptz | Maintained by trigger. |

Constraints and indexes:

- Owned job foreign key on `(job_id, user_id, company_id)` to `jobs`.
- Unique constraint on `(user_id, job_id)` to keep one application tracker per
  job.
- Indexes on `(user_id, status, created_at desc)` and
  `(user_id, company_id, created_at desc)`.

### Row Level Security

RLS is enabled on every MVP 2 table.

Each table has owner-scoped policies for `select`, `insert`, `update`, and
`delete`:

- `companies` uses `auth.uid() = user_id`.
- `jobs` uses `auth.uid() = user_id`.
- `applications` uses `auth.uid() = user_id`.

The foreign keys also preserve ownership boundaries between companies, jobs,
and applications by requiring matching `user_id` values.

## Future Tables

Later roadmap milestones may add:

- cover_letters
- saved_answers
- automation_runs
- browser_steps
