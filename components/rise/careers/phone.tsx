"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { PHONE_QUEUE, graduateById, type Graduate } from "@/lib/demo/data"

export function PhoneScreen({ graduate }: { graduate: Graduate | null }) {
  const [note, setNote] = useState("No answer on the first attempt. Call back Tuesday.")
  const [saved, setSaved] = useState<string | null>(null)
  const queue = PHONE_QUEUE.map((id) => graduateById(id)).filter((person): person is Graduate => person !== null)

  return (
    <ScreenFrame title="Phone assist" subtitle="Enter the remaining survey answers during a call.">
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Panel title="Queue" subtitle="41 graduates in the example cohort. Three are shown.">
          <ul className="space-y-2 text-sm">
            {queue.map((person) => (
              <li key={person.id}>
                <Link
                  href={`/careers/phone/${person.id}`}
                  className={`block rounded-lg border px-3 py-2 ${graduate?.id === person.id ? "border-primary" : ""}`}
                  aria-current={graduate?.id === person.id ? "page" : undefined}
                >
                  {person.name}
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        {graduate ? (
          <Panel title={`${graduate.name} · ${graduate.course}`} subtitle="Stopped after the saved question. Answers so far stay on the record.">
            <p className="text-sm">Next question: <strong>Did you need your qualification to get the job?</strong></p>
            <fieldset className="mt-3 space-y-2 text-sm">
              {["Level and subject required", "Level required", "Gave me an advantage", "Not required"].map((option) => (
                <label key={option} className="flex items-center gap-2">
                  <input type="radio" name="q" /> {option}
                </label>
              ))}
            </fieldset>
            <label className="mt-4 flex flex-col gap-1 text-sm">
              <span className="text-xs text-muted-foreground">Call note</span>
              <textarea className="min-h-20 rounded-md border bg-card px-3 py-2" value={note} onChange={(event) => setNote(event.target.value)} />
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button onClick={() => { setSaved(`Saved as careers phone-assisted, under Euan M. ${graduate.name.split(" ")[0]}'s record updates when you leave the question.`); demoToast("Answer saved on the record. Nothing was sent.") }}>Save answer</Button>
              <Button variant="outline" onClick={() => demoToast("Call back booked for Tuesday 09:30. No message was sent.")}>Call back later</Button>
            </div>
            {saved ? <p className="mt-3 text-sm text-muted-foreground">{saved}</p> : null}
          </Panel>
        ) : (
          <Panel title="Choose a graduate" subtitle="Opening the queue does not start a call.">
            <p className="text-sm text-muted-foreground">Pick someone in the queue. Their survey continues on its own page.</p>
          </Panel>
        )}
      </div>
    </ScreenFrame>
  )
}
