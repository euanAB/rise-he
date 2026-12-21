"use client"

import { useMemo, useState } from "react"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { Banner, BufferBadge, GraduateLink, Panel, RagBadge, Workspace } from "@/components/rise/bits"
import { COHORT, GRADUATES, fmt } from "@/lib/demo/data"

type SummaryTone = "red" | "amber" | "green" | "missing"

const summaryToken: Record<SummaryTone, string> = {
  red: "var(--destructive)",
  amber: "var(--warning)",
  green: "var(--success)",
  missing: "var(--muted-foreground)",
}

const summaryLabel: Record<SummaryTone, string> = {
  red: "Red",
  amber: "Amber",
  green: "Green",
  missing: "Not yet answered",
}

function summaryInk(tone: SummaryTone) {
  if (tone === "amber") return "var(--warning-foreground)"
  if (tone === "green") return "color-mix(in oklch, var(--success) 62%, black)"
  if (tone === "red") return "color-mix(in oklch, var(--destructive) 78%, black)"
  return "var(--muted-foreground)"
}

function SummaryCard({
  tone,
  count,
  note,
  meta,
}: {
  tone: SummaryTone
  count: number
  note: string
  meta: string
}) {
  const token = summaryToken[tone]
  const ink = summaryInk(tone)
  const crescent = tone === "missing"
    ? `radial-gradient(circle at 58% 62%, transparent 0 36%, color-mix(in oklch, ${token} 18%, transparent) 50%, color-mix(in oklch, ${token} 6%, transparent) 60%, transparent 72%)`
    : `radial-gradient(circle at 58% 62%, transparent 0 36%, color-mix(in oklch, ${token} 39%, transparent) 50%, color-mix(in oklch, ${token} 11%, transparent) 60%, transparent 72%)`
  return (
    <article
      className="relative isolate flex min-h-44 flex-col overflow-hidden rounded-xl p-5 sm:p-6"
      style={{
        border: `1px solid color-mix(in oklch, ${token} 22%, white)`,
        background: `linear-gradient(135deg, var(--card) 62%, color-mix(in oklch, ${token} 9%, white) 100%)`,
        boxShadow: `0 4px 16px color-mix(in oklch, var(--foreground) 5%, transparent), 0 8px 18px color-mix(in oklch, ${token} ${tone === "missing" ? "3%" : "8%"}, transparent)`,
        color: "var(--foreground)",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[128px] -right-[72px] size-[220px] rounded-full"
        style={{ background: crescent }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-[8%] bottom-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, color-mix(in oklch, ${token} 50%, transparent), transparent)` }}
      />
      <div className="relative flex min-h-0 flex-1 flex-col">
        <p className="flex items-center gap-2.5 text-lg font-semibold" style={{ color: ink }}>
          <span
            aria-hidden
            className="size-[13px] shrink-0 rounded-full"
            style={
              tone === "missing"
                ? { background: "transparent", border: `2px solid ${token}` }
                : {
                    background: token,
                    boxShadow: `0 0 8px color-mix(in oklch, ${token} 45%, transparent)`,
                  }
            }
          />
          {summaryLabel[tone]}
        </p>
        <p className="my-3 text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none tabular-nums">{fmt(count)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="text-sm text-muted-foreground">{note}</p>
          <div className="flex items-center gap-3">
            <span aria-hidden className="h-4 w-px" style={{ background: `color-mix(in oklch, ${token} 28%, white)` }} />
            <span
              className="rounded-full px-2.5 py-1 text-xs font-medium"
              style={{
                color: ink,
                border: `1px solid color-mix(in oklch, ${token} 34%, white)`,
                background: "color-mix(in oklch, var(--card) 80%, transparent)",
              }}
            >
              {meta}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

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
        <section aria-label="Support traffic lights" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {(["red", "amber", "green"] as const).map((rag) => {
            const answered = counts.red + counts.amber + counts.green
            return (
              <SummaryCard
                key={rag}
                tone={rag}
                count={counts[rag]}
                note={answered === 0 ? "— of answered" : `${((counts[rag] / answered) * 100).toFixed(1)}% of answered`}
                meta={lens === "tef" ? "TEF lens" : "League-table lens"}
              />
            )
          })}
          <SummaryCard tone="missing" count={COHORT.notAnswered} note="Excluded from %" meta="missing" />
        </section>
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
