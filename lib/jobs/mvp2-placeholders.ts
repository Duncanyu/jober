import type {
  Application,
  ApplicationStatus,
  Company,
  Job,
  JobEmploymentType,
  JobStatus,
} from "@/lib/database.types";

export type JobWithCompany = Job & {
  company: Company;
};

export type ApplicationWithJob = Application & {
  job: JobWithCompany;
};

export type ManualJobFormInput = {
  companyName: string;
  title: string;
  jobUrl: string;
  location: string;
  employmentType: JobEmploymentType;
  postingText: string;
  sourcePlatform: string;
  status: JobStatus;
  prepareApplication: boolean;
};

export type PreparedManualJobRecord = {
  company: Company;
  job: JobWithCompany;
  application: Application | null;
};

export const employmentTypeOptions: Array<{
  label: string;
  value: JobEmploymentType;
}> = [
  { label: "Full-time", value: "full_time" },
  { label: "Part-time", value: "part_time" },
  { label: "Contract", value: "contract" },
  { label: "Internship", value: "internship" },
  { label: "Temporary", value: "temporary" },
  { label: "Volunteer", value: "volunteer" },
  { label: "Unspecified", value: "unspecified" },
];

export const jobStatusOptions: Array<{ label: string; value: JobStatus }> = [
  { label: "Draft", value: "draft" },
  { label: "Saved", value: "saved" },
  { label: "Interested", value: "interested" },
  { label: "Applied", value: "applied" },
  { label: "Archived", value: "archived" },
];

const now = "2026-06-30T00:00:00.000Z";
const placeholderUserId = "00000000-0000-0000-0000-000000000000";

const companyA = {
  id: "00000000-0000-0000-0000-000000000501",
  user_id: placeholderUserId,
  name: "Example Co.",
  website_url: "https://example.com",
  notes: "Placeholder company record.",
  created_at: now,
  updated_at: now,
} satisfies Company;

const companyB = {
  id: "00000000-0000-0000-0000-000000000502",
  user_id: placeholderUserId,
  name: "Placeholder Labs",
  website_url: null,
  notes: "Manual intake example.",
  created_at: now,
  updated_at: now,
} satisfies Company;

export const companyPlaceholders = [companyA, companyB] satisfies Company[];

export const jobPlaceholders = [
  {
    id: "00000000-0000-0000-0000-000000000601",
    user_id: placeholderUserId,
    company_id: companyA.id,
    title: "Product Engineer",
    job_url: "https://example.com/jobs/product-engineer",
    location: "Remote",
    employment_type: "full_time",
    source_platform: "Company careers page",
    posting_text:
      "Build product systems, collaborate across functions, and ship typed web interfaces.",
    status: "interested",
    captured_at: now,
    created_at: now,
    updated_at: now,
    company: companyA,
  },
  {
    id: "00000000-0000-0000-0000-000000000602",
    user_id: placeholderUserId,
    company_id: companyB.id,
    title: "Full-stack Developer",
    job_url: null,
    location: "Toronto",
    employment_type: "contract",
    source_platform: "Manual paste",
    posting_text:
      "Own application workflows and maintain database-backed dashboard features.",
    status: "draft",
    captured_at: now,
    created_at: now,
    updated_at: now,
    company: companyB,
  },
] satisfies JobWithCompany[];

export const applicationPlaceholders = [
  {
    id: "00000000-0000-0000-0000-000000000701",
    user_id: placeholderUserId,
    job_id: jobPlaceholders[0].id,
    company_id: jobPlaceholders[0].company_id,
    status: "draft",
    next_step: "Review posting and profile fit.",
    notes: "Created from manual job intake placeholder.",
    started_at: now,
    submitted_at: null,
    created_at: now,
    updated_at: now,
    job: jobPlaceholders[0],
  },
] satisfies ApplicationWithJob[];

export function findJobPlaceholder(id: string): JobWithCompany | undefined {
  return jobPlaceholders.find((job) => job.id === id);
}

export function findApplicationForJob(
  jobId: string,
): ApplicationWithJob | undefined {
  return applicationPlaceholders.find(
    (application) => application.job_id === jobId,
  );
}

export function getApplicationStatusForJob(jobId: string): ApplicationStatus {
  return findApplicationForJob(jobId)?.status ?? "draft";
}

export function prepareManualJobRecord(
  input: ManualJobFormInput,
): PreparedManualJobRecord {
  const createdAt = new Date().toISOString();
  const companyId = createRecordId();
  const jobId = createRecordId();
  const company = {
    id: companyId,
    user_id: placeholderUserId,
    name: input.companyName.trim(),
    website_url: null,
    notes: null,
    created_at: createdAt,
    updated_at: createdAt,
  } satisfies Company;

  const job = {
    id: jobId,
    user_id: placeholderUserId,
    company_id: companyId,
    title: input.title.trim(),
    job_url: toNullableText(input.jobUrl),
    location: toNullableText(input.location),
    employment_type: input.employmentType,
    source_platform: toNullableText(input.sourcePlatform),
    posting_text: toNullableText(input.postingText),
    status: input.status,
    captured_at: createdAt,
    created_at: createdAt,
    updated_at: createdAt,
    company,
  } satisfies JobWithCompany;

  const application = input.prepareApplication
    ? ({
        id: createRecordId(),
        user_id: placeholderUserId,
        job_id: jobId,
        company_id: companyId,
        status: "draft",
        next_step: "Review job details.",
        notes: "Prepared from manual job intake.",
        started_at: createdAt,
        submitted_at: null,
        created_at: createdAt,
        updated_at: createdAt,
      } satisfies Application)
    : null;

  return { company, job, application };
}

function toNullableText(value: string): string | null {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
}

function createRecordId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
