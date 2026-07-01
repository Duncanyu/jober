import type { Metadata } from "next";
import { DashboardShell } from "../_components/dashboard-shell";
import {
  documentPlaceholders,
  experiencePlaceholders,
  profilePlaceholder,
  projectPlaceholders,
  skillPlaceholders,
} from "@/lib/profile/mvp1-placeholders";

export const metadata: Metadata = {
  title: "Profile | Job Agent",
};

const readiness = [
  { label: "Profile table", value: "Ready" },
  { label: "RLS ownership", value: "Enabled" },
  { label: "CRUD screens", value: "Placeholder" },
];

export default function ProfilePage() {
  return (
    <DashboardShell active="Profile">
      <section className="workspace">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Profile foundation</p>
            <h1>{profilePlaceholder.full_name}</h1>
            <p>
              The profile area captures identity, experience, skills, projects,
              and document metadata for authenticated users.
            </p>
          </div>
          <div className="dashboard-actions">
            <button className="button primary" disabled type="button">
              Edit profile
            </button>
            <button className="button secondary" disabled type="button">
              Add section
            </button>
          </div>
        </header>

        <section className="metric-grid" aria-label="Profile readiness">
          {readiness.map((item) => (
            <article className="metric" key={item.label}>
              <span className="metric-label">{item.label}</span>
              <strong className="metric-value compact">{item.value}</strong>
            </article>
          ))}
        </section>

        <section className="profile-grid">
          <article className="profile-card profile-overview">
            <div className="panel-heading">
              <h2>Profile</h2>
              <span className="pill warning">Auth required</span>
            </div>
            <dl className="detail-list">
              <div className="detail-row">
                <dt>Headline</dt>
                <dd>{profilePlaceholder.headline}</dd>
              </div>
              <div className="detail-row">
                <dt>Location</dt>
                <dd>{profilePlaceholder.location}</dd>
              </div>
              <div className="detail-row">
                <dt>Target roles</dt>
                <dd>{profilePlaceholder.target_roles.join(", ")}</dd>
              </div>
              <div className="detail-row">
                <dt>Preference</dt>
                <dd>{profilePlaceholder.remote_preference}</dd>
              </div>
              <div className="detail-row">
                <dt>Work authorization</dt>
                <dd>{profilePlaceholder.work_authorization}</dd>
              </div>
            </dl>
          </article>

          <article className="profile-card">
            <div className="panel-heading">
              <h2>Skills</h2>
              <button className="button secondary compact" disabled type="button">
                Add skill
              </button>
            </div>
            <ul className="item-list">
              {skillPlaceholders.map((skill) => (
                <li className="item-row" key={skill.id}>
                  <div>
                    <strong>{skill.name}</strong>
                    <span>{skill.category}</span>
                  </div>
                  <span className="pill neutral">{skill.proficiency}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="profile-card">
            <div className="panel-heading">
              <h2>Experience</h2>
              <button className="button secondary compact" disabled type="button">
                Add role
              </button>
            </div>
            <ul className="item-list">
              {experiencePlaceholders.map((experience) => (
                <li className="item-block" key={experience.id}>
                  <strong>{experience.title}</strong>
                  <span>{experience.company}</span>
                  <p>{experience.description}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="profile-card">
            <div className="panel-heading">
              <h2>Projects</h2>
              <button className="button secondary compact" disabled type="button">
                Add project
              </button>
            </div>
            <ul className="item-list">
              {projectPlaceholders.map((project) => (
                <li className="item-block" key={project.id}>
                  <strong>{project.name}</strong>
                  <span>{project.skills.join(", ")}</span>
                  <p>{project.description}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="profile-card">
            <div className="panel-heading">
              <h2>Documents</h2>
              <button className="button secondary compact" disabled type="button">
                Add document
              </button>
            </div>
            <ul className="item-list">
              {documentPlaceholders.map((document) => (
                <li className="item-row" key={document.id}>
                  <div>
                    <strong>{document.title}</strong>
                    <span>{document.kind}</span>
                  </div>
                  <span className="pill success">
                    {document.is_primary ? "Primary" : "Saved"}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </section>
      </section>
    </DashboardShell>
  );
}
