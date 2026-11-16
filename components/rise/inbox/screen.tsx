"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduateLink, LightPair, ProgressCell, Workspace, demoToast } from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { THREADS, graduateById, type Thread, type ThreadMessage } from "@/lib/demo/data"

export function InboxScreen({ threadId }: { threadId: string | null }) {
  const [threads, setThreads] = useState<Thread[]>(THREADS)
  const [filter, setFilter] = useState("All")
  const [draft, setDraft] = useState("")
  const visible = useMemo(
    () => threads.filter((thread) => filter === "All" || (filter === "Unread" ? thread.unread : thread.channel === filter)),
    [threads, filter],
  )
  const current = threads.find((thread) => thread.id === threadId) ?? null
  const graduate = current ? graduateById(current.graduateId) : null

  function send() {
    const text = draft.trim()
    if (!text || !current) return
    const message: ThreadMessage = { from: "us", who: "Euan M", text, when: "Just now" }
    setThreads((items) => items.map((thread) => thread.id === current.id ? { ...thread, unread: false, messages: [...thread.messages, message] } : thread))
    setDraft("")
    demoToast("Reply logged on the record. Nothing was sent.")
  }

  return (
    <div>
      <PageHeader title="Inbox" subtitle="Replies from 5,000 contacts across the example campaigns. The six conversations on screen are the labelled sample. Automated reminders are not in this list." />
      <Workspace>
        <div className="grid min-h-[560px] overflow-hidden rounded-xl border bg-card lg:grid-cols-[280px_1fr_240px]">
          <div className="border-b lg:border-r lg:border-b-0">
            <div className="flex flex-wrap gap-1 p-3">
              {["All", "Unread", "WhatsApp", "SMS", "Email"].map((item) => (
                <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full px-2.5 py-1 text-xs ${filter === item ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  {item}
                </button>
              ))}
            </div>
            <ul>
              {visible.map((thread) => {
                const person = graduateById(thread.graduateId)
                const last = thread.messages[thread.messages.length - 1]
                const active = current?.id === thread.id
                return (
                  <li key={thread.id}>
                    <Link href={`/inbox/${thread.id}`} aria-current={active ? "page" : undefined} className={`flex w-full gap-2 border-t px-3 py-3 text-left text-sm ${active ? "bg-muted/60" : ""}`}>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{person?.name.slice(0, 1)}</span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2">
                          <span className={thread.unread ? "font-semibold" : "font-medium"}>{person?.name}</span>
                          {thread.unread ? <span className="size-1.5 rounded-full bg-brand-teal" aria-label="Unread" /> : null}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">{thread.channel} · {last?.text}</span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
          {current && graduate ? (
            <>
              <div className="flex min-h-80 flex-col">
                <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
                  <div>
                    <GraduateLink id={graduate.id} name={graduate.name} />
                    <p className="text-xs text-muted-foreground">{current.channel} · {current.channel === "Email" ? graduate.email : graduate.phone}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{current.window}</span>
                </div>
                <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                  {current.messages.map((message, index) => (
                    <div key={`${message.when}-${index}`} className={message.from === "us" ? "ml-8" : "mr-8"}>
                      <p className={`rounded-2xl px-3 py-2 text-sm ${message.from === "us" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{message.text}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">{message.who} · {message.when}{message.from === "us" ? " · logged, not sent" : ""}</p>
                    </div>
                  ))}
                </div>
                <form className="border-t p-3" onSubmit={(event) => { event.preventDefault(); send() }}>
                  <div className="mb-2 flex flex-wrap gap-2">
                    {["Thanks, I'll book that in.", "Can I call you to talk it through?", "Here's your survey link."].map((quick) => (
                      <button key={quick} type="button" className="rounded-full border px-2 py-1 text-xs" onClick={() => setDraft(quick)}>{quick}</button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <textarea aria-label={`Reply to ${graduate.name}`} value={draft} onChange={(event) => setDraft(event.target.value)} rows={2} className="min-w-0 flex-1 rounded-md border bg-background px-3 py-2 text-sm" placeholder={`Reply to ${graduate.name.split(" ")[0]}…`} />
                    <Button type="submit">Log reply</Button>
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground">Logged on the record. A live send would also pause automatic reminders for 48 hours.</p>
                </form>
              </div>
              <aside className="hidden flex-col gap-3 border-l p-4 text-sm lg:flex">
                <p className="font-medium">{graduate.name}</p>
                <p className="text-xs text-muted-foreground">{graduate.course}<br />{graduate.sid}</p>
                <LightPair tef={graduate.rag} uni={graduate.uni} />
                <ProgressCell value={graduate.completion} />
                <p className="text-xs text-muted-foreground">{graduate.next}</p>
                <Button asChild size="sm" variant="outline"><Link href={`/graduates/${graduate.id}`}>Open profile</Link></Button>
              </aside>
            </>
          ) : (
            <p className="p-6 text-sm text-muted-foreground">Choose a conversation. Nothing is sent from this list.</p>
          )}
        </div>
      </Workspace>
    </div>
  )
}
