"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { CompletionSplitChart } from "@/components/rise/charts"
import { Banner, Panel, RagBadge, demoToast } from "@/components/rise/bits"
import { ScreenFrame as Frame } from "@/components/rise/screen-frame"
import {
  AS_OF,
  COHORT,
  GRADUATES,
  METRICS,
  SUBJECTS,
  fmt,
  needSupportOf,
  standingFor,
  type Rag,
} from "@/lib/demo/data"
import { parseLens, type GoalLens } from "@/lib/demo/report-lens"

const LENS_LABEL = { tef: "TEF", uni: "League table" } as const

function metricHref(id: string, lens: GoalLens) {
  if (id === "need" && lens !== "both") return `/analytics/metrics/need?lens=${lens}`
  return `/analytics/metrics/${id}`
}

function metricsHome(lens: GoalLens) {
  return lens === "both" ? "/analytics/metrics" : `/analytics/metrics?lens=${lens}`
}

function needRow(lens: GoalLens) {
  const catalogue = METRICS.find((item) => item.id === "need")
  const tef = needSupportOf(standingFor("tef"))
  const uni = needSupportOf(standingFor("uni"))
  if (!catalogue) return null
  if (lens === "uni") return { value: uni.value, n: uni.count, delta: "—", rag: "red" as Rag }
  if (lens === "both") return { value: `${tef.value} TEF · ${uni.value} League table`, n: `${tef.count} · ${uni.count}`, delta: catalogue.delta, rag: catalogue.rag }
  return { value: catalogue.value, n: catalogue.n, delta: catalogue.delta, rag: catalogue.rag }
}

function StandingCard({ tone, cuts, large }: { tone: "red" | "amber" | "green"; cuts: Array<"tef" | "uni">; large?: boolean }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <RagBadge rag={tone} />
      <div className="mt-2 flex flex-wrap gap-6">
        {cuts.map((key) => {
          const counts = standingFor(key)
          const answered = counts.red + counts.amber + counts.green
          const n = counts[tone]
          return (
            <div key={key}>
              <p className={large ? "font-mono text-3xl font-semibold" : "font-mono text-2xl font-semibold"}>{fmt(n)}</p>
              <p className="text-xs text-muted-foreground">
                {cuts.length > 1 ? `${LENS_LABEL[key]} · ` : ""}
                {((n / answered) * 100).toFixed(1)}% of answered
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function MetricsScreen() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const lens = parseLens(params.get("lens"))
  const performance = METRICS.filter((item) => item.group === "performance")
  const completion = METRICS.filter((item) => item.group === "completion")
  const cuts: Array<"tef" | "uni"> = lens === "both" ? ["tef", "uni"] : [lens]

  function setLens(next: string) {
    if (next !== "tef" && next !== "uni" && next !== "both") return
    const query = new URLSearchParams(params.toString())
    if (next === "both") query.delete("lens")
    else query.set("lens", next)
    const search = query.toString()
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false })
  }

  function openMetric(id: string) {
    router.push(metricHref(id, lens))
  }

  return (
    <Frame
      title="Metrics"
      subtitle={`Where the university stands. Early proxies, not official TEF grades. As of ${AS_OF}.`}
      secondaryActions={
        <Button variant="outline" onClick={() => demoToast("Export queued with the population, denominators and as-of time")}>
          Export
        </Button>
      }
    >
      <Banner>
        <strong>Open a metric for the definition.</strong>{" "}
        <span className="text-muted-foreground">Rates show the numerator and the denominator. A light here is not an official TEF grade.</span>
      </Banner>

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">Performance</h2>
            <p className="text-sm text-muted-foreground">Where the university stands on the selected lens.</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-medium text-muted-foreground">Goals</span>
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              value={lens}
              aria-label="Goals"
              onValueChange={setLens}
            >
              <ToggleGroupItem value="tef">TEF</ToggleGroupItem>
              <ToggleGroupItem value="uni">League table</ToggleGroupItem>
              <ToggleGroupItem value="both">Both</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <StandingCard tone="red" cuts={cuts} large />
          <StandingCard tone="amber" cuts={cuts} />
          <StandingCard tone="green" cuts={cuts} />
        </div>
        <Panel
          title="Outcome proxies"
          subtitle="Progression, skills use, future-plan fit and salary are the shared early proxies. The lens changes how many graduates are red, amber or green, and the need-support share."
          bodyClassName="overflow-x-auto p-0"
        >
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr className="border-b">
                {["Status", "Metric", "Now", "Count", "Vs last cohort"].map((heading) => (
                  <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {performance.map((item) => {
                const shown = item.id === "need" ? needRow(lens) : item
                if (!shown) return null
                const href = metricHref(item.id, lens)
                return (
                  <tr
                    key={item.id}
                    className="cursor-pointer border-b last:border-0 hover:bg-muted/40"
                    tabIndex={0}
                    onClick={() => openMetric(item.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && event.target === event.currentTarget) openMetric(item.id)
                    }}
                  >
                    <td className="px-4 py-3"><RagBadge rag={shown.rag} /></td>
                    <td className="px-4 py-3">
                      <Link href={href} className="font-medium text-primary hover:underline" onClick={(event) => event.stopPropagation()}>{item.name}</Link>
                      <div className="text-xs text-muted-foreground">{item.note}</div>
                    </td>
                    <td className="px-4 py-3 font-mono">{shown.value}</td>
                    <td className="px-4 py-3 font-mono text-muted-foreground">{shown.n}</td>
                    <td className="px-4 py-3 font-mono">{shown.delta}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Panel>
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="text-base font-semibold">Completion</h2>
          <p className="text-sm text-muted-foreground">Separate from the outcome lights. The same for TEF and League table.</p>
        </div>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,1fr)]">
          <Panel title="Of those invited" subtitle={`${fmt(COHORT.completed)} fully completed of ${fmt(COHORT.invited)} invited`}>
            <p className="font-mono text-3xl font-semibold">{fmt(COHORT.completed)}</p>
            <p className="mb-3 text-sm text-muted-foreground">students fully completed, of {fmt(COHORT.invited)} invited</p>
            <CompletionSplitChart />
          </Panel>
          <div className="flex flex-col gap-3">
            {completion.map((item) => (
              <Link key={item.id} href={`/analytics/metrics/${item.id}`} className="rounded-xl border bg-card p-4 hover:border-primary/40">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{item.name}</p>
                  <RagBadge rag={item.rag} />
                </div>
                <p className="mt-2 font-mono text-2xl font-semibold">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.note} {item.delta}.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Frame>
  )
}

export function MetricDetailScreen({ metricId }: { metricId: string }) {
  const params = useSearchParams()
  const lens = parseLens(params.get("lens"))
  const metric = METRICS.find((item) => item.id === metricId)
  if (!metric) return null
  const home = metricsHome(metric.id === "need" ? lens : "both")
  const need = metric.id === "need" ? needDetail(lens) : null
  const value = need?.value ?? metric.value
  const count = need?.n ?? metric.n
  const delta = need?.delta ?? metric.delta
  const note = need?.note ?? metric.note
  const rag = need?.rag ?? metric.rag
  return (
    <Frame
      title={metric.name}
      subtitle={`${note} · as of ${AS_OF}`}
      breadcrumbs={[{ label: "Analytics", href: "/analytics" }, { label: "Metrics", href: home }, { label: metric.name }]}
      secondaryActions={
        <Button variant="outline" onClick={() => demoToast("Export queued with the definition, denominator and as-of time")}>
          Export
        </Button>
      }
    >
      <p className="text-sm">
        <Link href={home} className="text-primary hover:underline">All metrics</Link>
      </p>
      <Panel title={metric.name} subtitle={`As of ${AS_OF} · early RISE proxy`}>
        <div className="flex flex-wrap items-center gap-3">
          <RagBadge rag={rag} />
          <p className="font-mono text-3xl font-semibold">{value}</p>
          {delta ? <p className="font-mono text-sm text-muted-foreground">{delta}</p> : null}
        </div>
        <p className="mt-3 text-sm">
          Count <span className="font-mono">{count}</span>. Unknown answers are excluded from the percentage and shown as missing on the graduate record.
        </p>
        {need?.also ? <p className="mt-2 text-sm">{need.also}</p> : null}
        <p className="mt-2 text-xs text-muted-foreground">{note} Target: {metric.target}.</p>
      </Panel>
      <Panel title="Breakdown" subtitle="Example subjects · each rated against the target on this metric">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Subject", "n", "Progression proxy"].map((heading) => (
                <th key={heading} className="py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SUBJECTS.map((row) => (
              <tr key={row.subject} className="border-b last:border-0">
                <td className="py-2">{row.subject}</td>
                <td className="py-2 font-mono">{row.n}</td>
                <td className="py-2 font-mono">{row.value.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-muted-foreground">The subject bars in the design file are calculated from the full example cohort. This table is the labelled subject cut.</p>
      </Panel>
      <Panel title="Graduates pulling it down" subtitle={`${GRADUATES.filter((graduate) => graduate.rag === "red" || graduate.rag === "amber").length} red or amber rows in the example sample`}>
        <ul className="space-y-2 text-sm">
          {GRADUATES.filter((graduate) => graduate.rag === "red").slice(0, 6).map((graduate) => (
            <li key={graduate.id} className="flex items-center justify-between gap-3">
              <Link href={`/graduates/${graduate.id}`} className="font-medium text-primary hover:underline">{graduate.name}</Link>
              <span className="text-xs text-muted-foreground">{graduate.course} · {graduate.reason}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </Frame>
  )
}

function needDetail(lens: GoalLens) {
  const catalogue = METRICS.find((item) => item.id === "need")
  const tef = needSupportOf(standingFor("tef"))
  const uni = needSupportOf(standingFor("uni"))
  if (!catalogue) return null
  if (lens === "uni") {
    return {
      value: uni.value,
      n: uni.count,
      delta: "",
      rag: "red" as Rag,
      note: "Red or amber of answered, on the league-table light. Above the 40% threshold.",
      also: "",
    }
  }
  if (lens === "both") {
    return {
      value: tef.value,
      n: tef.count,
      delta: catalogue.delta,
      rag: catalogue.rag,
      note: catalogue.note,
      also: `League table ${uni.value} · ${uni.count} red or amber.`,
    }
  }
  return { value: catalogue.value, n: catalogue.n, delta: catalogue.delta, rag: catalogue.rag, note: catalogue.note, also: "" }
}
