"use client"

import { Button } from "@/components/ui/button"
import { Banner, Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { COHORTS } from "@/lib/demo/data"

export function CohortTimingScreen() {
  return (
    <ScreenFrame
      title="Cohorts and timing"
      subtitle="The Jisc window and the outreach buffer. Dates are calculated, not typed in as a result."
      primaryAction={<Button onClick={() => demoToast("Saved. A live workspace would write an audit row.")}>Save</Button>}
    >
      <Banner>
        <strong>Start = window − buffer − lead − duration.</strong>{" "}
        <span className="text-muted-foreground">For 2025/26 undergraduates, 1 Sep 2027 minus 8 months, 14 days and 59 days is 20 Oct 2026. Missing window dates stay “Needs verification”.</span>
      </Banner>
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Cohort", "Graduates", "Window", "Verified", "Buffer", "Lead", "Duration", "Computed start"].map((heading) => (
                <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COHORTS.map((cohort) => (
              <tr key={cohort.name} className="border-b last:border-0">
                <td className="px-3 py-3 font-medium">{cohort.name}</td>
                <td className="px-3 py-3 font-mono">{cohort.n}</td>
                <td className="px-3 py-3 font-mono text-xs">{cohort.window}</td>
                <td className="px-3 py-3">{cohort.verified}</td>
                <td className="px-3 py-3">{cohort.buffer}</td>
                <td className="px-3 py-3">{cohort.lead}</td>
                <td className="px-3 py-3">{cohort.duration}</td>
                <td className="px-3 py-3 font-mono text-xs">{cohort.start}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
