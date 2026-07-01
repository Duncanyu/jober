import Link from "next/link";
import type { ReactNode } from "react";

type DashboardNavItem = {
  label: string;
  href: string;
};

type DashboardShellProps = {
  active: string;
  children: ReactNode;
};

const navItems: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard" },
  { label: "Profile", href: "/dashboard/profile" },
  { label: "Jobs", href: "/dashboard/jobs" },
  { label: "Applications", href: "/dashboard/applications" },
  { label: "Automation", href: "/dashboard#automation" },
];

export function DashboardShell({ active, children }: DashboardShellProps) {
  return (
    <main className="dashboard-shell">
      <aside className="sidebar" aria-label="Dashboard navigation">
        <Link className="brand-mark" href="/">
          Job Agent
        </Link>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              aria-current={item.label === active ? "page" : undefined}
              className={`sidebar-link ${item.label === active ? "active" : ""}`}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="sidebar-note">
          MVP2 captures manual job records in Supabase-owned structures. AI,
          automation, and scraping are not enabled in this scaffold.
        </p>
      </aside>

      {children}
    </main>
  );
}
