"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import type { BufferState, Rag } from "@/lib/demo/data"

export function Workspace({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8", className)}>{children}</div>
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <section className={cn("rounded-xl border bg-card", className)}>
      {title || action ? (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b px-4 py-3">
          <div className="min-w-0">
            {title ? <h2 className="text-sm font-semibold">{title}</h2> : null}
            {subtitle ? <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p> : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  )
}

const ragClass: Record<Rag, string> = {
  red: "bg-destructive/12 text-destructive",
  amber: "bg-warning/25 text-warning-foreground",
  green: "bg-success/15 text-success",
  none: "bg-muted text-muted-foreground",
}

const ragLabel: Record<Rag, string> = {
  red: "Red",
  amber: "Amber",
  green: "Green",
  none: "Not answered",
}

export function RagBadge({ rag, label }: { rag: Rag; label?: string }) {
  return (
    <span className={cn("inline-flex rounded-md px-1.5 py-0.5 text-[11px] font-medium", ragClass[rag])}>
      {label ?? ragLabel[rag]}
    </span>
  )
}

const bufferCopy: Record<BufferState, string> = {
  overdue: "Overdue",
  risk: "At risk",
  track: "On track",
  done: "Window clear",
  verify: "Needs verification",
}

export function BufferBadge({ state, days }: { state: BufferState; days: number | null }) {
  const tone = state === "overdue" ? "red" : state === "risk" || state === "verify" ? "amber" : state === "done" ? "green" : "none"
  const extra = days && days > 0 ? ` · ${days}d` : ""
  return <RagBadge rag={tone === "none" ? "none" : tone} label={`${bufferCopy[state]}${extra}`} />
}

export function LightPair({ tef, uni }: { tef: Rag; uni: Rag }) {
  return (
    <span className="inline-flex gap-1">
      <RagBadge rag={tef} label={`TEF ${ragLabel[tef]}`} />
      <RagBadge rag={uni} label={`League table ${ragLabel[uni]}`} />
    </span>
  )
}

export function StatusPill({ status }: { status: string }) {
  const rag: Rag =
    status === "Live" || status === "Completed" || status === "Active" || status === "Paid" || status === "Validated"
      ? "green"
      : status === "In review" || status === "Invited" || status === "Draft" || status === "Due 1 Dec"
        ? "amber"
        : status === "Locked" || status === "Deactivated"
          ? "red"
          : "none"
  return <RagBadge rag={rag} label={status} />
}

export function ProgressCell({ value }: { value: number }) {
  return (
    <span className="flex min-w-28 items-center gap-2">
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
        <span className="block h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
      </span>
      <span className="w-9 text-right font-mono text-[11px] text-muted-foreground">{value}%</span>
    </span>
  )
}

export function Banner({ children, tone = "info" }: { children: React.ReactNode; tone?: "info" | "warning" }) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-lg border px-3 py-2.5 text-sm",
        tone === "warning" ? "border-warning/40 bg-warning/10" : "border-info/30 bg-info/8",
      )}
    >
      <span className="mt-0.5 font-semibold">{tone === "warning" ? "!" : "i"}</span>
      <div className="min-w-0 text-pretty">{children}</div>
    </div>
  )
}

export function Muted({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-muted-foreground">{children}</p>
}

export function demoToast(title: string) {
  toast(title, { description: "Example workspace. Nothing was sent or saved to a graduate." })
}

export function ConfirmNothing({
  label,
  title,
  detail,
  confirm = "Confirm",
  variant = "default",
  size = "sm",
}: {
  label: string
  title: string
  detail: string
  confirm?: string
  variant?: "default" | "outline" | "secondary" | "ghost"
  size?: "sm" | "default"
}) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size}>
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{detail}</DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">This stops before anything leaves the workspace. Consent would be checked again on a live send.</p>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setOpen(false)
              demoToast("Nothing was sent")
            }}
          >
            {confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}

export const controlClass =
  "h-9 rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function GraduateLink({ id, name }: { id: string; name: string }) {
  return (
    <Link href={`/graduates/${id}`} className="font-medium text-primary hover:underline">
      {name}
    </Link>
  )
}
