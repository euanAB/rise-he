"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Banner, Panel, RagBadge, demoToast } from "@/components/rise/bits"
import { ScreenFrame as Frame } from "@/components/rise/screen-frame"
import { AS_OF, GRADUATES, METRICS, SUBJECTS } from "@/lib/demo/data"

export function MetricsScreen() {
  return (
    <Frame
      title="Metrics"
      subtitle="Early proxies for progression, skills use and earnings. Each one is labelled as a proxy."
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
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Status", "Metric", "Now", "Count", "Vs last cohort"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METRICS.map((item) => (
              <tr key={item.id} className="border-b last:border-0">
                <td className="px-4 py-3"><RagBadge rag={item.rag} /></td>
                <td className="px-4 py-3">
                  <Link href={`/analytics/metrics/${item.id}`} className="font-medium text-primary hover:underline">{item.name}</Link>
                  <div className="text-xs text-muted-foreground">{item.note}</div>
                </td>
                <td className="px-4 py-3 font-mono">{item.value}</td>
                <td className="px-4 py-3 font-mono text-muted-foreground">{item.n}</td>
                <td className="px-4 py-3 font-mono">{item.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </Frame>
  )
}

export function MetricDetailScreen({ metricId }: { metricId: string }) {
  const metric = METRICS.find((item) => item.id === metricId)
  if (!metric) return null
  return (
    <Frame
      title={metric.name}
      subtitle={`${metric.note} · as of ${AS_OF}`}
      breadcrumbs={[{ label: "Analytics", href: "/analytics" }, { label: "Metrics", href: "/analytics/metrics" }, { label: metric.name }]}
      secondaryActions={
        <Button variant="outline" onClick={() => demoToast("Export queued with the definition, denominator and as-of time")}>
          Export
        </Button>
      }
    >
      <p className="text-sm">
        <Link href="/analytics/metrics" className="text-primary hover:underline">All metrics</Link>
      </p>
      <Panel title={metric.name} subtitle={`As of ${AS_OF} · early RISE proxy`}>
        <div className="flex flex-wrap items-center gap-3">
          <RagBadge rag={metric.rag} />
          <p className="font-mono text-3xl font-semibold">{metric.value}</p>
          <p className="font-mono text-sm text-muted-foreground">{metric.delta}</p>
        </div>
        <p className="mt-3 text-sm">
          Count <span className="font-mono">{metric.n}</span>. Unknown answers are excluded from the percentage and shown as missing on the graduate record.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{metric.note} Target: {metric.target}.</p>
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
