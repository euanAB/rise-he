import { cn } from "@/lib/utils"

type Tone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "primary"

const toneClasses: Record<Tone, string> = {
  success:
    "bg-success/10 text-success border-success/20 dark:bg-success/15",
  warning:
    "bg-warning/15 text-warning-foreground border-warning/30 dark:text-warning dark:bg-warning/15",
  danger:
    "bg-destructive/10 text-destructive border-destructive/25 dark:bg-destructive/20",
  info: "bg-info/10 text-info border-info/25 dark:bg-info/15",
  neutral:
    "bg-muted text-muted-foreground border-border",
  primary:
    "bg-primary/10 text-primary border-primary/20 dark:bg-primary/15",
}

const dotClasses: Record<Tone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-destructive",
  info: "bg-info",
  neutral: "bg-muted-foreground/60",
  primary: "bg-primary",
}

export function StatusBadge({
  tone = "neutral",
  children,
  dot = true,
  className,
}: {
  tone?: Tone
  children: React.ReactNode
  dot?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium tracking-tight",
        toneClasses[tone],
        className,
      )}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            dotClasses[tone],
          )}
          aria-hidden
        />
      )}
      {children}
    </span>
  )
}

// Single source of truth for mapping spec status strings → tone
export function statusTone(status: string): Tone {
  const s = status.toLowerCase()
  if (
    [
      "paid",
      "enrolled",
      "completed",
      "accepted",
      "verified",
      "active",
      "teaching",
      "approved",
    ].includes(s)
  )
    return "success"
  if (
    [
      "pending",
      "enrolling",
      "filling",
      "review",
      "interested",
      "invited",
    ].includes(s)
  )
    return "info"
  if (
    [
      "at risk",
      "warning",
      "partial",
      "pending educator",
      "expiring",
      "draft",
    ].includes(s)
  )
    return "warning"
  if (
    [
      "overdue",
      "expired",
      "blocked",
      "cancelled",
      "lost",
      "rejected",
      "failed",
    ].includes(s)
  )
    return "danger"
  return "neutral"
}
