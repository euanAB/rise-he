"use client"

import Link from "next/link"
import { PageHeader } from "@/components/admin/page-header"
import { Panel, RagBadge, Workspace } from "@/components/rise/bits"
import { ADVISERS, AGENDA } from "@/lib/demo/data"

export function CareersOverview() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="Cases, callbacks and who is waiting. Nothing here sends on its own." />
      <Workspace>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Link href="/careers/caseload" className="rounded-xl border bg-card p-4 hover:border-primary/40">
            <p className="text-xs text-muted-foreground">My active cases</p>
            <p className="font-mono text-3xl font-semibold">23</p>
            <p className="text-xs text-muted-foreground">4 overdue</p>
          </Link>
          <Link href="/careers/phone/joel" className="rounded-xl border bg-card p-4 hover:border-primary/40">
            <p className="text-xs text-muted-foreground">Call-backs today</p>
            <p className="font-mono text-3xl font-semibold">2</p>
            <p className="text-xs text-muted-foreground">Next at 09:30</p>
          </Link>
          <Link href="/inbox" className="rounded-xl border bg-card p-4 hover:border-primary/40">
            <p className="text-xs text-muted-foreground">Replies waiting</p>
            <p className="font-mono text-3xl font-semibold">4</p>
            <p className="text-xs text-muted-foreground">In the inbox</p>
          </Link>
          <div className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">Automatic reminders</p>
            <p className="font-mono text-3xl font-semibold">60</p>
            <p className="text-xs text-muted-foreground">WhatsApp, SMS and email</p>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-5">
          <Panel className="lg:col-span-3" title="Today" subtitle="Monday 9 November · your agenda">
            <ul className="space-y-3">
              {AGENDA.map((item) => (
                <li key={item.time + item.title} className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="w-12 font-mono text-xs">{item.time}</span>
                  <span className="min-w-0 flex-1">
                    <Link href={item.href} className="font-medium hover:underline">{item.title}</Link>
                    <span className="block text-xs text-muted-foreground">{item.detail}</span>
                  </span>
                  {item.action === "Automatic" ? <RagBadge rag="none" label="Automatic" /> : <span className="text-xs text-muted-foreground">{item.action}</span>}
                </li>
              ))}
            </ul>
          </Panel>
          <div className="space-y-4 lg:col-span-2">
            <Panel title="Needs attention">
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between gap-2"><span>4 of your cases are overdue</span><Link href="/careers/caseload" className="text-primary">Open</Link></li>
                <li className="flex items-center justify-between gap-2"><span>4 sample cases have no adviser</span><Link href="/careers/caseload" className="text-primary">Assign</Link></li>
                <li className="flex items-center justify-between gap-2"><span>4 graduates replied</span><Link href="/inbox" className="text-primary">Inbox</Link></li>
              </ul>
            </Panel>
            <Panel title="Team caseloads" subtitle="Active cases against capacity. Not a score.">
              <ul className="space-y-3">
                {ADVISERS.map((adviser) => (
                  <li key={adviser.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span>{adviser.name}</span>
                      <span className="font-mono text-xs">{adviser.caseload}/{adviser.capacity}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className="h-full bg-brand-teal" style={{ width: `${(adviser.caseload / adviser.capacity) * 100}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground">{adviser.subjects}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      </Workspace>
    </div>
  )
}
