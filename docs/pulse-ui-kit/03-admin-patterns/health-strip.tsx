import { Building2, CalendarDays, GraduationCap, ShieldCheck, Users, type LucideIcon } from "lucide-react"

export type HealthStripItem = {
  icon?: LucideIcon
  label: string
  value: string
}

const DEFAULT_ICONS = [Users, GraduationCap, Building2, CalendarDays, ShieldCheck]

/**
 * Decoupled Pulse health strip — pass plain items instead of Pulse dashboard types.
 */
export function HealthStrip({ items }: { items: HealthStripItem[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {items.map((item, i) => {
        const Icon = item.icon ?? DEFAULT_ICONS[i % DEFAULT_ICONS.length]
        return (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-lg border bg-card px-3 py-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className="truncate text-sm font-semibold text-foreground">{item.value}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
