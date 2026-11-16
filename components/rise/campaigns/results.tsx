"use client"

import { useMemo } from "react"
import { Banner } from "@/components/rise/bits"
import { useReportQuery } from "@/components/rise/campaigns/use-report-query"
import { GRADUATES, type Graduate } from "@/lib/demo/data"
import { matchesSearch, matchesSupport } from "@/lib/demo/report-lens"

const CARDS: { title: string; question: string; note: string; histogram?: boolean }[] = [
  { title: "Main activity", question: "Main activity", note: "What they are doing now" },
  { title: "Employment type", question: "Employment type", note: "Asked when they are in work" },
  { title: "Fits future plans", question: "Fits future plans", note: "How well this fits what they wanted" },
  { title: "Using what I learned", question: "Using what I learned", note: "Skills from the course, in their own words" },
  { title: "Salary band", question: "Salary band", note: "Band only. Not an official earnings figure" },
  { title: "Seeking a new job or promotion", question: "Seeking new job or promotion", note: "Asked when they are in work" },
  { title: "Life satisfaction", question: "Life satisfaction", note: "0 is extremely dissatisfied, 10 is extremely satisfied", histogram: true },
  { title: "If you chose again: a different subject", question: "Different subject", note: "Course reflection" },
]

function answerFor(graduate: Graduate, question: string) {
  const found = graduate.answers.find((answer) => answer.question === question)
  if (found) return found.answer
  if (question === "Main activity" && graduate.activity !== "—") return graduate.activity
  return null
}

function lifeScore(answer: string) {
  const match = answer.match(/\d+/)
  if (!match) return null
  const value = Number(match[0])
  return value >= 0 && value <= 10 ? value : null
}

export function ReportResults() {
  const { lens, support, q } = useReportQuery()
  const people = useMemo(
    () => GRADUATES.filter((graduate) => matchesSearch(graduate, q) && matchesSupport(graduate, lens, support)),
    [lens, support, q],
  )
  const changeKey = `${lens}|${support}`

  return (
    <div key={changeKey} className="rise-sheet-in flex flex-col gap-4">
      <Banner>
        Example completed responses. Each card counts only graduates in this cut who were asked that question. These are early RISE proxies, not official TEF figures.
      </Banner>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-[20rem]">
        {CARDS.map((card) => {
          const answers = people.map((graduate) => answerFor(graduate, card.question)).filter((answer): answer is string => !!answer)
          return (
            <section key={card.title} className="flex h-full min-h-80 flex-col overflow-hidden rounded-xl border bg-card md:min-h-0">
              <header className="border-b px-4 py-3">
                <h2 className="text-sm font-semibold">{card.title}</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">{card.note} · n={answers.length} answered</p>
              </header>
              <div className="min-h-0 flex-1 overflow-auto p-4">
                {answers.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No one in this example was asked this.</p>
                ) : card.histogram ? (
                  <LifeChart answers={answers} />
                ) : (
                  <Bars answers={answers} />
                )}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function Bars({ answers }: { answers: string[] }) {
  const counts = new Map<string, number>()
  for (const answer of answers) counts.set(answer, (counts.get(answer) ?? 0) + 1)
  const rows = [...counts.entries()].sort((a, b) => b[1] - a[1])
  const max = Math.max(...rows.map(([, count]) => count), 1)
  return (
    <div className="flex flex-col gap-2">
      {rows.map(([label, count]) => (
        <div key={label} className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_3rem_2.5rem] items-center gap-2 text-sm">
          <span className="truncate">{label}</span>
          <span className="h-2 overflow-hidden rounded-full bg-muted">
            <span className="block h-full bg-primary" style={{ width: `${(count / max) * 100}%` }} />
          </span>
          <span className="text-right font-mono text-xs">{((count / answers.length) * 100).toFixed(1)}%</span>
          <span className="text-right font-mono text-xs text-muted-foreground">{count}</span>
        </div>
      ))}
    </div>
  )
}

function LifeChart({ answers }: { answers: string[] }) {
  const bins = Array.from({ length: 11 }, () => 0)
  for (const answer of answers) {
    const score = lifeScore(answer)
    if (score != null) bins[score] += 1
  }
  const max = Math.max(...bins, 1)
  return (
    <div className="flex h-full min-h-36 items-end gap-1">
      {bins.map((count, score) => (
        <div key={score} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <span className="font-mono text-[10px] text-muted-foreground">{count}</span>
          <span className="w-full rounded-t bg-brand-teal" style={{ height: `${Math.max(4, Math.round((count / max) * 100))}%` }} />
          <span className="font-mono text-[10px]">{score}</span>
        </div>
      ))}
    </div>
  )
}
