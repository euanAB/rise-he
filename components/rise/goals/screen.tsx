"use client"

import Link from "next/link"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { Banner, Panel, RagBadge, Workspace, demoToast } from "@/components/rise/bits"
import { COHORT, GRADUATES, OBJECTIVES, fmt, isJiscReady } from "@/lib/demo/data"

export function GoalsScreen() {
  const ready = GRADUATES.filter(isJiscReady).length
  return (
    <div>
      <PageHeader
        title="Goals and objectives"
        subtitle="Your mission and objectives. Traffic lights and summaries are measured against these and the TEF lens."
        secondaryActions={<Button variant="outline" onClick={() => demoToast("Objectives export queued")}>Export</Button>}
        primaryAction={<Button onClick={() => demoToast("New objective stays a draft until you save it")}>Add objective</Button>}
      />
      <Workspace>
        <div className="grid gap-4 lg:grid-cols-5">
          <Panel className="lg:col-span-2" title="Mission" subtitle="Shown in campaign summaries">
            <blockquote className="border-l-2 border-primary pl-3 text-sm">
              Bucks transforms lives through education, helping every graduate move into skilled work, further study or the path they choose.
            </blockquote>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Every graduate leaves with a plan and a named contact in Careers.</li>
              <li>Close the outcome gap for first-generation and commuter students.</li>
              <li>Be known locally for graduates employers want to hire.</li>
            </ul>
          </Panel>
          <Panel className="lg:col-span-3" title="The end goal: Jisc survey ready" subtitle="Complete check-in, both lights green, contact details verified, happy to be contacted">
            <p className="font-mono text-4xl font-semibold">{fmt(COHORT.jiscReady)}</p>
            <p className="text-sm text-muted-foreground">example cohort total · {ready} of the {GRADUATES.length} sample rows meet the rule</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary" style={{ width: `${(COHORT.jiscReady / COHORT.invited) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Graduate Outcomes opens 1 Sep 2027 in this example. Dates are calculated, not typed in as a result.</p>
            <ol className="mt-4 space-y-2 text-sm">
              {[
                ["Contacted", "1,764"],
                ["Check-in complete", "842"],
                ["Both lights green", "402"],
                ["Jisc ready", fmt(COHORT.jiscReady)],
              ].map(([label, value], index) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-muted text-xs">{index + 1}</span>
                  <span className="flex-1">{label}</span>
                  <span className="font-mono">{value}</span>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
        <Panel title="Business objectives" subtitle="Rated against a target. Pick which apply when you set up a campaign." bodyClassName="overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr className="border-b">
                {["Status", "Objective", "Now", "Target", "Owner", "Feeds into"].map((heading) => (
                  <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OBJECTIVES.map((objective) => (
                <tr key={objective.id} className="border-b last:border-0">
                  <td className="px-4 py-3"><RagBadge rag={objective.rag} /></td>
                  <td className="px-4 py-3 font-medium">{objective.name}</td>
                  <td className="px-4 py-3 font-mono">{objective.now}</td>
                  <td className="px-4 py-3 font-mono">{objective.target}</td>
                  <td className="px-4 py-3">{objective.owner}</td>
                  <td className="px-4 py-3 text-muted-foreground">{objective.feeds}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Banner>
          <strong>Two lights for every graduate.</strong>{" "}
          <span className="text-muted-foreground">The TEF light is the early RISE proxy for student outcomes. The League table light measures answers against the objectives above. They sit side by side and are never merged. Neither is an official TEF grade.</span>
        </Banner>
        <p className="text-sm">
          <Link href="/analytics/students" className="text-primary hover:underline">Open traffic lights</Link>
          <span className="text-muted-foreground"> to see the same signals on each person.</span>
        </p>
      </Workspace>
    </div>
  )
}
