"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { FunnelChart, OriginChart } from "@/components/rise/charts"
import { Banner, Panel, StatusPill, Workspace, demoToast } from "@/components/rise/bits"
import { AS_OF, CAMPAIGNS, ENGAGEMENT_STATES, FUNNEL, fmt } from "@/lib/demo/data"

export function DashboardsScreen({ campaign }: { campaign: string }) {
  const router = useRouter()
  const rows = campaign === "all" ? CAMPAIGNS : CAMPAIGNS.filter((item) => item.id === campaign)
  const shown = rows.length ? rows : CAMPAIGNS
  const total = ENGAGEMENT_STATES.reduce((sum, state) => sum + state.n, 0)

  return (
    <div>
      <PageHeader
        title="Dashboards"
        subtitle={`Engagement and completion across campaigns · as of ${AS_OF}`}
        secondaryActions={
          <>
            <label className="flex items-center gap-2 text-sm">
              <span className="sr-only">Campaign</span>
              <select
                value={CAMPAIGNS.some((item) => item.id === campaign) ? campaign : "all"}
                onChange={(event) => {
                  const value = event.target.value
                  router.push(value === "all" ? "/analytics" : `/analytics?campaign=${value}`)
                }}
                className="h-9 rounded-md border border-input bg-card px-3 text-sm"
              >
                <option value="all">All campaigns</option>
                {CAMPAIGNS.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            <Button variant="outline" onClick={() => demoToast("Export queued with the population, denominators and as-of time")}>
              Export
            </Button>
          </>
        }
      />
      <Workspace>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {ENGAGEMENT_STATES.map((state) => (
            <div key={state.state} className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">{state.state}</p>
              <p className="mt-1 font-mono text-2xl font-semibold">{((state.n / total) * 100).toFixed(1)}%</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${(state.n / total) * 100}%` }} />
              </div>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{fmt(state.n)} of {fmt(total)}</p>
            </div>
          ))}
        </div>
        <Banner tone="warning">
          <strong>312 WhatsApp invites have no read receipt.</strong> They are counted as read status unknown, never as opened.
        </Banner>
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel title="Cumulative funnel" subtitle="Sent, delivered, read, clicked, started, completed">
            <FunnelChart data={FUNNEL} />
          </Panel>
          <Panel title="Completions by channel" subtitle="Where the answer was given">
            <OriginChart />
          </Panel>
        </div>
        <Panel title="Per-campaign summary" subtitle="Averages use completed responses only" bodyClassName="overflow-x-auto p-0">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr className="border-b">
                {["Campaign", "Status", "Audience", "Completed", "Completion", "Jisc ready"].map((heading) => (
                  <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/campaigns/${item.id}/report`} className="font-medium text-primary hover:underline">{item.name}</Link>
                    <div className="text-xs text-muted-foreground">{item.cohort}</div>
                  </td>
                  <td className="px-4 py-3"><StatusPill status={item.status} /></td>
                  <td className="px-4 py-3 font-mono">{fmt(item.audience)}</td>
                  <td className="px-4 py-3 font-mono">{item.completed ? fmt(item.completed) : "—"}</td>
                  <td className="px-4 py-3 font-mono">{item.completed ? `${((item.completed / item.audience) * 100).toFixed(1)}%` : "—"}</td>
                  <td className="px-4 py-3 font-mono">{fmt(item.jiscReady)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Workspace>
    </div>
  )
}
