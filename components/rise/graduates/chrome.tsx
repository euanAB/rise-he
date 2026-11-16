"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Banner, BufferBadge, ConfirmNothing, LightPair, Panel, Workspace } from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { RouteTabs } from "@/components/rise/route-tabs"
import { GRADUATE_TABS, graduateHref } from "@/lib/navigation"
import { isJiscReady, type Graduate } from "@/lib/demo/data"

export function GraduateChrome({ graduate, children }: { graduate: Graduate; children: React.ReactNode }) {
  const pathname = usePathname()
  const ready = isJiscReady(graduate)
  const steps = [
    ["Contacted", graduate.engagement !== "failed"],
    ["Check-in complete", graduate.completion === 100],
    ["Support resolved", graduate.completion === 100 && graduate.rag === "green" && graduate.uni === "green"],
    ["Jisc ready", ready],
  ] as const
  const tabs = GRADUATE_TABS.map((tab) => ({ href: graduateHref(graduate.id, tab.slug), label: tab.label }))

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Students", href: "/students" }, { label: graduate.name }]}
        title={graduate.name}
        subtitle={`${graduate.course} · ${graduate.sid} · ${graduate.email}`}
        meta={<LightPair tef={graduate.rag} uni={graduate.uni} />}
        secondaryActions={
          <ConfirmNothing
            label="WhatsApp"
            title={`Message ${graduate.name.split(" ")[0]}?`}
            detail={graduate.suppressed ? "This graduate is suppressed. A live send would be blocked." : "Consent is checked again at send time. This demo stops first."}
            variant="outline"
          />
        }
        primaryAction={
          <Button asChild>
            <Link href={`/careers/phone/${graduate.id}`}>Finish by phone</Link>
          </Button>
        }
      />
      <Workspace>
        {ready ? (
          <Banner>
            <strong>Survey complete · Jisc ready.</strong>{" "}
            <span className="text-muted-foreground">Both lights are green, contact details are verified, and {graduate.name.split(" ")[0]} is happy to be contacted. No more reminders would send.</span>
          </Banner>
        ) : null}
        <section className="rounded-xl border bg-card p-4" aria-label="Path to Jisc ready">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Path to the end goal</p>
          <ol className="mt-3 flex flex-wrap gap-3">
            {steps.map(([label, done], index) => (
              <li key={label} className="flex items-center gap-2 text-sm">
                <span className={`flex size-6 items-center justify-center rounded-full text-xs ${done ? "bg-success/15 text-success" : "bg-muted"}`}>{done ? "✓" : index + 1}</span>
                {label}
              </li>
            ))}
          </ol>
        </section>
        <Panel title="What's next" subtitle={graduate.reason}>
          <p className="text-sm font-medium">{graduate.next}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {graduate.suppressed ? "Automations are off. Careers can still read the record." : "Opening this record does not send the next step."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <BufferBadge state={graduate.buffer} days={graduate.days} />
            <span className="text-xs text-muted-foreground">Adviser {graduate.adviser} · last contact {graduate.last}</span>
          </div>
        </Panel>
        <RouteTabs tabs={tabs} current={pathname} label="Graduate record" />
        {children}
      </Workspace>
    </div>
  )
}
