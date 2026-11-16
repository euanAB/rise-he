"use client"

import { useState } from "react"
import { Panel } from "@/components/rise/bits"

const scripts: Record<string, string[]> = {
  "Lewis Grant": ["Hi Lewis, it's the Careers team. Since completing Nursing, are you…?", "1. Employed", "Which of these best describes your employment?", "Full-time · Staff Nurse"],
  "Amara Okafor": ["Hi Amara, are you…?", "4. Looking for a job", "What sort of jobs are you looking for?", "Junior marketing roles"],
  "Mei Chen": ["Hi Mei, are you…?", "2. In education", "What course are you studying?", "MSc Data Science"],
}

export function BuilderPreview() {
  const [persona, setPersona] = useState("Lewis Grant")
  return (
    <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
      <Panel title="Preview as">
        {Object.keys(scripts).map((name) => (
          <button key={name} type="button" onClick={() => setPersona(name)} className={`mb-2 block w-full rounded-lg border px-3 py-2 text-left text-sm ${persona === name ? "border-primary" : ""}`}>
            {name}
          </button>
        ))}
      </Panel>
      <div className="mx-auto w-full max-w-sm rounded-[28px] border bg-card p-3 shadow-sm">
        <div className="rounded-t-2xl bg-primary px-3 py-2 text-sm text-primary-foreground">WhatsApp · example</div>
        <div className="space-y-2 bg-muted/40 p-3">
          {scripts[persona].map((line, index) => (
            <p key={line} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${index % 2 === 0 ? "bg-card" : "ml-auto bg-primary text-primary-foreground"}`}>{line}</p>
          ))}
        </div>
        <p className="px-2 py-2 text-center text-xs text-muted-foreground">Read receipts may be missing. Unknown is not opened.</p>
      </div>
    </div>
  )
}
