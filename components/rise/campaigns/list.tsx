"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, StatusPill, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { SEND_CAMPAIGNS, fmt } from "@/lib/demo/data"

export function CampaignsScreen() {
  return (
    <ScreenFrame
      title="Campaigns"
      subtitle="Draft → review → approve → live. Selecting graduates never sends."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("CSV export queued. Downloads are off in this demo.")}>Export all</Button>}
      primaryAction={
        <Button asChild>
          <Link href="/campaigns/dropin">Create campaign</Link>
        </Button>
      }
    >
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Campaign", "Purpose", "Channels", "Status", "Window", "Delivered", "Clicked", ""].map((heading) => (
                <th key={heading || "links"} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SEND_CAMPAIGNS.map((campaign) => (
              <tr key={campaign.id} className="border-b last:border-0">
                <td className="px-4 py-3">
                  <Link href={`/campaigns/${campaign.id}`} className="font-medium text-primary hover:underline">{campaign.name}</Link>
                  <div className="text-xs text-muted-foreground">{campaign.kind} · {fmt(campaign.audience)} graduates</div>
                </td>
                <td className="px-4 py-3">{campaign.purpose}</td>
                <td className="px-4 py-3">{campaign.channel}</td>
                <td className="px-4 py-3"><StatusPill status={campaign.status} /></td>
                <td className="px-4 py-3 font-mono text-xs">{campaign.start} – {campaign.end}</td>
                <td className="px-4 py-3 font-mono">{fmt(campaign.delivered)}</td>
                <td className="px-4 py-3 font-mono">{fmt(campaign.clicked)}</td>
                <td className="px-4 py-3">
                  <Button asChild size="sm" variant="ghost"><Link href={`/campaigns/${campaign.id}`}>Open</Link></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <p className="text-xs text-muted-foreground">Campaigns never collect survey answers and never send the survey link. Figures are example data.</p>
    </ScreenFrame>
  )
}
