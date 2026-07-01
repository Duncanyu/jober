import type { Metadata } from "next";
import Link from "next/link";
import { DashboardShell } from "../_components/dashboard-shell";
import {
  getApplicationStatusForJob,
  jobPlaceholders,
} from "@/lib/jobs/mvp2-placeholders";

export const metadata: Metadata = {
  title: "Jobs | Job Agent",
};

export default function JobsPage() {
  return (
    <DashboardShell active="Jobs">
      <section className="workspace">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Jobs</p>
            <h1>Manual job intake</h1>
            <p>
              Structured job records begin with user-entered company, posting,
              source, and tracking fields.
            </p>
          </div>
          <div className="dashboard-actions">
            <Link className="button primary" href="/dashboard/jobs/new">
              Add job
            </Link>
          </div>
        </header>

        <article className="table-panel">
          <div className="panel-heading">
            <h2>Saved jobs</h2>
            <span className="pill neutral">{jobPlaceholders.length} records</span>
          </div>
          <table className="job-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Location</th>
                <th>Status</th>
                <th>Application</th>
              </tr>
            </thead>
            <tbody>
              {jobPlaceholders.map((job) => (
                <tr key={job.id}>
                  <td>{job.company.name}</td>
                  <td>
                    <Link className="table-link" href={`/dashboard/jobs/${job.id}`}>
                      {job.title}
                    </Link>
                  </td>
                  <td>{job.location}</td>
                  <td>
                    <span className="pill neutral">{job.status}</span>
                  </td>
                  <td>
                    <span className="pill warning">
                      {getApplicationStatusForJob(job.id)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>
    </DashboardShell>
  );
}
