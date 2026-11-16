"use client"

import { Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { AUDIT } from "@/lib/demo/data"

export function AuditScreen() {
  return (
    <ScreenFrame title="Audit" subtitle="An append-only record of changes. Rows are not edited or deleted.">
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Events today", "6"],
          ["Locked accounts", "1"],
          ["Failed sends (24h)", "0"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="font-mono text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <Panel title="Feed" subtitle="Newest first. This list cannot be edited." bodyClassName="p-0">
        <ul>
          {AUDIT.map((event) => (
            <li key={event.when + event.what}>
              <button type="button" onClick={() => demoToast(`${event.who} · ${event.detail}`)} className="flex w-full flex-col gap-0.5 border-b px-4 py-3 text-left last:border-0 hover:bg-muted/40">
                <span className="font-mono text-xs text-muted-foreground">{event.when}</span>
                <span className="text-sm"><span className="font-medium">{event.who}</span> · {event.what}</span>
                <span className="text-sm text-muted-foreground">{event.detail}</span>
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </ScreenFrame>
  )
}
