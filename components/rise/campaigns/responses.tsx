"use client"

import { useMemo, useState } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { GraduateLink } from "@/components/rise/bits"
import { DataSheet, type SheetColumn, type SheetRow } from "@/components/rise/campaigns/data-sheet"
import { AdviserLink, LensLights, NextAction } from "@/components/rise/campaigns/report-bits"
import { useReportQuery } from "@/components/rise/campaigns/use-report-query"
import { GRADUATES, type Graduate, type Rag } from "@/lib/demo/data"
import { lensValues, matchesSearch, matchesSupport, type GoalLens, type SupportColour } from "@/lib/demo/report-lens"

const QUESTION_ORDER = [
  "Main activity",
  "Employment type",
  "Job title and company",
  "Qualification required?",
  "Salary band",
  "Seeking new job or promotion",
  "Jobs sought",
  "Had interviews",
  "Blocker",
  "Portfolio details",
  "Fits future plans",
  "Using what I learned",
  "Course",
  "Life satisfaction",
  "Support wanted",
  "Current activity",
]

const PIVOT_ROWS = [
  ["activity", "Main activity"],
  ["subject", "Subject"],
  ["school", "School"],
  ["origin", "Answered via"],
] as const

type PivotDim = (typeof PIVOT_ROWS)[number][0]
type ShowBy = "none" | "course" | "school" | "attrs"
type ViewMode = "rows" | "pivot"
type Condition = { id: string; value: string }

const ATTRS: { id: string; label: string; values: (people: Graduate[]) => string[]; test: (graduate: Graduate, value: string, lens: GoalLens) => boolean }[] = [
  { id: "subject", label: "Subject", values: (people) => unique(people.map((graduate) => graduate.subject)), test: (graduate, value) => graduate.subject === value },
  { id: "school", label: "School", values: (people) => unique(people.map((graduate) => graduate.school)), test: (graduate, value) => graduate.school === value },
  { id: "activity", label: "Main activity", values: (people) => unique(people.map((graduate) => graduate.activity).filter((value) => value !== "—")), test: (graduate, value) => graduate.activity === value },
  {
    id: "support",
    label: "Support",
    values: () => ["Red", "Amber", "Green", "Red or amber"],
    test: (graduate, value, lens) => {
      const lights = lensValues(graduate, lens)
      if (value === "Red or amber") return lights.some((light) => light === "red" || light === "amber")
      return lights.includes(value.toLowerCase() as Rag)
    },
  },
]

function unique(values: string[]) {
  return [...new Set(values)].sort()
}

function questionsIn(people: Graduate[]) {
  const found = new Set<string>()
  for (const graduate of people) for (const answer of graduate.answers) found.add(answer.question)
  const ordered = QUESTION_ORDER.filter((question) => found.has(question))
  for (const question of found) if (!ordered.includes(question)) ordered.push(question)
  return ordered
}

function answerText(graduate: Graduate, question: string) {
  return graduate.answers.find((answer) => answer.question === question)?.answer ?? ""
}

function viaOf(graduate: Graduate) {
  return graduate.answers[0]?.via ?? "—"
}

function dimValue(graduate: Graduate, dim: PivotDim) {
  if (dim === "activity") return graduate.activity === "—" ? "Not answered" : graduate.activity
  if (dim === "subject") return graduate.subject
  if (dim === "school") return graduate.school
  return viaOf(graduate)
}

export function ReportResponses() {
  const { lens, support, q, setReportQuery } = useReportQuery()
  const [show, setShow] = useState<ShowBy>("none")
  const [view, setView] = useState<ViewMode>("rows")
  const [dim, setDim] = useState<PivotDim>("activity")
  const [conditions, setConditions] = useState<Condition[]>([])
  const [selected, setSelected] = useState<string | null>(null)

  const answered = useMemo(() => GRADUATES.filter((graduate) => graduate.answers.length > 0), [])
  const filtered = useMemo(() => {
    return answered.filter((graduate) => {
      if (!matchesSearch(graduate, q) || !matchesSupport(graduate, lens, support)) return false
      return conditions.every((condition) => {
        const attr = ATTRS.find((item) => item.id === condition.id)
        return attr ? attr.test(graduate, condition.value, lens) : true
      })
    })
  }, [answered, q, lens, support, conditions])

  const questions = useMemo(() => questionsIn(answered), [answered])
  const selectedGraduate = answered.find((graduate) => graduate.id === selected) ?? null
  const changeKey = `${lens}|${support}|${show}|${view}|${conditions.map((condition) => condition.id + condition.value).join(",")}`

  const columns: SheetColumn<Graduate>[] = [
    { id: "name", label: "Graduate", frozen: true, sortValue: (graduate) => graduate.name, render: (graduate) => <GraduateLink id={graduate.id} name={graduate.name} /> },
    { id: "sid", label: "Student ID", sortValue: (graduate) => graduate.sid, render: (graduate) => <span className="font-mono text-xs">{graduate.sid}</span> },
    { id: "course", label: "Course", sortValue: (graduate) => graduate.course, render: (graduate) => graduate.course },
    { id: "school", label: "School", sortValue: (graduate) => graduate.school, render: (graduate) => <span className="text-muted-foreground">{graduate.school.replace("School of ", "")}</span> },
    { id: "graduated", label: "Graduated", sortValue: (graduate) => graduate.month, render: (graduate) => <span className="font-mono text-xs">{graduate.month}</span> },
    { id: "via", label: "Via", sortValue: (graduate) => viaOf(graduate), render: (graduate) => viaOf(graduate) },
    { id: "support", label: "Support", sortValue: (graduate) => lens === "uni" ? graduate.uni : graduate.rag, render: (graduate) => <LensLights graduate={graduate} lens={lens} /> },
    { id: "next", label: "Next step", sortValue: (graduate) => graduate.next, render: (graduate) => <NextAction text={graduate.next} /> },
    ...questions.map((question) => ({
      id: `q:${question}`,
      label: question,
      sortValue: (graduate: Graduate) => answerText(graduate, question),
      render: (graduate: Graduate) => {
        const value = answerText(graduate, question)
        return value ? <span title={value}>{value}</span> : <span className="block h-4 rounded-sm bg-[repeating-linear-gradient(135deg,transparent_0_6px,var(--muted)_6px_7px)]" />
      },
    })),
  ]

  const rows: SheetRow<Graduate>[] = useMemo(() => {
    if (show !== "course" && show !== "school") return filtered.map((graduate) => ({ id: graduate.id, data: graduate }))
    const keyOf = (graduate: Graduate) => show === "course" ? graduate.course : graduate.school
    const groups = new Map<string, Graduate[]>()
    for (const graduate of filtered) {
      const key = keyOf(graduate)
      groups.set(key, [...(groups.get(key) ?? []), graduate])
    }
    return [...groups.entries()]
      .sort((a, b) => b[1].length - a[1].length)
      .flatMap(([title, members]) => {
        const red = members.filter((graduate) => matchesSupport(graduate, lens, "red")).length
        const amber = members.filter((graduate) => matchesSupport(graduate, lens, "amber")).length
        return [
          { id: `group:${title}`, group: { title, detail: `${members.length} responses · ${red} red · ${amber} amber` } },
          ...members.map((graduate) => ({ id: graduate.id, data: graduate })),
        ]
      })
  }, [filtered, show, lens])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-56 flex-1 flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Search</span>
          <input
            value={q}
            onChange={(event) => setReportQuery({ q: event.target.value })}
            placeholder="By name or course"
            className="h-9 rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Support</span>
          <select
            aria-label="Support"
            className="h-9 rounded-md border border-input bg-card px-3 text-sm"
            value={support}
            onChange={(event) => {
              const value = event.target.value
              setReportQuery({ support: value === "red" || value === "amber" || value === "green" ? value : "" })
            }}
          >
            <option value="">All</option>
            <option value="red">Red</option>
            <option value="amber">Amber</option>
            <option value="green">Green</option>
          </select>
        </label>
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Show by</span>
          <ToggleGroup type="single" variant="outline" size="sm" value={show} aria-label="Group responses" onValueChange={(value) => { if (value) setShow(value as ShowBy) }}>
            <ToggleGroupItem value="none">All</ToggleGroupItem>
            <ToggleGroupItem value="course">Course</ToggleGroupItem>
            <ToggleGroupItem value="school">School</ToggleGroupItem>
            <ToggleGroupItem value="attrs">Attributes</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">View</span>
          <ToggleGroup type="single" variant="outline" size="sm" value={view} aria-label="View" onValueChange={(value) => { if (value) setView(value as ViewMode) }}>
            <ToggleGroupItem value="rows">Rows</ToggleGroupItem>
            <ToggleGroupItem value="pivot">Pivot</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      <div key={changeKey} className="rise-sheet-in flex flex-col gap-3">
        {show === "attrs" ? (
          <AttributeBar people={answered} lens={lens} conditions={conditions} onChange={setConditions} count={filtered.length} total={answered.length} />
        ) : null}
        {view === "pivot" ? (
          <Pivot people={filtered} lens={lens} dim={dim} onDim={setDim} />
        ) : (
          <>
            <p className="text-xs text-muted-foreground">One row per graduate. Scroll sideways for every answer. Drag the sheet to look around, or a header to move a column.</p>
            <DataSheet
              sheetId="responses"
              minWidth="1600px"
              rows={rows}
              columns={columns}
              onReview={(graduate) => setSelected(graduate.id)}
              reviewOpen={!!selectedGraduate}
              onReviewOpenChange={(open) => { if (!open) setSelected(null) }}
              review={selectedGraduate ? (
                <dl className="grid grid-cols-[7rem_1fr] gap-x-3 gap-y-2">
                  <dt className="text-muted-foreground">Name</dt>
                  <dd><GraduateLink id={selectedGraduate.id} name={selectedGraduate.name} /></dd>
                  <dt className="text-muted-foreground">Student ID</dt>
                  <dd className="font-mono text-xs">{selectedGraduate.sid}</dd>
                  <dt className="text-muted-foreground">Course</dt>
                  <dd>{selectedGraduate.course}</dd>
                  <dt className="text-muted-foreground">Lights</dt>
                  <dd><LensLights graduate={selectedGraduate} lens={lens} /></dd>
                  <dt className="text-muted-foreground">Next step</dt>
                  <dd><NextAction text={selectedGraduate.next} /></dd>
                  <dt className="text-muted-foreground">Adviser</dt>
                  <dd><AdviserLink name={selectedGraduate.adviser} /></dd>
                </dl>
              ) : null}
            />
          </>
        )}
      </div>
    </div>
  )
}

function AttributeBar({
  people,
  lens,
  conditions,
  onChange,
  count,
  total,
}: {
  people: Graduate[]
  lens: GoalLens
  conditions: Condition[]
  onChange: (conditions: Condition[]) => void
  count: number
  total: number
}) {
  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-sm font-semibold">Attributes</h2>
        <span className="text-xs text-muted-foreground">Every condition has to match. This does not build an audience with AI.</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {conditions.length === 0 ? <span className="text-xs text-muted-foreground">No conditions yet.</span> : null}
        {conditions.map((condition, index) => (
          <span key={`${condition.id}-${condition.value}-${index}`} className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs">
            <span className="font-semibold">{ATTRS.find((attr) => attr.id === condition.id)?.label}</span>
            is {condition.value}
            <button type="button" className="px-1 text-muted-foreground" aria-label="Remove condition" onClick={() => onChange(conditions.filter((_, item) => item !== index))}>×</button>
          </span>
        ))}
        <select
          aria-label="Add attribute"
          className="h-8 rounded-md border border-input bg-card px-2 text-xs"
          value=""
          onChange={(event) => {
            const [id, value] = event.target.value.split("|")
            if (!id || !value) return
            onChange([...conditions, { id, value }])
          }}
        >
          <option value="">Add attribute…</option>
          {ATTRS.map((attr) => (
            <optgroup key={attr.id} label={attr.label}>
              {attr.values(people).map((value) => (
                <option key={value} value={`${attr.id}|${value}`}>{value}</option>
              ))}
            </optgroup>
          ))}
        </select>
        {conditions.length ? (
          <span className="text-xs text-muted-foreground">{count} of {total} responses match</span>
        ) : null}
      </div>
    </section>
  )
}

function Pivot({
  people,
  lens,
  dim,
  onDim,
}: {
  people: Graduate[]
  lens: GoalLens
  dim: PivotDim
  onDim: (dim: PivotDim) => void
}) {
  const columns: { key: string; label: string; match: (graduate: Graduate) => boolean; tone: SupportColour }[] = lens === "both"
    ? (["tef", "uni"] as const).flatMap((which) => (["red", "amber", "green"] as const).map((tone) => ({
        key: `${which}-${tone}`,
        label: `${which === "tef" ? "TEF" : "League table"} ${tone}`,
        tone,
        match: (graduate: Graduate) => (which === "tef" ? graduate.rag : graduate.uni) === tone,
      })))
    : (["red", "amber", "green"] as const).map((tone) => ({
        key: tone,
        label: tone,
        tone,
        match: (graduate: Graduate) => (lens === "uni" ? graduate.uni : graduate.rag) === tone,
      }))

  const groups = new Map<string, Graduate[]>()
  for (const graduate of people) {
    const key = dimValue(graduate, dim)
    groups.set(key, [...(groups.get(key) ?? []), graduate])
  }
  const entries = [...groups.entries()].sort((a, b) => b[1].length - a[1].length)
  const max = Math.max(1, ...entries.flatMap(([, members]) => columns.map((column) => members.filter(column.match).length)))
  const toneClass: Record<SupportColour, string> = { red: "bg-destructive/40", amber: "bg-warning/50", green: "bg-success/40" }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <section className="rounded-xl border bg-card">
        <header className="border-b px-4 py-3">
          <h2 className="text-sm font-semibold">Shelf</h2>
          <p className="text-xs text-muted-foreground">Pick what the pivot shows</p>
        </header>
        <div className="flex flex-col gap-3 p-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs font-medium text-muted-foreground">Rows</span>
            <select className="h-9 rounded-md border border-input bg-card px-3" value={dim} onChange={(event) => onDim(event.target.value as PivotDim)}>
              {PIVOT_ROWS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <div>
            <span className="text-xs font-medium text-muted-foreground">Columns</span>
            <p className="mt-1 text-sm">{lens === "both" ? "TEF and League table lights, kept apart" : "Support light for this goal"}</p>
          </div>
          <div>
            <span className="text-xs font-medium text-muted-foreground">Measure</span>
            <p className="mt-1 text-sm">Count of responses</p>
          </div>
        </div>
      </section>
      <section className="rounded-xl border bg-card">
        <header className="border-b px-4 py-3">
          <h2 className="text-sm font-semibold">{PIVOT_ROWS.find(([value]) => value === dim)?.[1]} × support</h2>
          <p className="text-xs text-muted-foreground">{people.length} responses · bar length shows the count</p>
        </header>
        <div className="overflow-x-auto p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-2 py-2 font-medium" />
                {columns.map((column) => <th key={column.key} className="px-2 py-2 font-medium capitalize">{column.label}</th>)}
                <th className="px-2 py-2 text-right font-medium">All</th>
              </tr>
            </thead>
            <tbody>
              {entries.map(([label, members]) => (
                <tr key={label} className="border-t">
                  <td className="px-2 py-2 font-medium">{label}</td>
                  {columns.map((column) => {
                    const count = members.filter(column.match).length
                    return (
                      <td key={column.key} className="px-2 py-2">
                        <span className="relative flex h-6 min-w-24 items-center">
                          <span className={`absolute inset-y-1 left-0 rounded-sm ${toneClass[column.tone]}`} style={{ width: `${Math.round((count / max) * 100)}%` }} />
                          <span className="relative px-1.5 font-mono text-xs">{count}</span>
                        </span>
                      </td>
                    )
                  })}
                  <td className="px-2 py-2 text-right font-mono text-xs">{members.length}</td>
                </tr>
              ))}
              <tr className="border-t bg-muted/50 font-semibold">
                <td className="px-2 py-2">All</td>
                {columns.map((column) => <td key={column.key} className="px-2 py-2 font-mono text-xs">{people.filter(column.match).length}</td>)}
                <td className="px-2 py-2 text-right font-mono text-xs">{people.length}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
