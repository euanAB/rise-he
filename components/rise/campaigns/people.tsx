"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { GraduateLink, LightPair, Panel, ProgressCell } from "@/components/rise/bits"
import { GRADUATES, isJiscReady, sampleLine } from "@/lib/demo/data"

export function ReportPeople() {
  const [stage, setStage] = useState("all")
  const people = GRADUATES.filter((graduate) => {
    if (stage === "ready") return isJiscReady(graduate)
    if (stage === "support") return graduate.completion === 100 && (graduate.rag === "red" || graduate.rag === "amber")
    if (stage === "part") return graduate.engagement === "partial"
    if (stage === "none") return graduate.completion === 0
    return true
  })
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {[
          ["all", "Everyone"],
          ["ready", "Jisc ready"],
          ["support", "Needs support"],
          ["part", "Part-way"],
          ["none", "Not started"],
        ].map(([key, label]) => (
          <Button key={key} size="sm" variant={stage === key ? "default" : "outline"} onClick={() => setStage(key)}>{label}</Button>
        ))}
      </div>
      <Panel bodyClassName="overflow-x-auto p-0" subtitle={sampleLine()}>
        <table className="w-full min-w-[760px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Graduate", "Course", "Progress", "Lights", "Next"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {people.map((graduate) => (
              <tr key={graduate.id} className="border-b last:border-0">
                <td className="px-4 py-2"><GraduateLink id={graduate.id} name={graduate.name} /></td>
                <td className="px-4 py-2">{graduate.course}</td>
                <td className="px-4 py-2"><ProgressCell value={graduate.completion} /></td>
                <td className="px-4 py-2"><LightPair tef={graduate.rag} uni={graduate.uni} /></td>
                <td className="px-4 py-2 text-muted-foreground">{graduate.next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  )
}
