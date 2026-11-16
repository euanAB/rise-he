"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowUpRight, Sparkles } from "lucide-react"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { CompletionsChart, RagDonut, SubjectChart, YearChart } from "@/components/rise/charts"
import {
  Banner,
  BufferBadge,
  GraduateLink,
  Panel,
  RagBadge,
  Workspace,
  demoToast,
} from "@/components/rise/bits"
import {
  AS_OF,
  COHORT,
  ENGAGEMENT_STATES,
  FUNNEL,
  GRADUATES,
  KPIS,
  PICKUP,
  SETUP_STEPS,
  fmt,
} from "@/lib/demo/data"

const toneBar: Record<string, string> = {
  destructive: "bg-destructive",
  warning: "bg-warning",
  muted: "bg-muted-foreground/40",
  teal: "bg-brand-teal",
  info: "bg-info",
  navy: "bg-primary",
}

const ASK = [
  ["Plan a check-in", "Draft questions, audience and timing from the cohort dates.", "Draft plan saved for PGT 2025. Start 12 Jan 2027, WhatsApp first, then email, then phone. Nothing has been sent."],
  ["Who needs support", "Red and amber graduates, and the reason on each record.", "23 example graduates are red and overdue or at risk. The most urgent in this sample are Sam Turner, Amara Okafor and Kofi Mensah."],
  ["Draft a reminder", "A nudge for people who clicked and did not start.", "Hi {first_name}, you opened the check-in but have not started. It takes about five minutes: {survey_link}. This is a draft only."],
  ["Explain skills use", "Why the number is amber, and who to contact.", "Skills use is 64.2% against a 70% target. Hannah Kerr is employed and not using the skills from the course. Unknowns are excluded from the percentage."],
]

const kpiHref: Record<string, string> = {
  Progression: "/analytics/metrics/progression",
  "Skills use": "/analytics/metrics/skills",
  "Future-plan fit": "/analytics/metrics/fit",
  "Response rate": "/analytics/metrics/response",
}

export function HomeScreen({ scope }: { scope: "c25" | "all" }) {
  const router = useRouter()
  const [hideSetup, setHideSetup] = useState(false)
  const [draft, setDraft] = useState<string | null>(null)
  const all = scope === "all"
  const done = SETUP_STEPS.filter((step) => step.done).length
  const attention = GRADUATES.filter((graduate) => graduate.rag === "red" || graduate.buffer === "overdue").slice(0, 6)
  const total = ENGAGEMENT_STATES.reduce((sum, state) => sum + state.n, 0)

  return (
    <div>
      <PageHeader
        title="Home"
        subtitle={`As of ${AS_OF} · Bucks New University · example data`}
        secondaryActions={
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">Campaign</span>
            <select
              value={scope}
              onChange={(event) => {
                const value = event.target.value
                router.push(value === "all" ? "/?campaign=all" : "/")
              }}
              className="h-9 rounded-md border border-input bg-card px-3 text-sm"
            >
              <option value="c25">Class of 2025 · latest</option>
              <option value="all">All campaigns since Jan 2026</option>
            </select>
          </label>
        }
        primaryAction={
          <Button asChild>
            <Link href="/campaigns/c25/builder">Create campaign</Link>
          </Button>
        }
      />
      <Workspace>
        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Organisation traffic lights">
          <LightBox tone="amber" kicker="TEF outlook" title="Amber" detail="57% of answered graduates are green on the TEF lens" />
          <LightBox tone="amber" kicker="University objectives" title="Amber" detail="2 of 6 objectives are on target" />
          <LightBox tone="amber" kicker="Overall" title="Amber" detail="Progression is ahead of the illustrative benchmark. Skills use and response rate are behind." />
          <Link href="/goals" className="rounded-xl border bg-card p-4 transition-colors hover:border-primary/40">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Jisc survey ready</p>
            <p className="mt-1 font-mono text-2xl font-semibold">{fmt(COHORT.jiscReady)}</p>
            <p className="mt-1 text-xs text-muted-foreground">of {fmt(COHORT.invited)} graduates · example cohort total</p>
          </Link>
        </section>

        <section className="rounded-2xl border bg-card px-4 py-8 text-center sm:px-8">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-brand-teal" aria-hidden />
            Connected to student records, WhatsApp and email
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">How can I help today, Euan?</h2>
          <form
            className="mx-auto mt-4 flex max-w-2xl items-center gap-2 rounded-full border bg-background px-3 py-1.5"
            onSubmit={(event) => {
              event.preventDefault()
              const value = new FormData(event.currentTarget).get("q")
              setDraft(typeof value === "string" && value.trim() ? `Draft only: ${value.trim()} Nothing is sent until you confirm it on the campaign or in the inbox.` : "Ask about a graduate, a campaign, or a metric. Drafts stay drafts.")
            }}
          >
            <input name="q" aria-label="Ask RISE" placeholder="Ask about your graduates, or describe what you need…" className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none" />
            <Button type="submit" size="sm" className="rounded-full">
              Ask
            </Button>
          </form>
          <div className="mt-4 grid gap-3 text-left sm:grid-cols-2 xl:grid-cols-4">
            {ASK.map(([title, detail, answer]) => (
              <button
                key={title}
                type="button"
                onClick={() => setDraft(answer)}
                className="rounded-xl border bg-background p-3 text-left transition-colors hover:border-primary/40"
              >
                <span className="block text-sm font-medium">{title}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{detail}</span>
              </button>
            ))}
          </div>
          {draft ? (
            <div className="mx-auto mt-4 max-w-2xl rounded-xl border bg-secondary px-4 py-3 text-left text-sm">
              {draft}
            </div>
          ) : null}
        </section>

        {hideSetup ? null : (
          <Panel
            title="Get started"
            subtitle={`${done} of ${SETUP_STEPS.length} done · finish setting up before your next campaign`}
            action={
              <Button variant="ghost" size="sm" onClick={() => { setHideSetup(true); demoToast("Checklist hidden for this visit") }}>
                Hide
              </Button>
            }
          >
            <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary" style={{ width: `${(done / SETUP_STEPS.length) * 100}%` }} />
            </div>
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {SETUP_STEPS.map((step, index) => (
                <Link key={step.title} href={step.href} className="flex items-start gap-3 rounded-lg border px-3 py-2 hover:bg-muted/40">
                  <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs ${step.done ? "bg-success/15 text-success" : "bg-muted"}`}>
                    {step.done ? "✓" : index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{step.title}</span>
                    <span className="block text-xs text-muted-foreground">{step.detail}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Panel>
        )}

        <section className="grid gap-3 lg:grid-cols-3">
          {PICKUP.map((card) => (
            <Link key={card.title} href={card.href} className="rounded-xl border bg-card p-4 transition-colors hover:border-primary/40">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">{card.meta}</span>
                <RagBadge rag={card.status === "Draft" ? "none" : card.status === "In review" ? "amber" : "green"} label={card.status} />
              </div>
              <p className="mt-2 font-medium">{card.title}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-brand-teal" style={{ width: `${card.progress}%` }} />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>{card.when}</span>
                <span className="inline-flex items-center gap-1 text-primary">Continue <ArrowUpRight className="size-3" /></span>
              </div>
            </Link>
          ))}
        </section>

        <section className="grid gap-4 border-t pt-5 lg:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold">Graduate outcomes summary</h2>
            <p className="text-xs text-muted-foreground">{all ? "All campaigns · example totals" : "Class of 2025 · 15-month check-in"}</p>
            <p className="mt-3 font-mono text-4xl font-semibold tracking-tight">{all ? "1,753" : "842"}</p>
            <p className="text-sm">Graduates fully completed</p>
            <p className="mt-1 text-xs text-success">+45.2% vs Class of 2024 on the same campaign day</p>
          </div>
          <div>
            <p className="mt-6 font-mono text-4xl font-semibold tracking-tight lg:mt-10">{all ? "70.1%" : "71.4%"}</p>
            <p className="text-sm">Progression · early RISE proxy · n={all ? "1,753" : "842"}</p>
            <p className="mt-1 text-xs text-success">+3.1 pts vs Class of 2024</p>
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            ["Per graduate invited", "0.47", "completions"],
            ["Hosted page", "512", "60.8%"],
            ["WhatsApp automated", "268", "31.8%"],
            ["Careers-assisted", "62", "7.4%"],
            ["Not yet answered", "958", "excluded from %"],
          ].map(([label, value, note]) => (
            <div key={label} className="border-l pl-3 first:border-l-0 first:pl-0">
              <p className="text-sm">{label}</p>
              <p className="font-mono text-lg">{value}</p>
              <p className="text-xs text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            ["Invited", COHORT.invited],
            ["Completed", COHORT.completed],
            ["In progress", COHORT.inProgress],
            ["Need support", COHORT.needSupport],
            ["Buffer at risk", COHORT.bufferAtRisk],
          ].map(([label, value]) => (
            <div key={String(label)} className="flex items-center gap-3 rounded-xl border bg-card px-3 py-3">
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-mono text-xl font-semibold">{fmt(Number(value))}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {KPIS.map((kpi) => (
            <Link key={kpi.label} href={kpiHref[kpi.label] ?? "/analytics/metrics"} className="rounded-xl border bg-card p-4 hover:border-primary/40">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{kpi.label}</span>
                <span className={kpi.delta >= 0 ? "text-success" : "text-destructive"}>
                  {kpi.delta >= 0 ? "+" : ""}
                  {kpi.delta} pts
                </span>
              </div>
              <p className="mt-2 font-mono text-2xl font-semibold">{kpi.value.toFixed(1)}%</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${kpi.value}%` }} />
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">Early RISE proxy · n={fmt(kpi.n)}</p>
            </Link>
          ))}
        </div>

        <Banner>
          <strong>These are early RISE proxies, not official figures.</strong>{" "}
          <span className="text-muted-foreground">
            Progression uses the survey answers, not the OfS algorithm. Unknowns are excluded from percentages. The 68% line is an illustrative comparator, not an OfS release.
          </span>
        </Banner>

        <div className="grid gap-4 xl:grid-cols-5">
          <Panel className="xl:col-span-3" title="Completed surveys over time" subtitle="Cumulative completions, current campaign against the prior one">
            <CompletionsChart />
          </Panel>
          <Panel className="xl:col-span-2" title="Support traffic lights" subtitle={`Of ${fmt(COHORT.red + COHORT.amber + COHORT.green)} completed responses · TEF lens`} action={<Link href="/traffic-lights" className="text-sm text-primary hover:underline">Open</Link>}>
            <RagDonut redN={COHORT.red} amberN={COHORT.amber} greenN={COHORT.green} />
          </Panel>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel title="Engagement by state" subtitle={`Non-overlapping. Sums to 100% of the audience (${fmt(total)}).`}>
            <div className="flex h-3 overflow-hidden rounded-full" role="img" aria-label="Engagement states as one bar">
              {ENGAGEMENT_STATES.map((state) => (
                <span key={state.state} className={toneBar[state.tone]} style={{ flex: state.n }} title={`${state.state}: ${state.n}`} />
              ))}
            </div>
            <ul className="mt-3 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
              {ENGAGEMENT_STATES.map((state) => (
                <li key={state.state}>
                  {state.state} <span className="font-mono text-foreground">{((state.n / total) * 100).toFixed(1)}%</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex h-36 items-end gap-2">
              {FUNNEL.map((step) => (
                <div key={step.label} className="flex flex-1 flex-col items-center justify-end gap-1">
                  <span className="font-mono text-[11px]">{fmt(step.n)}</span>
                  <div className="w-full rounded-t bg-primary/80" style={{ height: `${Math.round((step.n / FUNNEL[0].n) * 96)}px` }} />
                  <span className="text-center text-[10px] text-muted-foreground">{step.label}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Progression by subject" subtitle="Early RISE proxy · subjects with n ≥ 30 · dashed line is illustrative">
            <SubjectChart />
          </Panel>
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <Panel className="lg:col-span-2" title="Year over year" subtitle="The same proxies across graduating cohorts">
            <YearChart />
          </Panel>
          <Panel className="lg:col-span-3" title="Needs attention" subtitle="Red or overdue in the example sample · opening a row never sends" action={<Link href="/traffic-lights" className="text-sm text-primary hover:underline">View all</Link>} bodyClassName="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs text-muted-foreground">
                  <tr className="border-b">
                    <th className="px-4 py-2 font-medium">Graduate</th>
                    <th className="px-3 py-2 font-medium">Support</th>
                    <th className="px-3 py-2 font-medium">Timing</th>
                    <th className="px-4 py-2 font-medium">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {attention.map((graduate) => (
                    <tr key={graduate.id} className="border-b last:border-0">
                      <td className="px-4 py-2"><GraduateLink id={graduate.id} name={graduate.name} /></td>
                      <td className="px-3 py-2"><RagBadge rag={graduate.rag} /></td>
                      <td className="px-3 py-2"><BufferBadge state={graduate.buffer} days={graduate.days} /></td>
                      <td className="px-4 py-2 text-muted-foreground">{graduate.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </Workspace>
    </div>
  )
}

function LightBox({ tone, kicker, title, detail }: { tone: "amber" | "green" | "red"; kicker: string; title: string; detail: string }) {
  const dot = tone === "green" ? "bg-success" : tone === "red" ? "bg-destructive" : "bg-warning"
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center gap-2">
        <span className={`size-2.5 rounded-full ${dot}`} aria-hidden />
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{kicker}</p>
      </div>
      <p className="mt-1 text-lg font-semibold">{title}</p>
      <p className="mt-1 text-xs text-pretty text-muted-foreground">{detail}</p>
    </div>
  )
}
