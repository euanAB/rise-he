"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef } from "react"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { FunnelChart, OriginChart } from "@/components/rise/charts"
import { Banner, Panel, StatusPill, Workspace, demoToast } from "@/components/rise/bits"
import { ReportPeople } from "@/components/rise/campaigns/people"
import { AS_OF, CAMPAIGNS, ENGAGEMENT_STATES, FUNNEL, fmt, type Engagement } from "@/lib/demo/data"
import { cn } from "@/lib/utils"

function analyticsHref(campaign: string, state: Engagement | null) {
  const params = new URLSearchParams()
  if (campaign && campaign !== "all") params.set("campaign", campaign)
  if (state) params.set("state", state)
  const query = params.toString()
  return query ? `/analytics?${query}` : "/analytics"
}

export function DashboardsScreen({ campaign, state }: { campaign: string; state: Engagement | null }) {
  const router = useRouter()
  const listRef = useRef<HTMLElement>(null)
  const opened = useRef(false)
  const rows = campaign === "all" ? CAMPAIGNS : CAMPAIGNS.filter((item) => item.id === campaign)
  const shown = rows.length ? rows : CAMPAIGNS
  const total = ENGAGEMENT_STATES.reduce((sum, item) => sum + item.n, 0)
  const selected = ENGAGEMENT_STATES.find((item) => item.key === state) ?? null

  useEffect(() => {
    if (!opened.current) {
      opened.current = true
      return
    }
    if (!state) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    listRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }, [state])

  function choose(key: Engagement) {
    router.push(analyticsHref(campaign, key), { scroll: false })
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    listRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }

  return (
    <div>
      <PageHeader
        title="Dashboards"
        subtitle={`Engagement and completion across Flow Surveys · as of ${AS_OF}`}
        secondaryActions={
          <>
            <label className="flex items-center gap-2 text-sm">
              <span className="sr-only">Flow Survey</span>
              <select
                value={CAMPAIGNS.some((item) => item.id === campaign) ? campaign : "all"}
                onChange={(event) => {
                  router.push(analyticsHref(event.target.value, state), { scroll: false })
                }}
                className="h-9 rounded-md border border-input bg-card px-3 text-sm"
              >
                <option value="all">All Flow Surveys</option>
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
          {ENGAGEMENT_STATES.map((item) => {
            const on = selected?.key === item.key
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={on}
                onClick={() => choose(item.key)}
                className={cn(
                  "rounded-xl border bg-card p-4 text-left hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  on && "ring-2 ring-primary",
                )}
              >
                <p className="text-xs text-muted-foreground">{item.state}</p>
                <p className="mt-1 font-mono text-2xl font-semibold">{((item.n / total) * 100).toFixed(1)}%</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-primary" style={{ width: `${(item.n / total) * 100}%` }} />
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">{fmt(item.n)} of {fmt(total)}</p>
              </button>
            )
          })}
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
        <Panel title="Per-Flow-Survey summary" subtitle="Averages use completed responses only" bodyClassName="overflow-x-auto p-0">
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
                    <Link href={`/flows/surveys/${item.id}/report`} className="font-medium text-primary hover:underline">{item.name}</Link>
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
        <section ref={listRef} className="scroll-mt-20 border-t pt-4">
          {selected ? (
            <div className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold">{selected.state}</h2>
              <ReportPeople key={selected.key} engagement={selected.key} />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Choose a state to see the graduates in it.</p>
          )}
        </section>
      </Workspace>
    </div>
  )
}
