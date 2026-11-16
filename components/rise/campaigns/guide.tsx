import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Banner, Panel } from "@/components/rise/bits"
import { builderHref } from "@/lib/navigation"
import { fmt, type Campaign } from "@/lib/demo/data"

const steps = [
  { title: "Name and audience", slug: "", done: () => true, detail: (campaign: Campaign) => `${campaign.name} · ${fmt(campaign.audience)} graduates` },
  { title: "Goals", slug: "goals", done: () => true, detail: () => "4 objectives linked" },
  { title: "Questions", slug: "flow", done: () => true, detail: () => "2026 HE V2 · 46 in the catalogue, about 16 asked" },
  { title: "Channels and timing", slug: "schedule", done: (campaign: Campaign) => campaign.audience > 0, detail: () => "WhatsApp, email and SMS · timed from the Jisc window" },
  { title: "Test it", slug: "preview", done: () => false, detail: () => "Preview as different graduates" },
  { title: "Review and publish", slug: "review", done: () => false, detail: () => "Score 84 / 100 · 3 items to improve" },
]

export function BuilderGuide({ campaign }: { campaign: Campaign }) {
  const done = steps.filter((step) => step.done(campaign)).length
  return (
    <>
      <Panel title="Build the campaign in 6 steps" subtitle={`${done} of 6 done. Nothing goes live until review and a person approves it.`}>
        <ol className="space-y-2">
          {steps.map((step, index) => {
            const complete = step.done(campaign)
            return (
              <li key={step.title} className="flex items-center gap-3 rounded-lg border px-3 py-2">
                <span className={`flex size-6 items-center justify-center rounded-full text-xs ${complete ? "bg-success/15 text-success" : "bg-muted"}`}>{complete ? "✓" : index + 1}</span>
                <span className="flex-1 text-sm">
                  <span className="font-medium">{step.title}</span>
                  <span className="block text-xs text-muted-foreground">{step.detail(campaign)}</span>
                </span>
                <Button asChild size="sm" variant={complete ? "ghost" : "default"}>
                  <Link href={builderHref(campaign.id, step.slug)}>{complete ? "Edit" : "Start"}</Link>
                </Button>
              </li>
            )
          })}
        </ol>
      </Panel>
      <Banner>Ask RISE can draft from the cohort dates. A person still approves anything that would send.</Banner>
    </>
  )
}
