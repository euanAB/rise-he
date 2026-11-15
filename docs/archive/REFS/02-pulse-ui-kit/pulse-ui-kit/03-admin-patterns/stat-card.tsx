import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Sparkline } from "./sparkline"

type Tone = "primary" | "success" | "warning" | "danger" | "info" | "neutral"

const toneToColor: Record<Tone, string> = {
  primary: "var(--chart-1)",
  success: "var(--chart-2)",
  warning: "var(--chart-3)",
  danger: "var(--chart-4)",
  info: "var(--chart-5)",
  neutral: "var(--muted-foreground)",
}

export function StatCard({
  label,
  value,
  delta,
  deltaLabel,
  series,
  tone = "primary",
  href,
  className,
}: {
  label: string
  value: string
  delta?: number
  deltaLabel?: string
  series?: number[]
  tone?: Tone
  href?: string
  className?: string
}) {
  const isPositive = (delta ?? 0) >= 0
  // For "outstanding" / "tasks" style metrics caller passes negative deltas which are good news.
  // We treat sign purely visually here; semantics handled at call site by the colour choice.
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium tracking-tight text-muted-foreground">
          {label}
        </p>
        {typeof delta === "number" && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-medium tabular-nums",
              isPositive
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive",
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {Math.abs(delta)}
            {Number.isInteger(delta) ? "" : "%"}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className="font-mono text-2xl font-semibold leading-none tracking-tight tabular-nums">
          {value}
        </p>
      </div>
      {series && (
        <div className="mt-3">
          <Sparkline data={series} color={toneToColor[tone]} height={32} />
        </div>
      )}
      {deltaLabel && (
        <p className="mt-2 text-[11px] text-muted-foreground">{deltaLabel}</p>
      )}
    </>
  )

  const cardClass = cn(
    "group relative overflow-hidden rounded-xl border bg-card p-4 transition-colors hover:border-primary/30",
    href && "cursor-pointer hover:bg-muted/30",
    className,
  )

  if (href) {
    return (
      <Link href={href} className={cardClass}>
        {inner}
      </Link>
    )
  }

  return <div className={cardClass}>{inner}</div>
}
