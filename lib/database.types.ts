export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type RemotePreference = "remote" | "hybrid" | "onsite" | "flexible";
export type SkillProficiency =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "expert";
export type DocumentKind =
  | "resume"
  | "cover_letter"
  | "portfolio"
  | "transcript"
  | "other";
export type JobEmploymentType =
  | "full_time"
  | "part_time"
  | "contract"
  | "internship"
  | "temporary"
  | "volunteer"
  | "unspecified";
export type JobStatus =
  | "draft"
  | "saved"
  | "interested"
  | "applied"
  | "archived";
export type ApplicationStatus =
  | "draft"
  | "ready"
  | "submitted"
  | "interviewing"
  | "offer"
  | "rejected"
  | "withdrawn"
  | "archived";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          headline: string | null;
          location: string | null;
          website_url: string | null;
          linkedin_url: string | null;
          github_url: string | null;
          target_roles: string[];
          preferred_locations: string[];
          remote_preference: RemotePreference;
          work_authorization: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          headline?: string | null;
          location?: string | null;
          website_url?: string | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          target_roles?: string[];
          preferred_locations?: string[];
          remote_preference?: RemotePreference;
          work_authorization?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          headline?: string | null;
          location?: string | null;
          website_url?: string | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          target_roles?: string[];
          preferred_locations?: string[];
          remote_preference?: RemotePreference;
          work_authorization?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      user_skills: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: string | null;
          proficiency: SkillProficiency | null;
          years_experience: number | null;
          is_featured: boolean;
          evidence: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          category?: string | null;
          proficiency?: SkillProficiency | null;
          years_experience?: number | null;
          is_featured?: boolean;
          evidence?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          category?: string | null;
          proficiency?: SkillProficiency | null;
          years_experience?: number | null;
          is_featured?: boolean;
          evidence?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_skills_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      user_experiences: {
        Row: {
          id: string;
          user_id: string;
          company: string;
          title: string;
          location: string | null;
          start_date: string | null;
          end_date: string | null;
          is_current: boolean;
          description: string | null;
          highlights: string[];
          skills: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          company: string;
          title: string;
          location?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          is_current?: boolean;
          description?: string | null;
          highlights?: string[];
          skills?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          company?: string;
          title?: string;
          location?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          is_current?: boolean;
          description?: string | null;
          highlights?: string[];
          skills?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_experiences_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      user_projects: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          url: string | null;
          source_url: string | null;
          start_date: string | null;
          end_date: string | null;
          highlights: string[];
          skills: string[];
          is_featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          url?: string | null;
          source_url?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          highlights?: string[];
          skills?: string[];
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          url?: string | null;
          source_url?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          highlights?: string[];
          skills?: string[];
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_projects_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      documents: {
        Row: {
          id: string;
          user_id: string;
          kind: DocumentKind;
          title: string;
          storage_bucket: string | null;
          storage_path: string | null;
          mime_type: string | null;
          size_bytes: number | null;
          checksum: string | null;
          is_primary: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          kind: DocumentKind;
          title: string;
          storage_bucket?: string | null;
          storage_path?: string | null;
          mime_type?: string | null;
          size_bytes?: number | null;
          checksum?: string | null;
          is_primary?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          kind?: DocumentKind;
          title?: string;
          storage_bucket?: string | null;
          storage_path?: string | null;
          mime_type?: string | null;
          size_bytes?: number | null;
          checksum?: string | null;
          is_primary?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "documents_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      companies: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          website_url: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          website_url?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          website_url?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "companies_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      jobs: {
        Row: {
          id: string;
          user_id: string;
          company_id: string;
          title: string;
          job_url: string | null;
          location: string | null;
          employment_type: JobEmploymentType;
          source_platform: string | null;
          posting_text: string | null;
          status: JobStatus;
          captured_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          company_id: string;
          title: string;
          job_url?: string | null;
          location?: string | null;
          employment_type?: JobEmploymentType;
          source_platform?: string | null;
          posting_text?: string | null;
          status?: JobStatus;
          captured_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          company_id?: string;
          title?: string;
          job_url?: string | null;
          location?: string | null;
          employment_type?: JobEmploymentType;
          source_platform?: string | null;
          posting_text?: string | null;
          status?: JobStatus;
          captured_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "jobs_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "jobs_company_owned_by_user";
            columns: ["company_id", "user_id"];
            referencedRelation: "companies";
            referencedColumns: ["id", "user_id"];
          },
        ];
      };
      applications: {
        Row: {
          id: string;
          user_id: string;
          job_id: string;
          company_id: string;
          status: ApplicationStatus;
          next_step: string | null;
          notes: string | null;
          started_at: string | null;
          submitted_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          job_id: string;
          company_id: string;
          status?: ApplicationStatus;
          next_step?: string | null;
          notes?: string | null;
          started_at?: string | null;
          submitted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          job_id?: string;
          company_id?: string;
          status?: ApplicationStatus;
          next_step?: string | null;
          notes?: string | null;
          started_at?: string | null;
          submitted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "applications_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "applications_job_owned_by_user";
            columns: ["job_id", "user_id", "company_id"];
            referencedRelation: "jobs";
            referencedColumns: ["id", "user_id", "company_id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      set_updated_at: {
        Args: Record<string, never>;
        Returns: unknown;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type UserSkill = Database["public"]["Tables"]["user_skills"]["Row"];
export type UserExperience =
  Database["public"]["Tables"]["user_experiences"]["Row"];
export type UserProject = Database["public"]["Tables"]["user_projects"]["Row"];
export type UserDocument = Database["public"]["Tables"]["documents"]["Row"];
export type Company = Database["public"]["Tables"]["companies"]["Row"];
export type Job = Database["public"]["Tables"]["jobs"]["Row"];
export type Application = Database["public"]["Tables"]["applications"]["Row"];
