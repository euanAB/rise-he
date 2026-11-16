"use client"

import { useMemo, useState } from "react"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { Banner, BufferBadge, GraduateLink, Panel, RagBadge, Workspace } from "@/components/rise/bits"
import { COHORT, GRADUATES, fmt } from "@/lib/demo/data"

export function TrafficScreen() {
  const [lens, setLens] = useState<"tef" | "league">("tef")
  const [overall, setOverall] = useState(false)
  const [sort, setSort] = useState(false)
  const counts = lens === "tef"
    ? { red: COHORT.red, amber: COHORT.amber, green: COHORT.green }
    : { red: 98, amber: 271, green: 473 }
  const rows = useMemo(() => {
    const list = GRADUATES.filter((graduate) => (lens === "tef" ? graduate.rag : graduate.league) !== "green")
    if (!sort) return list
    const rank = { overdue: 0, verify: 1, risk: 2, track: 3, done: 4 }
    return [...list].sort((a, b) => rank[a.buffer] - rank[b.buffer] || (a.days ?? 99) - (b.days ?? 99))
  }, [lens, sort])

  return (
    <div>
      <PageHeader
        title="Traffic lights"
        subtitle="Who needs careers support, and why. These are not official TEF grades."
        secondaryActions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-md border p-0.5" role="group" aria-label="Lens">
              <Button size="sm" variant={lens === "tef" ? "default" : "ghost"} onClick={() => setLens("tef")}>TEF lens</Button>
              <Button size="sm" variant={lens === "league" ? "default" : "ghost"} onClick={() => setLens("league")}>League-table lens</Button>
            </div>
            <Button size="sm" variant={overall ? "secondary" : "outline"} aria-pressed={overall} onClick={() => setOverall((value) => !value)}>
              Overall view {overall ? "on" : "off"}
            </Button>
          </div>
        }
      />
      <Workspace>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {(["red", "amber", "green"] as const).map((rag) => (
            <div key={rag} className="rounded-xl border bg-card p-4">
              <RagBadge rag={rag} />
              <p className="mt-2 font-mono text-3xl font-semibold">{fmt(counts[rag])}</p>
              <p className="text-xs text-muted-foreground">
                {((counts[rag] / (counts.red + counts.amber + counts.green)) * 100).toFixed(1)}% of answered · {lens === "tef" ? "TEF lens" : "League-table lens"}
              </p>
            </div>
          ))}
          <div className="rounded-xl border bg-card p-4">
            <RagBadge rag="none" />
            <p className="mt-2 font-mono text-3xl font-semibold">{fmt(COHORT.notAnswered)}</p>
            <p className="text-xs text-muted-foreground">Excluded from the percentages</p>
          </div>
        </div>
        {overall ? (
          <Banner>
            <strong>Overall view is on.</strong>{" "}
            <span className="text-muted-foreground">It combines both lenses for planning. It never overwrites a recorded support light. Timing sits beside the lights and is tracked separately.</span>
          </Banner>
        ) : null}
        <Panel
          bodyClassName="overflow-x-auto p-0"
          title="Example graduates who are not green"
          subtitle="The counts above are the cohort. This table is the labelled sample."
          action={
            <Button size="sm" variant="outline" onClick={() => setSort((value) => !value)}>
              {sort ? "Original order" : "Sort by timing"}
            </Button>
          }
        >
          <table className="w-full min-w-[880px] text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr className="border-b">
                {["Graduate", "Course", "Support", "Timing", "Reason", "Suggested next action", "Adviser"].map((heading) => (
                  <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((graduate) => {
                const rag = lens === "tef" ? graduate.rag : graduate.league
                return (
                  <tr key={graduate.id} className="border-b last:border-0">
                    <td className="px-3 py-2"><GraduateLink id={graduate.id} name={graduate.name} /></td>
                    <td className="px-3 py-2">{graduate.course}</td>
                    <td className="px-3 py-2"><RagBadge rag={rag} /></td>
                    <td className="px-3 py-2"><BufferBadge state={graduate.buffer} days={graduate.days} /></td>
                    <td className="px-3 py-2 text-muted-foreground">{graduate.reason}</td>
                    <td className="px-3 py-2">{graduate.next}</td>
                    <td className="px-3 py-2">{graduate.adviser}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Panel>
        <p className="text-xs text-muted-foreground">
          Suggested actions are about support. They never coach Graduate Outcomes answers. A light is not a league rank.
        </p>
      </Workspace>
    </div>
  )
}
