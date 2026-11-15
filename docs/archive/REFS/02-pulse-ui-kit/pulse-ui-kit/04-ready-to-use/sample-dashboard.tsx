import { PageHeader } from "@/components/admin/page-header"
import { StatCard } from "@/components/admin/stat-card"
import { StatusBadge } from "@/components/admin/status-badge"

/**
 * Example home composition matching Pulse admin dashboard rhythm:
 * page header → stat row → two-column content. Swap data for your APIs.
 */

export function SampleDashboard() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Good morning"
        subtitle="Here’s what’s happening across the academy today."
        breadcrumbs={[{ label: "Admin" }, { label: "Dashboard" }]}
      />

      <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Active students"
            value="248"
            delta={4.2}
            deltaLabel="vs last month"
            tone="primary"
            series={[40, 42, 45, 44, 48, 50, 52]}
          />
          <StatCard
            label="Open pipeline"
            value="36"
            delta={-8}
            deltaLabel="vs last week"
            tone="info"
            series={[20, 22, 19, 24, 26, 23, 21]}
          />
          <StatCard
            label="Classes this week"
            value="14"
            tone="success"
            series={[8, 9, 10, 11, 12, 13, 14]}
          />
          <StatCard
            label="Outstanding"
            value="£4,820"
            delta={-12}
            deltaLabel="cleared"
            tone="warning"
            series={[60, 58, 55, 52, 50, 48, 45]}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <section className="space-y-3 lg:col-span-3">
            <h2 className="text-sm font-medium text-foreground">Needs attention</h2>
            <ul className="divide-y rounded-lg border bg-card">
              {[
                { title: "KYC overdue — Amy Hart", tone: "warning" as const, label: "Pending" },
                { title: "Invoice unpaid — CLS-2026-019", tone: "danger" as const, label: "Overdue" },
                { title: "Proposal awaiting signature", tone: "info" as const, label: "Open" },
              ].map((row) => (
                <li key={row.title} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="text-sm text-foreground">{row.title}</span>
                  <StatusBadge tone={row.tone}>{row.label}</StatusBadge>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 lg:col-span-2">
            <h2 className="text-sm font-medium text-foreground">Quick actions</h2>
            <div className="grid gap-2 rounded-lg border bg-card p-3">
              {["Add student", "Create class", "Record payment", "Open reports"].map((label) => (
                <button
                  key={label}
                  type="button"
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
