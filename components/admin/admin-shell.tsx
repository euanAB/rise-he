"use client"

/**
 * Drop-in admin chrome matching Pulse layout (sidebar + topbar + main).
 * No Pulse phone / permissions / search wiring — swap navItems + brand for your app.
 */

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type AdminNavItem = {
  href: string
  label: string
  icon?: LucideIcon
}

const DEFAULT_NAV: AdminNavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/people", label: "People", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
]

export function AdminShell({
  children,
  brand = "Your Product",
  navItems = DEFAULT_NAV,
  userName = "Admin",
  userSubtitle = "Staff",
}: {
  children: React.ReactNode
  brand?: string
  navItems?: AdminNavItem[]
  userName?: string
  userSubtitle?: string
}) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen min-h-[100dvh] bg-background">
      <aside className="hidden w-64 shrink-0 border-r bg-sidebar lg:flex lg:flex-col">
        <Link
          href={navItems[0]?.href ?? "/admin"}
          className="flex items-center gap-2.5 border-b border-sidebar-border px-4 py-3 text-left transition-colors hover:bg-sidebar-accent"
        >
          <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
            {brand}
          </span>
        </Link>

        <nav className="flex-1 overflow-y-auto px-2 py-3">
          <p className="px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Operations
          </p>
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon ?? LayoutDashboard
              const active =
                item.href === navItems[0]?.href
                  ? pathname === item.href
                  : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <div className="flex items-center gap-2.5 rounded-md px-2 py-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {userName
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "?"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-sidebar-foreground">{userName}</p>
              <p className="truncate text-xs text-muted-foreground">{userSubtitle}</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground lg:hidden">{brand}</p>
            <p className="hidden text-sm text-muted-foreground lg:block">Search, shortcuts and alerts live here.</p>
          </div>
        </header>
        <main className="min-w-0 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
