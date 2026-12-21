"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, StatusPill } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { FLOWS, fmt } from "@/lib/demo/data"

export function FlowsListScreen() {
  return (
    <ScreenFrame
      title="Flows"
      subtitle="Triggered sequences. A flow may start or chase a Flow Survey. It never sends the survey link."
      primaryAction={
        <Button asChild>
          <Link href="/flows/jisc-date">Create flow</Link>
        </Button>
      }
    >
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Flow", "Trigger", "Channels", "Status", "Last updated", "Entered", ""].map((heading) => (
                <th key={heading || "links"} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FLOWS.map((flow) => (
              <tr key={flow.id} className="border-b last:border-0">
                <td className="px-4 py-3">
                  <Link href={`/flows/${flow.id}`} className="font-medium text-primary hover:underline">{flow.name}</Link>
                </td>
                <td className="px-4 py-3">{flow.trigger}</td>
                <td className="px-4 py-3">{flow.channels}</td>
                <td className="px-4 py-3"><StatusPill status={flow.status} /></td>
                <td className="px-4 py-3 font-mono text-xs">{flow.updated}</td>
                <td className="px-4 py-3 font-mono">{fmt(flow.entered)}</td>
                <td className="px-4 py-3">
                  <Button asChild size="sm" variant="ghost"><Link href={`/flows/${flow.id}`}>Open</Link></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <p className="text-xs text-muted-foreground">Example data. Opening a flow does not send anything.</p>
    </ScreenFrame>
  )
}
