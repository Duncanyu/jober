import Link from "next/link";

const readinessItems = [
  { label: "Profile", value: "Pending", tone: "waiting" },
  { label: "Supabase", value: "Placeholder", tone: "ready" },
  { label: "Automation", value: "Not enabled", tone: "waiting" },
];

const foundations = [
  {
    title: "Application Workspace",
    text: "A dashboard shell for tracking job opportunities, application materials, and human review states.",
  },
  {
    title: "Database Boundary",
    text: "Supabase client placeholders are isolated so schema-backed features can arrive without reshaping the app.",
  },
  {
    title: "Implementation Guardrails",
    text: "AI workflows, browser automation, and scraping are deliberately outside this initial scaffold.",
  },
];

export default function Home() {
  return (
    <main className="landing">
      <header className="topbar">
        <p className="brand-mark">Job Agent</p>
        <Link className="button secondary" href="/dashboard">
          Dashboard
        </Link>
      </header>

      <section className="hero-panel" aria-labelledby="landing-title">
        <div>
          <p className="eyebrow">Initial workspace</p>
          <h1 id="landing-title">Human-reviewed job application operations</h1>
          <p className="lead">
            Job Agent is structured around a traceable workflow: collect a job,
            prepare the application package, review the result, and track every
            submission decision.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/dashboard">
              Open dashboard
            </Link>
            <Link className="button secondary" href="/docs/00-product-brief.md">
              Product brief
            </Link>
          </div>
        </div>

        <div className="status-board" aria-label="Setup status">
          {readinessItems.map((item) => (
            <div className="status-row" key={item.label}>
              <span className="status-label">{item.label}</span>
              <span className={`status-value ${item.tone}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-grid" aria-label="Project foundation">
        {foundations.map((item) => (
          <article className="card" key={item.title}>
            <p className="section-kicker">Foundation</p>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
