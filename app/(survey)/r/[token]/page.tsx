"use client"

import { useState } from "react"

const options = [
  "Employed or self-employed",
  "In education",
  "Working on a professional portfolio",
  "Looking for a job",
  "Applying to study",
  "Other",
]

export default function SurveyPreviewPage() {
  const [choice, setChoice] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-4 px-6 py-10">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Example survey · nothing is saved</p>
      {done ? (
        <>
          <h1 className="text-2xl font-semibold tracking-tight">Saved on this page only</h1>
          <p className="text-sm text-muted-foreground">
            You chose {choice}. This preview does not store an answer and does not tell the university you finished.
          </p>
        </>
      ) : (
        <>
          <p className="text-xs text-muted-foreground">Question 1 of about 16</p>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full w-[8%] bg-primary" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Since completing your course, are you…?</h1>
          <fieldset className="space-y-2">
            <legend className="sr-only">Main activity</legend>
            {options.map((option) => (
              <label key={option} className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm">
                <input type="radio" name="activity" checked={choice === option} onChange={() => setChoice(option)} />
                {option}
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            disabled={!choice}
            onClick={() => setDone(true)}
            className="h-10 rounded-md bg-primary text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            Continue
          </button>
          <p className="text-xs text-muted-foreground">Your place is not stored. Ask the university for a live link when surveys open.</p>
        </>
      )}
    </main>
  )
}
