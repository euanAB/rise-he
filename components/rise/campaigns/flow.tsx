"use client"

import { useState } from "react"
import { RagBadge, demoToast } from "@/components/rise/bits"
import { FLOW_NODES } from "@/lib/demo/data"

const PREVIEWS: Record<string, { channel: "WhatsApp" | "Email"; body: string; subject?: string }> = {
  "Invite · main activity": { channel: "WhatsApp", body: "Hi Alex, it's Jenni from Bucks. Since completing BA Marketing, how are things going?" },
  "Resume from the saved question": { channel: "WhatsApp", body: "Hi Alex, you were nearly there. Reply here to carry on from the saved question." },
  "Reminder with survey link": { channel: "Email", subject: "A quick check-in from Bucks Careers", body: "Hi Alex,\n\nWe'd love to hear how you're getting on since graduating. It takes about 5 minutes: survey.bucks.ac.uk/r/example" },
}

export function BuilderFlow() {
  const [selected, setSelected] = useState(FLOW_NODES[1]?.title ?? "")
  const preview = PREVIEWS[selected]
  return (
    <div className="space-y-4">
      <p className="rounded-xl border bg-card px-4 py-3 text-sm">Every survey message includes the survey link. A graduate can start on WhatsApp, continue on SMS or the branded page, and pick up at the next unanswered question.</p>
    <div className="grid gap-4 lg:grid-cols-[220px_1fr_280px]">
      <section className="rounded-xl border bg-card p-4">
        <h2 className="text-sm font-semibold">Actions</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Drag and drop is off in this demo. The steps on the right are the live journey.</p>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          {["WhatsApp", "Email", "Branded page", "Phone-assist task", "Time delay", "Split", "Thank-you"].map((item) => (
            <li key={item} className="rounded-md border px-2 py-1.5">{item}</li>
          ))}
        </ul>
      </section>
      <div className="space-y-2">
        {FLOW_NODES.map((node, index) => (
          <div key={node.title}>
            <button type="button" onClick={() => { setSelected(node.title); demoToast(`“${node.title}” selected. Live v3 is unchanged.`) }} className={`w-full rounded-xl border bg-card p-4 text-left hover:border-primary/40 ${selected === node.title ? "border-primary" : ""}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wide text-muted-foreground">{node.kind}</span>
                {node.live ? <RagBadge rag="green" label="Live" /> : null}
              </div>
              <p className="mt-1 font-medium">{node.title}</p>
              <p className="text-sm text-muted-foreground">{node.body}</p>
              {node.stats ? <p className="mt-1 font-mono text-xs">{node.stats}</p> : null}
            </button>
            {index < FLOW_NODES.length - 1 ? <div className="mx-auto h-4 w-px bg-border" /> : null}
          </div>
        ))}
      </div>
      <section className="rounded-xl border bg-card p-4">
        <h2 className="text-sm font-semibold">Preview</h2>
        {preview ? (
          <div className="mt-3 grid gap-2 text-sm">
            <p className="text-xs text-muted-foreground">Example graduate Alex. Nothing is sent.</p>
            {preview.channel === "Email" ? <p className="font-medium">{preview.subject}</p> : <p className="text-xs">WhatsApp · Bucks Careers</p>}
            <p className="whitespace-pre-wrap">{preview.body}</p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">Select a WhatsApp or email step to preview it. Nothing is sent.</p>
        )}
      </section>
    </div>
    </div>
  )
}
