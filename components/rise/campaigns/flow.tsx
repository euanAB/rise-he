"use client"

import { RagBadge, demoToast } from "@/components/rise/bits"
import { FLOW_NODES } from "@/lib/demo/data"

export function BuilderFlow() {
  return (
    <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
      <section className="rounded-xl border bg-card p-4">
        <h2 className="text-sm font-semibold">Actions</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Drag and drop is off in this demo. The steps on the right are the live journey.</p>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          {["WhatsApp", "Email", "Hosted page", "Phone-assist task", "Time delay", "Split", "Thank-you"].map((item) => (
            <li key={item} className="rounded-md border px-2 py-1.5">{item}</li>
          ))}
        </ul>
      </section>
      <div className="space-y-2">
        {FLOW_NODES.map((node, index) => (
          <div key={node.title}>
            <button type="button" onClick={() => demoToast(`“${node.title}” saved to the draft. Live v3 is unchanged.`)} className="w-full rounded-xl border bg-card p-4 text-left hover:border-primary/40">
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
    </div>
  )
}
