import { ChevronRight } from "lucide-react"
import Link from "next/link"

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  primaryAction,
  secondaryActions,
  meta,
  leading,
}: {
  title: string
  subtitle?: string
  breadcrumbs?: { label: string; href?: string }[]
  primaryAction?: React.ReactNode
  secondaryActions?: React.ReactNode
  meta?: React.ReactNode
  leading?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 border-b bg-background/40 px-4 pb-4 pt-4 sm:px-6 lg:px-8">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1 text-xs text-muted-foreground">
          {breadcrumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1">
              {c.href ? (
                <Link
                  href={c.href}
                  className="hover:text-foreground transition-colors"
                >
                  {c.label}
                </Link>
              ) : (
                <span>{c.label}</span>
              )}
              {i < breadcrumbs.length - 1 && (
                <ChevronRight className="h-3 w-3" />
              )}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          {leading}
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                {title}
              </h1>
              {meta}
            </div>
            {subtitle && (
              <p className="text-pretty text-sm text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {secondaryActions}
          {primaryAction}
        </div>
      </div>
    </div>
  )
}
