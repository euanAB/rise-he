"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { SAVED_REPORTS, SUBJECTS } from "@/lib/demo/data"

export function CustomReportsScreen() {
  const [metric, setMetric] = useState("Progression")
  const [group, setGroup] = useState("Subject")
  const rows = useMemo(() => {
    if (group === "Subject") return SUBJECTS.map((subject) => ({ label: subject.subject, value: subject.value }))
    return [
      { label: "Branded page", value: metric === "Response rate" ? 60.8 : 74 },
      { label: "WhatsApp", value: metric === "Response rate" ? 31.8 : 69 },
      { label: "Careers-assisted", value: metric === "Response rate" ? 7.4 : 62 },
    ]
  }, [group, metric])

  return (
    <ScreenFrame
      title="Custom reports"
      subtitle="Saved cuts of the metric layer. Example figures only."
      secondaryActions={
        <Button variant="outline" onClick={() => demoToast("Export queued with the population, denominators and as-of time")}>
          Export
        </Button>
      }
    >
      <div className="grid gap-3 lg:grid-cols-[280px_1fr]">
        <Panel title="Build a report">
          <label className="mb-3 flex flex-col gap-1 text-sm">
            <span className="text-xs text-muted-foreground">Metric</span>
            <select className="h-9 rounded-md border bg-card px-2" value={metric} onChange={(event) => setMetric(event.target.value)}>
              <option>Progression</option>
              <option>Skills use</option>
              <option>Response rate</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs text-muted-foreground">Group by</span>
            <select className="h-9 rounded-md border bg-card px-2" value={group} onChange={(event) => setGroup(event.target.value)}>
              <option>Subject</option>
              <option>Answer origin</option>
            </select>
          </label>
          <Button className="mt-4" size="sm" onClick={() => demoToast(`Saved “${metric} by ${group.toLowerCase()}” for the team`)}>
            Save report
          </Button>
        </Panel>
        <Panel title={`${metric} by ${group.toLowerCase()}`} subtitle="Example cut. Not an official publication.">
          <ul className="space-y-2">
            {rows.map((row) => (
              <li key={row.label} className="grid grid-cols-[140px_1fr_56px] items-center gap-3 text-sm">
                <span>{row.label}</span>
                <span className="h-2 overflow-hidden rounded-full bg-muted">
                  <span className="block h-full bg-brand-teal" style={{ width: `${row.value}%` }} />
                </span>
                <span className="text-right font-mono text-xs">{row.value}%</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel title="Saved reports" bodyClassName="p-0">
        <ul>
          {SAVED_REPORTS.map((report) => (
            <li key={report.name} className="flex items-center justify-between gap-3 border-b px-4 py-3 text-sm last:border-0">
              <span>
                <span className="font-medium">{report.name}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{report.owner} · {report.updated}</span>
              </span>
              <Button variant="ghost" size="sm" onClick={() => demoToast(`Opened ${report.name}`)}>Open</Button>
            </li>
          ))}
        </ul>
      </Panel>
    </ScreenFrame>
  )
}
