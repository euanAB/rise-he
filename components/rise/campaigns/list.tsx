"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, ProgressCell, StatusPill, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { CAMPAIGNS, fmt } from "@/lib/demo/data"

export function CampaignsScreen() {
  const [rows, setRows] = useState(CAMPAIGNS)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("Nursing follow-up · example")
  return (
    <ScreenFrame
      title="Campaigns"
      subtitle="Draft → review → approve → live. Selecting graduates never sends."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("CSV export queued. Downloads are off in this demo.")}>Export all</Button>}
      primaryAction={<Button onClick={() => setOpen(true)}>Create campaign</Button>}
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Live", "1", "1,800 graduates"],
          ["In review", "1", "Waiting for approval"],
          ["Jisc ready so far", fmt(318), "Example cohort total"],
          ["Plan allowance", "Up to 3,000", "graduates per campaign · unlimited uploads"],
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
              {["Campaign", "Status", "Progress", "Jisc ready", "Dates", ""].map((heading) => (
                <th key={heading || "links"} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((campaign) => {
              const pct = campaign.audience ? Math.round((campaign.completed / campaign.audience) * 100) : 0
              return (
                <tr key={campaign.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/campaigns/${campaign.id}/report`} className="font-medium text-primary hover:underline">{campaign.name}</Link>
                    <div className="text-xs text-muted-foreground">{campaign.cohort} · {fmt(campaign.audience)} graduates · {campaign.channel}</div>
                  </td>
                  <td className="px-4 py-3"><StatusPill status={campaign.status} /></td>
                  <td className="px-4 py-3">
                    <ProgressCell value={pct} />
                    <div className="text-xs text-muted-foreground">{fmt(campaign.completed)} complete · {fmt(campaign.partial)} part-way</div>
                  </td>
                  <td className="px-4 py-3 font-mono">{fmt(campaign.jiscReady)}</td>
                  <td className="px-4 py-3 font-mono text-xs">{campaign.start} – {campaign.end}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button asChild size="sm" variant="ghost"><Link href={`/campaigns/${campaign.id}/builder`}>Builder</Link></Button>
                      <Button asChild size="sm" variant="ghost"><Link href={`/campaigns/${campaign.id}/report`}>Report</Link></Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Panel>
      <p className="text-xs text-muted-foreground">Start and end dates come from the Jisc window, the buffer, the lead time and the duration. See Settings · Cohorts and timing.</p>
      {open ? (
        <Panel title="Create campaign" subtitle="A draft does not send.">
          <label className="flex max-w-md flex-col gap-1 text-sm">
            <span className="text-xs text-muted-foreground">Name</span>
            <input className={controlClass} value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <div className="mt-3 flex gap-2">
            <Button
              onClick={() => {
                setRows((current) => [
                  { id: "draft-new", name: name || "Untitled campaign", cohort: "A list you choose", channel: "WhatsApp first, then email", status: "Draft", start: "Not scheduled", end: "Not scheduled", audience: 0, completed: 0, partial: 0, jiscReady: 0 },
                  ...current.filter((campaign) => campaign.id !== "draft-new"),
                ])
                setOpen(false)
                demoToast("Draft created. Open the builder when you want to edit it. Nothing was sent.")
              }}
            >
              Save draft
            </Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
          <p className="mt-3 text-sm">
            <Link href="/campaigns/draft-new/builder" className="text-primary hover:underline">Open the untitled builder</Link>
          </p>
        </Panel>
      ) : null}
    </ScreenFrame>
  )
}
