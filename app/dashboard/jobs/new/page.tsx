import type { Metadata } from "next";
import { DashboardShell } from "../../_components/dashboard-shell";
import { ManualJobForm } from "../_components/manual-job-form";

export const metadata: Metadata = {
  title: "New Job | Job Agent",
};

export default function NewJobPage() {
  return (
    <DashboardShell active="Jobs">
      <section className="workspace">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">New job</p>
            <h1>Add a manual posting</h1>
            <p>
              Capture the posting as a structured job record and prepare an
              application tracker alongside it.
            </p>
          </div>
        </header>

        <ManualJobForm />
      </section>
    </DashboardShell>
  );
}
