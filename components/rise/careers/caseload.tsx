"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BufferBadge, GraduateLink, Panel, RagBadge } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { GRADUATES } from "@/lib/demo/data"

export function CaseloadScreen({ initialOwner = "All" }: { initialOwner?: string }) {
  const [owner, setOwner] = useState(initialOwner)
  const owners = ["All", "Euan M", "Jas Patel", "Sinead Byrne", "Marcus Lee", "Unassigned"]
  const rows = GRADUATES.filter((graduate) => graduate.rag === "red" || graduate.rag === "amber" || graduate.engagement === "partial" || graduate.adviser === "Unassigned")
    .filter((graduate) => owner === "All" || (owner === "Unassigned" ? graduate.adviser === "Unassigned" : graduate.adviser === owner))
  return (
    <ScreenFrame title="Caseload" subtitle="Graduates assigned to an adviser, and the unassigned queue.">
      <div className="flex flex-wrap gap-2">
        {owners.map((name) => (
          <Button key={name} size="sm" variant={owner === name ? "default" : "outline"} onClick={() => setOwner(name)}>{name}</Button>
        ))}
      </div>
      <Panel bodyClassName="overflow-x-auto p-0" subtitle="Unassigned is the team queue. Opening a row never sends.">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Graduate", "Course", "Support", "Timing", "Next", "Adviser"].map((heading) => (
                <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((graduate) => (
              <tr key={graduate.id} className="border-b last:border-0">
                <td className="px-3 py-2"><GraduateLink id={graduate.id} name={graduate.name} /></td>
                <td className="px-3 py-2">{graduate.course}</td>
                <td className="px-3 py-2"><RagBadge rag={graduate.rag} /></td>
                <td className="px-3 py-2"><BufferBadge state={graduate.buffer} days={graduate.days} /></td>
                <td className="px-3 py-2 text-muted-foreground">{graduate.next}</td>
                <td className="px-3 py-2">{graduate.adviser}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
