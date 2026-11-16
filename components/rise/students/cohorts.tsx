"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, ProgressCell, RagBadge, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { LISTS } from "@/lib/demo/data"

export function CohortsScreen() {
  return (
    <ScreenFrame
      title="Cohorts and lists"
      subtitle="Cohorts and the lists a campaign can use."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("Export queued. It is permissioned and would be audited.")}>Export</Button>}
      primaryAction={<Button asChild><Link href="/students/upload">Import graduates</Link></Button>}
    >
      <Panel bodyClassName="overflow-x-auto p-0" title="Cohorts and lists" subtitle="A list can be used as a campaign audience. Opening one does not send.">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Name", "Kind", "Members", "Overall", "Progress", "Jisc ready", "Created"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LISTS.map((list) => (
              <tr key={list.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{list.name}</td>
                <td className="px-4 py-3">{list.kind}</td>
                <td className="px-4 py-3 font-mono">{list.members.toLocaleString("en-GB")}</td>
                <td className="px-4 py-3"><RagBadge rag={list.light} /></td>
                <td className="px-4 py-3"><ProgressCell value={list.progress} /></td>
                <td className="px-4 py-3 font-mono">{list.ready}</td>
                <td className="px-4 py-3 font-mono text-xs">{list.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
