"use client"

import { Button } from "@/components/ui/button"
import { Banner, Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { DELIVERABILITY } from "@/lib/demo/data"

export function DeliverabilityScreen() {
  return (
    <ScreenFrame
      title="Deliverability"
      subtitle="Sent, delivered and failed, by channel. A missing read receipt is unknown, not unread."
      secondaryActions={
        <Button variant="outline" onClick={() => demoToast("Export queued with the population, denominators and as-of time")}>
          Export
        </Button>
      }
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Sent", "3,914"],
          ["Delivered", "3,815"],
          ["Failed", "99"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 font-mono text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <Banner tone="warning">
        <strong>312 WhatsApp messages have no read receipt.</strong> They stay unknown. They are not marked unread, and they are not marked opened.
      </Banner>
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Channel", "Sent", "Delivered", "Failed", "Read"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DELIVERABILITY.map((row) => (
              <tr key={row.channel} className="border-b last:border-0">
                <td className="px-4 py-3">{row.channel}</td>
                <td className="px-4 py-3 font-mono">{row.sent}</td>
                <td className="px-4 py-3 font-mono">{row.delivered}</td>
                <td className="px-4 py-3 font-mono">{row.failed}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Panel title="Issues" subtitle="Example only. Nothing here retries a send.">
        <ul className="space-y-2 text-sm">
          <li>76 WhatsApp invites failed because the number is not on WhatsApp. The email path is next.</li>
          <li>18 emails bounced. Those graduates are held until the address is corrected.</li>
          <li>SMS is on for this example tenant. A STOP reply suppresses SMS only, and is never bypassed on another channel.</li>
        </ul>
      </Panel>
    </ScreenFrame>
  )
}
