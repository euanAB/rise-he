"use client"

import { useMemo, useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Panel, demoToast } from "@/components/rise/bits"
import { campaignForBuilder, fmt } from "@/lib/demo/data"

type Card = {
  id: string
  day: number
  title: string
  channel: "WhatsApp" | "Email" | "Phone"
  status: string
  body: string
  subject?: string
  stats?: string
}

const LIVE_CARDS: Card[] = [
  { id: "invite", day: 0, title: "Invite · Main activity", channel: "WhatsApp", status: "Sent", body: "Hi {first_name}, it's Jenni from Bucks. Since completing {course}, how are things going?", stats: "1,764 delivered · 78.3% read" },
  { id: "email", day: 1, title: "Reminder with survey link", channel: "Email", status: "Sent", subject: "A quick check-in from Bucks Careers", body: "Hi {first_name},\n\nWe'd love to hear how you're getting on since graduating. It takes about 5 minutes: {survey_link}", stats: "702 sent · 41.0% opened" },
  { id: "resume", day: 2, title: "Resume from saved question", channel: "WhatsApp", status: "Sent", body: "Hi {first_name}, you were nearly there. Reply here to carry on from question {resume_at}.", stats: "268 sent · 88.1% read" },
  { id: "phone", day: 3, title: "Phone-assist queue", channel: "Phone", status: "In progress", body: "Finish the survey with them by phone. Assigned by allocation rules.", stats: "Called 29 · completed by phone 21" },
  { id: "final", day: 4, title: "Final reminder", channel: "Email", status: "Draft", subject: "A last reminder from Bucks Careers", body: "Hi {first_name},\n\nYour graduate check-in is still open. It takes about 5 minutes: {survey_link}" },
]

export function BuilderSchedule() {
  const params = useParams<{ id: string }>()
  const campaign = campaignForBuilder(params.id)
  const live = campaign?.status === "Live" || campaign?.status === "Completed"
  const days = live ? ["Tue 20 Oct", "Fri 23 Oct", "Tue 27 Oct", "Fri 30 Oct", "Wed 4 Nov"] : ["Day 0", "Day 3", "Day 7", "Day 12", "Day 16"]
  const [cards, setCards] = useState(LIVE_CARDS.map((card) => ({ ...card, status: live || card.id === "final" ? card.status : "Draft", stats: live ? card.stats : undefined })))
  const [openId, setOpenId] = useState<string | null>(null)
  const open = cards.find((card) => card.id === openId) ?? null
  const locked = Boolean(live && open && open.status !== "Draft")
  const [draft, setDraft] = useState({ title: "", subject: "", body: "" })

  const kpis = useMemo(() => (
    live
      ? [["1,800", "Total recipients"], ["78.3%", "Read rate"], ["68.7%", "Click rate"], ["46.8%", "Completion rate"], ["365", "Need support"]]
      : [[fmt(campaign?.audience ?? 0), "Planned recipients"], ["—", "Read rate"], ["—", "Click rate"], ["—", "Completion rate"], ["Nothing sent yet", "Send status"]]
  ), [campaign?.audience, live])

  function openCard(card: Card) {
    setOpenId(card.id)
    setDraft({ title: card.title, subject: card.subject ?? "", body: card.body })
  }

  function saveDraft() {
    if (!open || locked || open.channel === "Phone") return
    setCards((current) => current.map((card) => card.id === open.id ? { ...card, title: draft.title, subject: draft.subject, body: draft.body } : card))
    demoToast("Saved to draft. Live version unchanged. Nothing was sent.")
    setOpenId(null)
  }

  return (
    <div className="grid gap-4">
      <Panel title="Schedule" subtitle="Computed from the window, buffer, lead time and duration. Open a card to see the message, the send checks and a preview. Nothing is sent.">
        <div className="mb-4 grid gap-3 sm:grid-cols-5">
          {kpis.map(([value, label]) => (
            <div key={label}>
              <p className="font-mono text-2xl font-semibold">{value}</p>
              <p className="text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-3">
          {cards.map((card) => (
            <button key={card.id} type="button" onClick={() => openCard(card)} className="grid gap-1 rounded-lg border px-3 py-2 text-left text-sm hover:border-primary/40 sm:grid-cols-4">
              <span className="font-medium">{card.title}</span>
              <span className="font-mono text-xs">{days[card.day]}</span>
              <span>{card.channel}</span>
              <span className="text-muted-foreground">{card.stats ?? (live && card.status === "Draft" ? "No analytics yet." : "Nothing sent yet.")} · {card.status}</span>
            </button>
          ))}
        </div>
      </Panel>
      <Sheet open={Boolean(open)} onOpenChange={(next) => { if (!next) setOpenId(null) }}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>{open?.title}</SheetTitle>
            <SheetDescription>{locked ? "Live version, read only. Nothing is sent." : "Draft. Saving does not send."}</SheetDescription>
          </SheetHeader>
          {open?.channel === "Phone" ? (
            <div className="grid gap-2 px-4 text-sm">
              <p>This step adds the graduate to the phone-assist queue. No graduate message is sent from here.</p>
              <p>Queue: Finish the survey with them by phone</p>
              <p>Assign by: Allocation rules</p>
            </div>
          ) : (
            <div className="grid gap-3 px-4">
              <label className="grid gap-1 text-sm">Step name<input className="h-9 rounded-md border px-3" value={draft.title} disabled={locked} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} /></label>
              {open?.channel === "Email" ? <label className="grid gap-1 text-sm">Subject<input className="h-9 rounded-md border px-3" value={draft.subject} disabled={locked} onChange={(event) => setDraft((current) => ({ ...current, subject: event.target.value }))} /></label> : null}
              <label className="grid gap-1 text-sm">Message<textarea className="rounded-md border px-3 py-2" rows={5} value={draft.body} disabled={locked} onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value }))} /></label>
              <ul className="grid gap-1 text-sm text-muted-foreground">
                <li>Consent and suppression are checked at send.</li>
                <li>48-hour cooldown and a per-graduate cap.</li>
                <li>Quiet hours 21:00–08:00, Europe/London.</li>
              </ul>
              <div className="rounded-xl border p-3 text-sm">
                <p className="text-xs text-muted-foreground">Preview as Alex, example graduate. Nothing is sent.</p>
                {open?.channel === "Email" ? <p className="mt-2 font-medium">{draft.subject}</p> : null}
                <p className="mt-2 whitespace-pre-wrap">{draft.body.replaceAll("{first_name}", "Alex").replaceAll("{course}", "BA Marketing").replaceAll("{survey_link}", "survey.bucks.ac.uk/r/example").replaceAll("{resume_at}", "the saved question")}</p>
              </div>
            </div>
          )}
          <SheetFooter>
            <Button variant="ghost" onClick={() => setOpenId(null)}>Close</Button>
            {locked || open?.channel === "Phone" ? null : <Button onClick={saveDraft}>Save draft</Button>}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
