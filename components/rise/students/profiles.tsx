"use client"

import { Fragment, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  BufferBadge,
  Field,
  GraduateLink,
  LightPair,
  Panel,
  ProgressCell,
  Workspace,
  controlClass,
  demoToast,
} from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { COHORT, COURSES, GRADUATES, LISTS, fmt, sampleLine, type Graduate } from "@/lib/demo/data"

const CAMPAIGNS = [
  { id: "c25", label: "Class of 2025 · 15-month check-in · latest" },
  { id: "c24", label: "Class of 2024 · follow-up" },
  { id: "pgt", label: "PGT 2025 · pilot" },
] as const

const filters = {
  all: "All profiles",
  answered: "Answered",
  partial: "Part-way through",
  notstarted: "Not started",
  support: "Red or amber",
  suppressed: "Suppressed",
} as const

type FilterKey = keyof typeof filters

const CAMPAIGN_COUNTS: Record<string, Record<FilterKey, number> | null> = {
  c25: null,
  c24: { all: 1540, answered: 911, partial: 188, notstarted: 441, support: 301, suppressed: 52 },
  pgt: { all: 320, answered: 0, partial: 0, notstarted: 320, support: 0, suppressed: 4 },
}

function matches(graduate: Graduate, filter: FilterKey) {
  if (filter === "answered") return graduate.completion === 100
  if (filter === "partial") return graduate.engagement === "partial"
  if (filter === "notstarted") return graduate.completion === 0 && !graduate.suppressed
  if (filter === "support") return graduate.rag === "red" || graduate.rag === "amber"
  if (filter === "suppressed") return graduate.suppressed
  return true
}

export function ProfilesScreen({ initialQuery }: { initialQuery: string }) {
  const router = useRouter()
  const [query, setQuery] = useState(initialQuery)
  const [course, setCourse] = useState("")
  const [listId, setListId] = useState("")
  const [split, setSplit] = useState<"none" | "school" | "faculty">("none")
  const [campaign, setCampaign] = useState<(typeof CAMPAIGNS)[number]["id"]>("c25")
  const [filter, setFilter] = useState<FilterKey>("all")
  const [selected, setSelected] = useState<string[]>([])

  function updateQuery(value: string) {
    setQuery(value)
    const trimmed = value.trim()
    router.replace(trimmed ? `/students?q=${encodeURIComponent(trimmed)}` : "/students", { scroll: false })
  }

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GRADUATES.filter((graduate) => matches(graduate, filter))
      .filter((graduate) => !course || graduate.course === course)
      .filter((graduate) => !q || `${graduate.name} ${graduate.sid} ${graduate.course} ${graduate.email}`.toLowerCase().includes(q))
  }, [query, course, filter])

  const chosenList = LISTS.find((item) => item.id === listId)
  const groups = split === "none"
    ? [{ label: "", rows }]
    : Object.entries(
        rows.reduce<Record<string, Graduate[]>>((groups, graduate) => {
          const key = split === "school" ? graduate.school : graduate.faculty
          groups[key] = groups[key] ?? []
          groups[key].push(graduate)
          return groups
        }, {}),
      )
        .sort((a, b) => b[1].length - a[1].length)
        .map(([label, group]) => ({ label, rows: group }))

  return (
    <div>
      <PageHeader
        title="Students"
        subtitle="Every graduate in your tenant. No limit on how many you upload."
        secondaryActions={
          <Button variant="outline" onClick={() => demoToast("Export queued. It is permissioned and would be audited.")}>
            Export
          </Button>
        }
        primaryAction={
          <Button asChild>
            <Link href="/students/upload">Import graduates</Link>
          </Button>
        }
      />
      <Workspace>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Field label="Campaign">
            <select className={controlClass} value={campaign} onChange={(event) => setCampaign(event.target.value as (typeof CAMPAIGNS)[number]["id"])}>
              {CAMPAIGNS.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
          </Field>
          {campaign !== "c25" ? (
            <p className="text-xs text-muted-foreground">Counts show that campaign. The list below is the current example sample.</p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-end gap-6">
          {(Object.keys(filters) as FilterKey[]).map((key) => (
            <button key={key} type="button" onClick={() => setFilter(key)} className="text-left">
              <span className="block text-xs text-muted-foreground">{filters[key]}</span>
              <span className="font-mono text-2xl font-semibold">{fmt((CAMPAIGN_COUNTS[campaign] ?? {
                all: GRADUATES.length,
                answered: 842,
                partial: 213,
                notstarted: 745,
                support: 365,
                suppressed: 58,
              })[key])}</span>
              <span className={`mt-1 block text-xs ${filter === key ? "text-primary" : "text-muted-foreground"}`}>
                {filter === key ? "Showing this cut" : "Cohort total"}
              </span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Search">
            <input className={`${controlClass} w-72 max-w-full`} value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="By name, email, student ID, course or phone" />
          </Field>
          <Field label="Course">
            <select className={controlClass} value={course} onChange={(event) => setCourse(event.target.value)}>
              <option value="">All courses</option>
              {COURSES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Cohort or list">
            <select className={controlClass} value={listId} onChange={(event) => setListId(event.target.value)}>
              <option value="">Any</option>
              {LISTS.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Split by">
            <select className={controlClass} value={split} onChange={(event) => setSplit(event.target.value as "none" | "school" | "faculty")}>
              <option value="none">None</option>
              <option value="school">School</option>
              <option value="faculty">Faculty</option>
            </select>
          </Field>
        </div>
        {selected.length ? (
          <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-secondary px-3 py-2 text-sm">
            <strong>{selected.length} selected</strong>
            <span className="text-muted-foreground">Selecting never sends anything.</span>
            <Button size="sm" variant="outline" className="ml-auto" onClick={() => demoToast("Added to a list. No message was sent.")}>
              Add to list
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected([])}>Clear</Button>
          </div>
        ) : null}
        <Panel bodyClassName="overflow-x-auto p-0">
          <table className="w-full min-w-[980px] text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr className="border-b">
                <th className="px-3 py-2" />
                {["Profile", "Student ID", "Course", "Progress", "TEF · League table", "Timing", "Next action", "Adviser"].map((heading) => (
                  <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <Fragment key={group.label || "all"}>
                  {group.label ? (
                    <tr key={group.label} className="bg-muted/40">
                      <td colSpan={9} className="px-3 py-2 text-xs">
                        <strong>{group.label}</strong>
                        <span className="text-muted-foreground"> · {group.rows.length} in this example sample</span>
                      </td>
                    </tr>
                  ) : null}
                  {group.rows.map((graduate) => {
                    const on = selected.includes(graduate.id)
                    return (
                      <tr key={graduate.id} className="border-b last:border-0">
                        <td className="px-3 py-2">
                          <input
                            type="checkbox"
                            aria-label={`Select ${graduate.name}`}
                            checked={on}
                            onChange={() => setSelected((current) => on ? current.filter((id) => id !== graduate.id) : [...current, graduate.id])}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <GraduateLink id={graduate.id} name={graduate.name} />
                          <div className="text-xs text-muted-foreground">{graduate.email}</div>
                        </td>
                        <td className="px-3 py-2 font-mono text-xs">{graduate.sid}</td>
                        <td className="px-3 py-2">{graduate.course}</td>
                        <td className="px-3 py-2"><ProgressCell value={graduate.completion} /></td>
                        <td className="px-3 py-2"><LightPair tef={graduate.rag} uni={graduate.uni} /></td>
                        <td className="px-3 py-2"><BufferBadge state={graduate.buffer} days={graduate.days} /></td>
                        <td className="px-3 py-2 text-muted-foreground">{graduate.next}</td>
                        <td className="px-3 py-2">{graduate.adviser}</td>
                      </tr>
                    )
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </Panel>
        <p className="text-xs text-muted-foreground">
          {chosenList ? `${chosenList.name} has ${fmt(chosenList.members)} members in the example. The rows below stay the labelled sample. ` : null}
          {rows.length} matching example profiles. Contactable {COHORT.contactable.toLocaleString("en-GB")} · suppressed {COHORT.suppressed}. {sampleLine()}
        </p>
      </Workspace>
    </div>
  )
}
