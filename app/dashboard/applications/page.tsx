import type { Metadata } from "next";
import Link from "next/link";
import { DashboardShell } from "../_components/dashboard-shell";
import { applicationPlaceholders } from "@/lib/jobs/mvp2-placeholders";

export const metadata: Metadata = {
  title: "Applications | Job Agent",
};

export default function ApplicationsPage() {
  return (
    <DashboardShell active="Applications">
      <section className="workspace">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Applications</p>
            <h1>Tracking records</h1>
            <p>
              Application records are prepared from manual job intake and stay
              separate from submission workflows.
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
            <h2>Application queue</h2>
            <span className="pill neutral">
              {applicationPlaceholders.length} records
            </span>
          </div>
          <table className="job-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Next step</th>
              </tr>
            </thead>
            <tbody>
              {applicationPlaceholders.map((application) => (
                <tr key={application.id}>
                  <td>{application.job.company.name}</td>
                  <td>
                    <Link
                      className="table-link"
                      href={`/dashboard/jobs/${application.job_id}`}
                    >
                      {application.job.title}
                    </Link>
                  </td>
                  <td>
                    <span className="pill warning">{application.status}</span>
                  </td>
                  <td>{application.next_step}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>
    </DashboardShell>
  );
}
