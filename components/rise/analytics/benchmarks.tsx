"use client"

import { Button } from "@/components/ui/button"
import { Banner, Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { BENCHMARKS, SUBJECTS } from "@/lib/demo/data"

export function BenchmarksScreen() {
  return (
    <ScreenFrame
      title="Benchmarks"
      subtitle="The comparator is illustrative. It is not an OfS release."
      secondaryActions={
        <Button variant="outline" onClick={() => demoToast("Export queued with the population, denominators and as-of time")}>
          Export
        </Button>
      }
    >
      <Banner tone="warning">
        <strong>Illustrative provider comparator — not an OfS release.</strong>{" "}
        <span className="text-muted-foreground">Use it to see the shape of a gap. Do not quote it as an official benchmark.</span>
      </Banner>
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Metric", "Early RISE proxy", "Illustrative comparator", "Gap"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BENCHMARKS.map((row) => (
              <tr key={row.metric} className="border-b last:border-0">
                <td className="px-4 py-3">{row.metric}</td>
                <td className="px-4 py-3 font-mono">{row.proxy}</td>
                <td className="px-4 py-3 font-mono">{row.comparator}</td>
                <td className="px-4 py-3 font-mono">{row.gap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Panel title="Progression by subject" subtitle="Same proxy, against the 68% illustrative line">
        <ul className="space-y-2">
          {SUBJECTS.map((subject) => (
            <li key={subject.subject} className="grid grid-cols-[120px_1fr_64px] items-center gap-3 text-sm">
              <span>{subject.subject}</span>
              <span className="h-2 overflow-hidden rounded-full bg-muted">
                <span className="block h-full bg-primary" style={{ width: `${subject.value}%` }} />
              </span>
              <span className="text-right font-mono text-xs">{subject.value.toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </Panel>
    </ScreenFrame>
  )
}
