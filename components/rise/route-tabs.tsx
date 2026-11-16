import Link from "next/link"
import { cn } from "@/lib/utils"

export function RouteTabs({
  tabs,
  current,
  label = "Sections",
}: {
  tabs: { href: string; label: string }[]
  current: string
  label?: string
}) {
  return (
    <nav className="flex gap-1 overflow-x-auto border-b" aria-label={label}>
      {tabs.map((tab) => {
        const active = current === tab.href.split("?")[0]
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "shrink-0 border-b-2 px-3 py-2 text-sm",
              active ? "border-primary font-medium" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
