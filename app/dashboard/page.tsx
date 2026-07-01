import Link from "next/link";
import { DashboardShell } from "./_components/dashboard-shell";
import {
  applicationPlaceholders,
  jobPlaceholders,
} from "@/lib/jobs/mvp2-placeholders";

const metrics = [
  { label: "Tracked jobs", value: String(jobPlaceholders.length) },
  { label: "Application drafts", value: String(applicationPlaceholders.length) },
  { label: "Submitted", value: "0" },
  { label: "Automations running", value: "0" },
];

const timeline = [
  {
    title: "Profile foundation",
    detail: "Resume, history, and preferences will be modeled before AI work.",
  },
  {
    title: "Job import",
    detail: "Manual job entry comes before extraction, scoring, or scraping.",
  },
  {
    title: "Human approval queue",
    detail: "Submissions stay gated by explicit review and approval.",
  },
];

export default function DashboardPage() {
  return (
    <DashboardShell active="Overview">
      <section className="workspace">
        <header className="dashboard-header" id="overview">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1>Application command center</h1>
            <p>
              A focused workspace for the job pipeline, profile readiness,
              review queue, and system status.
            </p>
          </div>
          <div className="dashboard-actions">
            <Link className="button primary" href="/dashboard/jobs/new">
              Add job
            </Link>
            <Link className="button secondary" href="/dashboard/jobs">
              Jobs
            </Link>
            <Link className="button secondary" href="/docs/09-roadmap.md">
              Roadmap
            </Link>
          </div>
        </header>

        <section className="metric-grid" aria-label="Pipeline metrics">
          {metrics.map((metric) => (
            <article className="metric" key={metric.label}>
              <span className="metric-label">{metric.label}</span>
              <strong className="metric-value">{metric.value}</strong>
            </article>
          ))}
        </section>

        <section className="review-grid">
          <article className="table-panel" id="jobs">
            <div className="panel-heading">
              <h2>Job pipeline</h2>
              <span className="pill neutral">Manual only</span>
            </div>
            <table className="job-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                {jobPlaceholders.map((job) => (
                  <tr key={job.id}>
                    <td>{job.company.name}</td>
                    <td>
                      <Link
                        className="table-link"
                        href={`/dashboard/jobs/${job.id}`}
                      >
                        {job.title}
                      </Link>
                    </td>
                    <td>
                      <span className="pill neutral">{job.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <article className="timeline-panel" id="applications">
            <div className="panel-heading">
              <h2>Build order</h2>
            </div>
            <ul className="timeline-list">
              {timeline.map((item) => (
                <li className="timeline-item" key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>
      </section>
    </DashboardShell>
  );
}
