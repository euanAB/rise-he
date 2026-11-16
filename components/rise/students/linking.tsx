"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, RagBadge, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { DUPLICATES } from "@/lib/demo/data"

export function LinkingScreen() {
  return (
    <ScreenFrame
      title="Student linking"
      subtitle="Possible duplicates. A person reviews them. Names are never merged on their own."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("Export queued. It is permissioned and would be audited.")}>Export</Button>}
      primaryAction={<Button asChild><Link href="/students/upload">Import graduates</Link></Button>}
    >
      <Panel title="Possible duplicates" subtitle="Matched on student ID, name and date of birth" bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Record A", "Record B", "Match", "Differences", ""].map((heading) => (
                <th key={heading || "action"} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DUPLICATES.map((row) => (
              <tr key={row.aId + row.b} className="border-b last:border-0">
                <td className="px-4 py-3">{row.a}<div className="font-mono text-xs text-muted-foreground">{row.aId}</div></td>
                <td className="px-4 py-3">{row.b}<div className="font-mono text-xs text-muted-foreground">{row.bId}</div></td>
                <td className="px-4 py-3"><RagBadge rag={row.match.startsWith("Same") ? "green" : "amber"} label={row.match} /></td>
                <td className="px-4 py-3 text-muted-foreground">{row.diff}</td>
                <td className="px-4 py-3">
                  <Button size="sm" variant="outline" onClick={() => demoToast("Merge preview opened. Nothing was merged.")}>Review merge</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
