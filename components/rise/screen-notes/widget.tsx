"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { captureSelection } from "@/components/rise/screen-notes/capture"
import { databasePrompt } from "@/lib/screen-notes/prompt"

type NoteRow = {
  id: string
  createdAt: string
  author: string
  comment: string
  path: string
  title: string | null
  zohoSyncedAt: string | null
  hasScreen: boolean
}

const RECORD = /^\/settings\/feedback\/([0-9a-f-]{36})$/i

type NoteList = {
  connected: boolean
  reason?: "missing" | "unreachable"
  notes: NoteRow[]
}

type Box = { left: number; top: number; width: number; height: number }

const CHANGED = "rise-notes-changed"

function ink() {
  const probe = document.createElement("span")
  probe.style.color = "var(--primary)"
  document.body.appendChild(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color || "canvastext"
}

async function loadNotes(): Promise<NoteList> {
  const response = await fetch("/api/screen-notes", { cache: "no-store" })
  if (!response.ok) return { connected: false, reason: "unreachable", notes: [] }
  return response.json() as Promise<NoteList>
}

function ConnectPrompt({ reason }: { reason: "missing" | "unreachable" }) {
  return (
    <div className="rh-banner rh-banner--warning" data-note-ui="true">
      <span className="rh-banner__mark">!</span>
      <div>
        <strong>Database not connected.</strong> {databasePrompt(reason)}
      </div>
    </div>
  )
}

function NoteRecord({ note, busy, onDelete }: { note: NoteRow; busy: boolean; onDelete: () => void }) {
  const address = /^https?:\/\//i.test(note.path) ? (
    <a href={note.path} style={{ wordBreak: "break-all" }}>
      {note.path}
    </a>
  ) : (
    <p style={{ margin: 0, wordBreak: "break-all" }}>{note.path}</p>
  )
  return (
    <div className="rh-stack" style={{ gap: 16 }}>
      <div className="split">
        <Link href="/settings/feedback" className="rh-btn rh-btn--ghost rh-btn--sm">
          Back
        </Link>
        <button type="button" className="rh-btn rh-btn--ghost rh-btn--sm" disabled={busy} onClick={onDelete}>
          {busy ? "Deleting…" : "Delete"}
        </button>
      </div>
      <div className="rh-stack" style={{ gap: 4 }}>
        <p className="rh-label-sm" style={{ margin: 0 }}>Request ID</p>
        <p style={{ margin: 0, fontFamily: "var(--font-mono, ui-monospace, monospace)" }}>{note.id}</p>
      </div>
      <div className="rh-stack" style={{ gap: 4 }}>
        <p className="rh-label-sm" style={{ margin: 0 }}>URL</p>
        {address}
      </div>
      <div className="rh-stack" style={{ gap: 4 }}>
        <p className="rh-label-sm" style={{ margin: 0 }}>Feedback</p>
        <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{note.comment}</p>
      </div>
      <div className="rh-stack" style={{ gap: 6 }}>
        <p className="rh-label-sm" style={{ margin: 0 }}>Snippet</p>
        <img className="note-record" src={`/api/screen-notes/${note.id}/image`} alt="" />
      </div>
      {note.hasScreen ? (
        <div className="rh-stack" style={{ gap: 6 }}>
          <p className="rh-label-sm" style={{ margin: 0 }}>Screen</p>
          <img className="note-record" src={`/api/screen-notes/${note.id}/screen`} alt="" />
        </div>
      ) : null}
    </div>
  )
}

function FeedbackList({ mount }: { mount: HTMLElement }) {
  const pathname = usePathname()
  const router = useRouter()
  const openId = pathname.match(RECORD)?.[1] ?? null
  const [list, setList] = useState<NoteList | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const refresh = useCallback(() => {
    void loadNotes().then(setList)
  }, [])

  useEffect(() => {
    refresh()
    window.addEventListener(CHANGED, refresh)
    return () => window.removeEventListener(CHANGED, refresh)
  }, [refresh])

  async function remove(id: string) {
    setBusy(id)
    const response = await fetch(`/api/screen-notes?id=${id}`, { method: "DELETE" })
    setBusy(null)
    if (!response.ok) return
    refresh()
    router.push("/settings/feedback")
  }

  const open = openId ? list?.notes.find((note) => note.id === openId) : undefined
  const body = !list ? (
    <p className="rh-label-sm">Loading notes…</p>
  ) : !list.connected ? (
    <ConnectPrompt reason={list.reason ?? "missing"} />
  ) : openId ? (
    open ? (
      <NoteRecord note={open} busy={busy === open.id} onDelete={() => void remove(open.id)} />
    ) : (
      <div className="rh-stack" style={{ gap: 12 }}>
        <Link href="/settings/feedback" className="rh-btn rh-btn--ghost rh-btn--sm">
          Back
        </Link>
        <p className="rh-label-sm">This request is not in the list.</p>
      </div>
    )
  ) : list.notes.length === 0 ? (
    <p className="rh-label-sm">No notes yet. Use Note in the header to leave one.</p>
  ) : (
    <div className="rh-table-wrap">
      <table className="rh-table">
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Screenshot</th>
            <th>When</th>
          </tr>
        </thead>
        <tbody>
          {list.notes.map((note) => (
            <tr key={note.id} className="note-row" onClick={() => router.push(`/settings/feedback/${note.id}`)}>
              <td>
                <Link
                  href={`/settings/feedback/${note.id}`}
                  style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                  onClick={(event) => event.stopPropagation()}
                >
                  {note.id}
                </Link>
              </td>
              <td>
                <img className="note-thumb" src={`/api/screen-notes/${note.id}/image`} alt="" />
              </td>
              <td>{new Date(note.createdAt).toLocaleString("en-GB")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return createPortal(body, mount)
}

export function ScreenNotes() {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const [mount, setMount] = useState<HTMLElement | null>(null)
  const [capturing, setCapturing] = useState(false)
  const [draft, setDraft] = useState<Box | null>(null)
  const [picture, setPicture] = useState<string | null>(null)
  const [screenShot, setScreenShot] = useState<string | null>(null)
  const [pageUrl, setPageUrl] = useState("")
  const [comment, setComment] = useState("")
  const [message, setMessage] = useState("")
  const [saving, setSaving] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  const [top, setTop] = useState(64)
  const origin = useRef<Box | null>(null)
  const drawRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)

  const refreshCount = useCallback(() => {
    void loadNotes().then((list) => setCount(list.connected ? list.notes.length : null))
  }, [])

  useEffect(() => {
    refreshCount()
    const place = () => {
      const right = document.querySelector(".topbar__right")
      if (right && !right.querySelector("[data-note-slot]")) {
        const holder = document.createElement("span")
        holder.dataset.noteSlot = "true"
        holder.dataset.noteUi = "true"
        right.insertBefore(holder, right.firstChild)
      }
      const nextSlot = document.querySelector<HTMLElement>("[data-note-slot]")
      const nextMount = document.getElementById("feedback-notes")
      const bar = document.querySelector(".rh-topbar")
      setSlot((current) => (current === nextSlot ? current : nextSlot))
      setMount((current) => (current === nextMount ? current : nextMount))
      if (bar) {
        const nextTop = Math.round(bar.getBoundingClientRect().bottom)
        setTop((current) => (current === nextTop ? current : nextTop))
      }
    }
    place()
    const observer = new MutationObserver(place)
    observer.observe(document.body, { childList: true, subtree: true })
    window.addEventListener(CHANGED, refreshCount)
    return () => {
      observer.disconnect()
      window.removeEventListener(CHANGED, refreshCount)
    }
  }, [refreshCount])

  const cancel = useCallback(() => {
    setCapturing(false)
    setDraft(null)
    setPicture(null)
    setScreenShot(null)
    setPageUrl("")
    setComment("")
    setMessage("")
    origin.current = null
  }, [])

  useEffect(() => {
    if (!capturing && !picture) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") cancel()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [cancel, capturing, picture])

  async function finish(box: Box) {
    setCapturing(false)
    setDraft(null)
    if (box.width < 16 || box.height < 16) return
    try {
      const shot = await captureSelection(box)
      setScreenShot(shot.screen)
      setPicture(shot.snippet)
      setPageUrl(window.location.href)
    } catch {
      setMessage("The picture could not be taken. Try the selection again.")
    }
  }

  function drawTo(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = drawRef.current
    if (!canvas) return
    const context = canvas.getContext("2d")
    if (!context) return
    const bounds = canvas.getBoundingClientRect()
    const point = {
      x: ((event.clientX - bounds.left) * canvas.width) / bounds.width,
      y: ((event.clientY - bounds.top) * canvas.height) / bounds.height,
    }
    if (!drawing.current || !origin.current) {
      origin.current = { left: point.x, top: point.y, width: 0, height: 0 }
      return
    }
    context.strokeStyle = ink()
    context.lineWidth = 3
    context.lineCap = "round"
    context.beginPath()
    context.moveTo(origin.current.left, origin.current.top)
    context.lineTo(point.x, point.y)
    context.stroke()
    origin.current = { left: point.x, top: point.y, width: 0, height: 0 }
  }

  async function save() {
    if (!picture || !screenShot || !pageUrl || !comment.trim()) {
      setMessage("Add the feedback.")
      return
    }
    const inkCanvas = drawRef.current
    const base = new Image()
    const flattened = await new Promise<string>((resolve, reject) => {
      base.onload = () => {
        const canvas = document.createElement("canvas")
        canvas.width = base.naturalWidth
        canvas.height = base.naturalHeight
        const context = canvas.getContext("2d")
        if (!context) {
          reject(new Error("crop"))
          return
        }
        context.drawImage(base, 0, 0)
        if (inkCanvas) context.drawImage(inkCanvas, 0, 0)
        resolve(canvas.toDataURL("image/png"))
      }
      base.onerror = () => reject(new Error("crop"))
      base.src = picture
    }).catch(() => null)
    if (!flattened) {
      setMessage("The picture could not be saved.")
      return
    }
    setSaving(true)
    setMessage("")
    const response = await fetch("/api/screen-notes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        comment: comment.trim(),
        path: pageUrl,
        title: document.querySelector(".topbar__title h1")?.textContent?.trim() || document.title,
        image: flattened,
        screen: screenShot,
      }),
    })
    const body = (await response.json().catch(() => null)) as { zoho?: string; zohoReason?: string; reason?: "missing" | "unreachable"; error?: string } | null
    setSaving(false)
    if (response.status === 503 && body?.reason) {
      setMessage(databasePrompt(body.reason))
      return
    }
    if (!response.ok) {
      setMessage(body?.error || "The note could not be saved.")
      return
    }
    window.dispatchEvent(new Event(CHANGED))
    setPicture(null)
    setScreenShot(null)
    setPageUrl("")
    setComment("")
    setMessage(body?.zoho === "synced" ? "Saved, and added to Zoho Analytics." : `Saved here. ${body?.zohoReason || "Zoho Analytics did not receive it."}`)
  }

  const button = (
    <span data-note-ui="true" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <button
        type="button"
        className="note-btn"
        aria-pressed={capturing}
        onClick={() => (capturing || picture ? cancel() : setCapturing(true))}
      >
        {capturing ? "Cancel" : "Note"}
      </button>
      {count != null ? (
        <Link href="/settings/feedback" className="note-count" aria-label={`${count} notes in Settings`}>
          {count}
        </Link>
      ) : null}
    </span>
  )

  return (
    <>
      <style>{`
        .note-btn, .note-count { display: inline-flex; align-items: center; height: 36px; border: 1px solid var(--border-strong); border-radius: var(--radius-full); background: var(--surface); color: var(--foreground); font: 500 14px/20px var(--font-sans); cursor: pointer; text-decoration: none; }
        .note-btn { padding: 0 12px; }
        .note-btn[aria-pressed="true"] { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }
        .note-btn:hover, .note-count:hover { background: var(--surface-muted); }
        .note-count { min-width: 36px; justify-content: center; padding: 0 8px; }
        .note-layer { position: fixed; right: 0; bottom: 0; left: 0; z-index: 120; cursor: crosshair; background: color-mix(in srgb, var(--foreground) 18%, transparent); }
        .note-box { position: fixed; border: 2px solid var(--primary); background: color-mix(in srgb, var(--primary) 12%, transparent); pointer-events: none; }
        .note-hint { position: fixed; z-index: 121; left: 50%; transform: translateX(-50%); padding: 6px 12px; border-radius: var(--radius-full); background: var(--surface); border: 1px solid var(--border); font: 500 13px/18px var(--font-sans); }
        .note-dialog { position: fixed; z-index: 130; inset: 0; display: grid; place-items: center; background: color-mix(in srgb, var(--foreground) 28%, transparent); padding: 24px; }
        .note-card { width: min(880px, 100%); max-height: min(80dvh, 720px); overflow: auto; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 16px; display: flex; flex-direction: column; gap: 12px; }
        .note-row { cursor: pointer; }
        .note-thumb { display: block; height: 48px; width: auto; max-width: 120px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border); background: var(--surface); }
        .note-shot, .note-record { display: block; width: 100%; height: auto; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); }
        .note-url { margin: 0; word-break: break-all; }
        .note-stage { position: relative; width: fit-content; max-width: 100%; }
        .note-stage img, .note-stage canvas { display: block; max-width: 100%; height: auto; border-radius: 8px; }
        .note-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: crosshair; }
        .note-card label { display: flex; flex-direction: column; gap: 4px; font: 500 13px/18px var(--font-sans); }
        .note-card input, .note-card textarea { width: 100%; border: 1px solid var(--border-strong); border-radius: var(--radius-md); background: var(--background); color: var(--foreground); font: 400 14px/20px var(--font-sans); padding: 8px 10px; }
        .note-actions { display: flex; justify-content: flex-end; gap: 8px; }
      `}</style>
      {slot ? createPortal(button, slot) : null}
      {mount ? <FeedbackList mount={mount} /> : null}
      {message && !picture ? (
        <div className="note-hint" data-note-ui="true" style={{ top: top + 12 }}>
          {message}
          <button type="button" className="rh-btn rh-btn--ghost rh-btn--sm" onClick={() => setMessage("")}>
            Close
          </button>
        </div>
      ) : null}
      {capturing ? (
        <div
          className="note-layer"
          data-note-ui="true"
          style={{ top }}
          onPointerDown={(event) => {
            const start = { left: event.clientX, top: event.clientY, width: 0, height: 0 }
            origin.current = start
            setDraft(start)
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            const start = origin.current
            if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return
            setDraft({
              left: Math.min(start.left, event.clientX),
              top: Math.min(start.top, event.clientY),
              width: Math.abs(event.clientX - start.left),
              height: Math.abs(event.clientY - start.top),
            })
          }}
          onPointerUp={(event) => {
            const start = origin.current
            origin.current = null
            if (!start) return
            void finish({
              left: Math.min(start.left, event.clientX),
              top: Math.min(start.top, event.clientY),
              width: Math.abs(event.clientX - start.left),
              height: Math.abs(event.clientY - start.top),
            })
          }}
        >
          <p className="note-hint" style={{ top: top + 12 }}>
            Drag to select an area. Escape cancels.
          </p>
          {draft && draft.width > 0 ? <div className="note-box" style={draft} /> : null}
        </div>
      ) : null}
      {picture ? (
        <div className="note-dialog" data-note-ui="true" role="dialog" aria-modal="true" aria-labelledby="note-title">
          <form
            className="note-card"
            onSubmit={(event) => {
              event.preventDefault()
              void save()
            }}
          >
            <h2 id="note-title" style={{ margin: 0, font: "600 18px/24px var(--font-sans)" }}>
              Leave a note
            </h2>
            <p className="rh-label-sm" style={{ margin: 0 }}>URL</p>
            <p className="note-url">{pageUrl}</p>
            <p className="rh-label-sm" style={{ margin: 0 }}>Screen</p>
            {screenShot ? <img className="note-shot" src={screenShot} alt="Current screen" /> : null}
            <p className="rh-label-sm" style={{ margin: 0 }}>Snippet</p>
            <div className="note-stage">
              <img
                src={picture}
                alt="Selected area"
                onLoad={(event) => {
                  const canvas = drawRef.current
                  if (!canvas) return
                  canvas.width = event.currentTarget.naturalWidth
                  canvas.height = event.currentTarget.naturalHeight
                }}
              />
              <canvas
                ref={drawRef}
                width={640}
                height={360}
                aria-label="Draw on the picture"
                onPointerDown={(event) => {
                  drawing.current = true
                  origin.current = null
                  drawTo(event)
                }}
                onPointerMove={(event) => {
                  if (drawing.current) drawTo(event)
                }}
                onPointerUp={() => {
                  drawing.current = false
                }}
              />
            </div>
            <label>
              Feedback
              <textarea value={comment} onChange={(event) => setComment(event.target.value)} rows={3} maxLength={2000} required />
            </label>
            {message ? <p className="rh-label-sm" style={{ margin: 0 }}>{message}</p> : null}
            <div className="note-actions">
              <button type="button" className="rh-btn rh-btn--ghost" onClick={cancel}>
                Cancel
              </button>
              <button type="submit" className="rh-btn rh-btn--primary" disabled={saving}>
                {saving ? "Saving…" : "Save note"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  )
}
