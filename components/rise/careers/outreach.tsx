"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ConfirmNothing, Panel } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function OutreachScreen() {
  const [channel, setChannel] = useState("WhatsApp")
  const [body, setBody] = useState("Hi {first_name}, you started the check-in and stopped part-way. You can carry on here, or we can finish it on a call.")
  return (
    <ScreenFrame title="Outreach" subtitle="A message to graduates who have not finished. Sending needs a confirmation.">
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Audience" subtitle="Part-way graduates with consent on the chosen channel. Opted-out people are excluded.">
          <p className="font-mono text-3xl font-semibold">186</p>
          <p className="text-sm text-muted-foreground">example cohort · 1 suppressed person removed · Grace Walsh is not in this audience</p>
          <div className="mt-4 flex gap-2">
            {["WhatsApp", "SMS", "Email"].map((item) => (
              <Button key={item} size="sm" variant={channel === item ? "default" : "outline"} onClick={() => setChannel(item)}>{item}</Button>
            ))}
          </div>
          <label className="mt-4 flex flex-col gap-1 text-sm">
            <span className="text-xs text-muted-foreground">Message</span>
            <textarea className="min-h-28 rounded-md border bg-card px-3 py-2" value={body} onChange={(event) => setBody(event.target.value)} />
          </label>
          <div className="mt-3">
            <ConfirmNothing label={`Send ${channel} preview`} title={`Send this ${channel} message?`} detail="186 graduates would be checked again for consent, suppression and a completion that arrived after you opened this page." confirm="Send" />
          </div>
        </Panel>
        <div className="mx-auto w-full max-w-sm rounded-[28px] border bg-card p-3">
          <div className="rounded-t-2xl bg-primary px-3 py-2 text-sm text-primary-foreground">{channel} preview</div>
          <p className="p-4 text-sm">{body.replace("{first_name}", "Joel")}</p>
          <p className="px-4 pb-4 text-xs text-muted-foreground">{channel === "SMS" ? "STOP opt-out stays on the message." : "Outside 24 hours, WhatsApp needs an approved template."}</p>
        </div>
      </div>
    </ScreenFrame>
  )
}
