"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, ProgressCell, StatusPill, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { FLOW_SURVEYS, fmt } from "@/lib/demo/data"

export function FlowSurveyListScreen() {
  return (
    <ScreenFrame
      title="Flow Survey"
      subtitle="Draft → review → approve → live. Selecting graduates never sends."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("CSV export queued. Downloads are off in this demo.")}>Export all</Button>}
      primaryAction={
        <Button asChild>
          <Link href="/flows/surveys/draft-new/builder">Create Flow Survey</Link>
        </Button>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Live", "1", "1,800 graduates"],
          ["In review", "1", "Waiting for approval"],
          ["Jisc ready so far", fmt(318), "Example cohort total"],
          ["Plan allowance", "2,500", "graduates on each list · example plan"],
        ].map(([label, value, note]) => (
          <div key={label} className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 font-mono text-2xl font-semibold">{value}</p>
            <p className="text-xs text-muted-foreground">{note}</p>
          </div>
        ))}
      </div>
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Flow Survey", "Status", "Progress", "Jisc ready", "Dates", ""].map((heading) => (
                <th key={heading || "links"} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FLOW_SURVEYS.map((survey) => {
              const pct = survey.audience ? Math.round((survey.completed / survey.audience) * 100) : 0
              return (
                <tr key={survey.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/flows/surveys/${survey.id}/report`} className="font-medium text-primary hover:underline">{survey.name}</Link>
                    <div className="text-xs text-muted-foreground">{survey.cohort} · {fmt(survey.audience)} graduates · {survey.channel}</div>
                  </td>
                  <td className="px-4 py-3"><StatusPill status={survey.status} /></td>
                  <td className="px-4 py-3">
                    <ProgressCell value={pct} />
                    <div className="text-xs text-muted-foreground">{fmt(survey.completed)} complete · {fmt(survey.partial)} part-way</div>
                  </td>
                  <td className="px-4 py-3 font-mono">{fmt(survey.jiscReady)}</td>
                  <td className="px-4 py-3 font-mono text-xs">{survey.start} – {survey.end}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button asChild size="sm" variant="ghost"><Link href={`/flows/surveys/${survey.id}/builder`}>Builder</Link></Button>
                      <Button asChild size="sm" variant="ghost"><Link href={`/flows/surveys/${survey.id}/report`}>Report</Link></Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Panel>
      <p className="text-xs text-muted-foreground">Start and end dates come from the Jisc window, the buffer, the lead time and the duration. See Settings · Cohorts and timing. Figures are example data.</p>
    </ScreenFrame>
  )
}
