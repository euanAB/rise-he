"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { GraduateLink, ProgressCell } from "@/components/rise/bits"
import { DataSheet, type SheetColumn, type SheetRow } from "@/components/rise/campaigns/data-sheet"
import { AdviserLink, LensLights, NextAction } from "@/components/rise/campaigns/report-bits"
import { useReportQuery } from "@/components/rise/campaigns/use-report-query"
import { GRADUATES, isJiscReady, sampleLine, type Engagement, type Graduate } from "@/lib/demo/data"
import { matchesSearch, matchesSupport, needsSupport } from "@/lib/demo/report-lens"

const STAGES = [
  ["all", "Everyone"],
  ["ready", "Jisc ready"],
  ["support", "Needs support"],
  ["part", "Part-way"],
  ["none", "Not started"],
] as const

type StageKey = (typeof STAGES)[number][0]

function stageOf(graduate: Graduate, lens: ReturnType<typeof useReportQuery>["lens"]): StageKey {
  if (isJiscReady(graduate)) return "ready"
  if (needsSupport(graduate, lens)) return "support"
  if (graduate.engagement === "partial") return "part"
  if (graduate.completion === 0) return "none"
  return "all"
}

function stageLabel(graduate: Graduate, lens: ReturnType<typeof useReportQuery>["lens"]) {
  const key = stageOf(graduate, lens)
  if (key === "all") return graduate.completion === 100 ? "Complete" : "In progress"
  return STAGES.find(([id]) => id === key)?.[1] ?? "In progress"
}

export function ReportPeople({ engagement }: { engagement?: Engagement }) {
  const { lens, support, q, setReportQuery } = useReportQuery()
  const [stage, setStage] = useState<StageKey>("all")
  const [course, setCourse] = useState("")
  const [stageCol, setStageCol] = useState("")
  const [adviser, setAdviser] = useState("")
  const [selected, setSelected] = useState<string | null>(null)

  const courses = useMemo(() => [...new Set(GRADUATES.map((graduate) => graduate.course))].sort(), [])
  const advisers = useMemo(() => [...new Set(GRADUATES.map((graduate) => graduate.adviser))].sort(), [])

  const people = useMemo(() => {
    return GRADUATES.filter((graduate) => {
      if (engagement && graduate.engagement !== engagement) return false
      if (stage === "ready" && !isJiscReady(graduate)) return false
      if (stage === "support" && !needsSupport(graduate, lens)) return false
      if (stage === "part" && graduate.engagement !== "partial") return false
      if (stage === "none" && graduate.completion !== 0) return false
      if (stageCol === "ready" && !isJiscReady(graduate)) return false
      if (stageCol === "support" && !needsSupport(graduate, lens)) return false
      if (stageCol === "part" && graduate.engagement !== "partial") return false
      if (stageCol === "none" && graduate.completion !== 0) return false
      if (course && graduate.course !== course) return false
      if (adviser && graduate.adviser !== adviser) return false
      return matchesSearch(graduate, q) && matchesSupport(graduate, lens, support)
    })
  }, [engagement, stage, stageCol, course, adviser, q, lens, support])

  const selectedGraduate = GRADUATES.find((graduate) => graduate.id === selected) ?? null

  const columns: SheetColumn<Graduate>[] = [
    {
      id: "name",
      label: "Graduate",
      frozen: true,
      sortValue: (graduate) => graduate.name,
      render: (graduate) => <GraduateLink id={graduate.id} name={graduate.name} />,
    },
    {
      id: "sid",
      label: "Student ID",
      sortValue: (graduate) => graduate.sid,
      render: (graduate) => <span className="font-mono text-xs">{graduate.sid}</span>,
    },
    {
      id: "course",
      label: "Course",
      sortValue: (graduate) => graduate.course,
      filter: { label: "course", value: course, onChange: setCourse, options: courses.map((value) => ({ value, label: value })) },
      render: (graduate) => graduate.course,
    },
    {
      id: "progress",
      label: "Progress",
      sortValue: (graduate) => graduate.completion,
      render: (graduate) => <ProgressCell value={graduate.completion} />,
    },
    {
      id: "stage",
      label: "Stage",
      sortValue: (graduate) => stageLabel(graduate, lens),
      filter: {
        label: "stage",
        value: stageCol,
        onChange: setStageCol,
        options: STAGES.filter(([id]) => id !== "all").map(([value, label]) => ({ value, label })),
      },
      render: (graduate) => stageLabel(graduate, lens),
    },
    {
      id: "next",
      label: "Next action",
      sortValue: (graduate) => graduate.next,
      render: (graduate) => <NextAction text={graduate.next} />,
    },
    {
      id: "adviser",
      label: "Adviser",
      sortValue: (graduate) => graduate.adviser,
      filter: {
        label: "adviser",
        value: adviser,
        onChange: setAdviser,
        options: advisers.map((value) => ({ value, label: value === "—" ? "No adviser" : value })),
      },
      render: (graduate) => <AdviserLink name={graduate.adviser} />,
    },
    {
      id: "lights",
      label: "Lights",
      sortValue: (graduate) => lens === "uni" ? graduate.uni : graduate.rag,
      filter: {
        label: "light",
        value: support,
        onChange: (value) => setReportQuery({ support: value === "red" || value === "amber" || value === "green" ? value : "" }),
        options: [
          { value: "red", label: "Red" },
          { value: "amber", label: "Amber" },
          { value: "green", label: "Green" },
        ],
      },
      render: (graduate) => <LensLights graduate={graduate} lens={lens} />,
    },
  ]

  const rows: SheetRow<Graduate>[] = people.map((graduate) => ({ id: graduate.id, data: graduate }))

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-wrap gap-2">
          {STAGES.map(([key, label]) => (
            <Button key={key} size="sm" variant={stage === key ? "default" : "outline"} onClick={() => setStage(key)}>{label}</Button>
          ))}
        </div>
        <label className="ml-auto flex min-w-56 flex-1 flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Search</span>
          <input
            value={q}
            onChange={(event) => setReportQuery({ q: event.target.value })}
            placeholder="By name, student ID or course"
            className="h-9 rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
      </div>
      <p className="text-xs text-muted-foreground">
        {engagement
          ? `Showing ${people.length} example profiles in this state. The percentage above is the cohort figure, not a count of these rows.`
          : sampleLine()}{" "}
        Drag a header to move a column. Drag the sheet to look around. Click a row to review.
      </p>
      <DataSheet
        sheetId="people"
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
            <dt className="text-muted-foreground">Next action</dt>
            <dd><NextAction text={selectedGraduate.next} /></dd>
            <dt className="text-muted-foreground">Adviser</dt>
            <dd><AdviserLink name={selectedGraduate.adviser} /></dd>
            <dt className="text-muted-foreground">Why</dt>
            <dd>{selectedGraduate.reason}</dd>
          </dl>
        ) : null}
      />
    </div>
  )
}
