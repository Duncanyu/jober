import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardShell } from "../../_components/dashboard-shell";
import {
  findApplicationForJob,
  findJobPlaceholder,
} from "@/lib/jobs/mvp2-placeholders";

type JobDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const metadata: Metadata = {
  title: "Job Detail | Job Agent",
};

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params;
  const job = findJobPlaceholder(id);

  if (!job) {
    notFound();
  }

  const application = findApplicationForJob(job.id);

  return (
    <DashboardShell active="Jobs">
      <section className="workspace">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">{job.company.name}</p>
            <h1>{job.title}</h1>
            <p>{job.location ?? "Location pending"}</p>
          </div>
          <div className="dashboard-actions">
            <Link className="button secondary" href="/dashboard/jobs">
              Back to jobs
            </Link>
            <Link className="button primary" href="/dashboard/jobs/new">
              Add job
            </Link>
          </div>
        </header>

        <section className="split-grid">
          <article className="profile-card">
            <div className="panel-heading">
              <h2>Job record</h2>
              <span className="pill neutral">{job.status}</span>
            </div>
            <dl className="detail-list">
              <div className="detail-row">
                <dt>Company</dt>
                <dd>{job.company.name}</dd>
              </div>
              <div className="detail-row">
                <dt>Employment</dt>
                <dd>{job.employment_type}</dd>
              </div>
              <div className="detail-row">
                <dt>Source</dt>
                <dd>{job.source_platform ?? "Manual"}</dd>
              </div>
              <div className="detail-row">
                <dt>URL</dt>
                <dd>
                  {job.job_url ? (
                    <a className="table-link" href={job.job_url}>
                      {job.job_url}
                    </a>
                  ) : (
                    "Not captured"
                  )}
                </dd>
              </div>
            </dl>
          </article>

          <article className="profile-card">
            <div className="panel-heading">
              <h2>Application</h2>
              <span className="pill warning">
                {application?.status ?? "draft"}
              </span>
            </div>
            <dl className="detail-list">
              <div className="detail-row">
                <dt>Next step</dt>
                <dd>{application?.next_step ?? "Prepare application tracker"}</dd>
              </div>
              <div className="detail-row">
                <dt>Notes</dt>
                <dd>{application?.notes ?? "No notes yet"}</dd>
              </div>
            </dl>
          </article>
        </section>

        <article className="profile-card">
          <div className="panel-heading">
            <h2>Posting text</h2>
          </div>
          <p className="long-text">{job.posting_text ?? "No posting text saved."}</p>
        </article>
      </section>
    </DashboardShell>
  );
}
