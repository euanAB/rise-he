"use client"

import { useState } from "react"
import { Field, Panel, StatusPill, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { GUIDES, TICKETS } from "@/lib/demo/data"

export function SupportScreen() {
  const [query, setQuery] = useState("")
  const tickets = TICKETS.filter((ticket) => ticket.subject.toLowerCase().includes(query.toLowerCase()))
  return (
    <ScreenFrame title="Support" subtitle="Guides and tickets for this university.">
      <div className="grid gap-3 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <button key={guide.title} type="button" onClick={() => demoToast(guide.detail)} className="rounded-xl border bg-card p-4 text-left hover:border-primary/40">
            <p className="font-medium">{guide.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{guide.detail}</p>
          </button>
        ))}
      </div>
      <Panel title="Tickets" action={<Field label="Search"><input className={controlClass} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tickets" /></Field>} bodyClassName="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Ticket", "Subject", "Owner", "Status", "Updated"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-mono text-xs">{ticket.id}</td>
                <td className="px-4 py-3">{ticket.subject}</td>
                <td className="px-4 py-3">{ticket.owner}</td>
                <td className="px-4 py-3"><StatusPill status={ticket.status === "Open" ? "Invited" : ticket.status === "In progress" ? "In review" : "Active"} /></td>
                <td className="px-4 py-3 font-mono text-xs">{ticket.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {tickets.length === 0 ? <p className="p-4 text-sm text-muted-foreground">No tickets match.</p> : null}
      </Panel>
    </ScreenFrame>
  )
}
