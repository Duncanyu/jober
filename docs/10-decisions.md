# Architecture Decision Record

## ADR-0001

Database is the system of record.

Status: Accepted

Future decisions should be appended rather than rewritten.

## ADR-0002

Next.js App Router is the initial web application scaffold.

Status: Accepted

Context: The roadmap starts with a web dashboard, authentication, profile data,
and later database-backed job and application workflows.

Decision: Use a TypeScript Next.js App Router app with a dashboard-oriented UI
shell and isolated Supabase client placeholders. Keep AI features, browser
automation, and scraping outside this scaffold.

Consequences: The app can evolve toward authenticated Supabase-backed workflows
without introducing worker, automation, or LLM concerns before those milestones.

## ADR-0003

MVP 1 profile data is normalized by authenticated user ownership.

Status: Accepted

Context: The profile foundation must support reusable user history before job
import, AI preparation, or browser automation features exist.

Decision: Store profile, skill, experience, project, and document metadata in
Supabase tables keyed to `auth.users(id)`. Use owner-scoped Row Level Security
policies on every MVP 1 table and keep file records as document metadata until
Supabase Storage integration is implemented.

Consequences: Profile data is ready for authenticated CRUD screens and future
application workflows while keeping access control in Supabase and avoiding a
new backend surface.

## ADR-0004

MVP 2 job intake is manual and user-owned.

Status: Accepted

Context: The roadmap calls for job import before AI extraction, scoring, or
browser automation.

Decision: Store companies, jobs, and applications as authenticated user-owned
Supabase records. Companies are not global in MVP 2. Jobs keep raw posting text
and structured manual fields, and applications are optional tracking records
prepared from a job without submitting anything.

Consequences: The app can support manual job capture and application tracking
while preserving owner-scoped access control and leaving extraction, scraping,
and automation for later milestones.
