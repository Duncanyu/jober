import type {
  Profile,
  UserDocument,
  UserExperience,
  UserProject,
  UserSkill,
} from "@/lib/database.types";

const now = "2026-06-30T00:00:00.000Z";
const placeholderUserId = "00000000-0000-0000-0000-000000000000";

export const profilePlaceholder = {
  id: placeholderUserId,
  full_name: "Profile owner",
  headline: "Role target and positioning",
  location: "Location pending",
  website_url: null,
  linkedin_url: null,
  github_url: null,
  target_roles: ["Product Engineer", "Full-stack Developer"],
  preferred_locations: ["Remote", "Toronto"],
  remote_preference: "flexible",
  work_authorization: "Pending",
  created_at: now,
  updated_at: now,
} satisfies Profile;

export const skillPlaceholders = [
  {
    id: "00000000-0000-0000-0000-000000000101",
    user_id: placeholderUserId,
    name: "TypeScript",
    category: "Engineering",
    proficiency: "advanced",
    years_experience: null,
    is_featured: true,
    evidence: "Used across web application work.",
    created_at: now,
    updated_at: now,
  },
  {
    id: "00000000-0000-0000-0000-000000000102",
    user_id: placeholderUserId,
    name: "Product systems",
    category: "Execution",
    proficiency: "intermediate",
    years_experience: null,
    is_featured: false,
    evidence: "Profile evidence will be attached during CRUD work.",
    created_at: now,
    updated_at: now,
  },
] satisfies UserSkill[];

export const experiencePlaceholders = [
  {
    id: "00000000-0000-0000-0000-000000000201",
    user_id: placeholderUserId,
    company: "Company name",
    title: "Recent role",
    location: "Location",
    start_date: null,
    end_date: null,
    is_current: true,
    description: "Experience summary placeholder.",
    highlights: ["Impact bullets will live here."],
    skills: ["TypeScript"],
    created_at: now,
    updated_at: now,
  },
] satisfies UserExperience[];

export const projectPlaceholders = [
  {
    id: "00000000-0000-0000-0000-000000000301",
    user_id: placeholderUserId,
    name: "Selected project",
    description: "Project summary placeholder.",
    url: null,
    source_url: null,
    start_date: null,
    end_date: null,
    highlights: ["Outcome and evidence will be attached here."],
    skills: ["Product systems"],
    is_featured: true,
    created_at: now,
    updated_at: now,
  },
] satisfies UserProject[];

export const documentPlaceholders = [
  {
    id: "00000000-0000-0000-0000-000000000401",
    user_id: placeholderUserId,
    kind: "resume",
    title: "Primary resume",
    storage_bucket: null,
    storage_path: null,
    mime_type: null,
    size_bytes: null,
    checksum: null,
    is_primary: true,
    created_at: now,
    updated_at: now,
  },
] satisfies UserDocument[];
