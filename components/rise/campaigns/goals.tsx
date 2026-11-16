"use client"

import { useState } from "react"
import { Panel, RagBadge } from "@/components/rise/bits"
import { OBJECTIVES } from "@/lib/demo/data"

export function BuilderGoals() {
  const [goals, setGoals] = useState<string[]>(["o1", "o2", "o3", "o6"])
  return (
    <Panel title="What this campaign is for" subtitle="The League table light and the final report measure against the ones you tick.">
      <ul className="space-y-2">
        {OBJECTIVES.map((objective) => {
          const on = goals.includes(objective.id)
          return (
            <li key={objective.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setGoals((current) => on ? current.filter((item) => item !== objective.id) : [...current, objective.id])}
                className="flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left hover:bg-muted/40"
              >
                <span className={`size-4 rounded border ${on ? "bg-primary" : "bg-card"}`} />
                <span className="flex-1 text-sm">{objective.name}<span className="mt-0.5 block text-xs text-muted-foreground">Now {objective.now} · target {objective.target}</span></span>
                <RagBadge rag={objective.rag} />
              </button>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
