"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Banner, ConfirmNothing, Field, Panel, RagBadge, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function HostedScreen() {
  const [page, setPage] = useState<"Welcome" | "Question" | "Thank you">("Question")
  return (
    <ScreenFrame
      title="Branded page"
      subtitle="The survey page graduates see, and the branding around it."
      primaryAction={
        <ConfirmNothing
          label="Publish"
          title="Publish the branded page?"
          detail="Contrast passes in this example (15.8:1). Publishing here does not change the live domain."
          confirm="Publish"
        />
      }
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Panel title="Brand">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Page title"><input className={controlClass} defaultValue="Bucks graduate check-in" /></Field>
              <Field label="Survey domain"><input className={controlClass} defaultValue="survey.bucks.example" /></Field>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Certificate pending. The page is not served on a custom domain until the TXT check passes.</p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">Navy</span>
              <span className="rounded-md bg-brand-teal px-2 py-1 text-xs text-white">Teal</span>
              <RagBadge rag="green" label="Contrast 15.8:1" />
            </div>
            <Button className="mt-3" size="sm" variant="outline" onClick={() => demoToast("Brand draft saved. The live page is unchanged.")}>Save draft</Button>
          </Panel>
          <Banner>No arbitrary script on the branded page. Copy belongs to the university, and the survey link uses an opaque token.</Banner>
        </div>
        <div>
          <div className="mb-2 flex gap-1" role="tablist" aria-label="Preview">
            {(["Welcome", "Question", "Thank you"] as const).map((item) => (
              <button key={item} type="button" onClick={() => setPage(item)} className={`rounded-full px-2.5 py-1 text-xs ${page === item ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{item}</button>
            ))}
          </div>
          <div className="rounded-[28px] border bg-card p-3 shadow-sm">
            <div className="rounded-t-2xl bg-primary px-3 py-2 text-xs text-primary-foreground">survey.bucks.example</div>
            <div className="space-y-3 p-4 text-sm">
              {page === "Welcome" ? (
                <>
                  <p className="font-medium">A short check-in from Bucks Careers</p>
                  <p className="text-muted-foreground">About five minutes. Your answers save as you go.</p>
                  <Button className="w-full">Start</Button>
                </>
              ) : null}
              {page === "Question" ? (
                <>
                  <p className="text-xs text-muted-foreground">Question 4 of about 16</p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full w-1/4 bg-primary" /></div>
                  <p className="font-medium">Are you using what you learned during your studies?</p>
                  {["Strongly agree", "Agree", "Neither", "Disagree"].map((option) => (
                    <label key={option} className="flex items-center gap-2 rounded-md border px-2 py-1.5"><input type="radio" name="preview" /> {option}</label>
                  ))}
                </>
              ) : null}
              {page === "Thank you" ? (
                <p>Thank you. Careers can still help, and pending reminders for this check-in would stop.</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </ScreenFrame>
  )
}
