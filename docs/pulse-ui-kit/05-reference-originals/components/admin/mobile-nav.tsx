"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Activity,
  Workflow,
  Users,
  GraduationCap,
  CalendarRange,
  BookOpen,
  MapPin,
  FileText,
  Wallet,
  BarChart3,
  Settings,
  PhoneCall,
  UserCircle,
  Menu,
  Bell,
  X,
  AppWindow,
  Globe,
  Video,
  ListTodo,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ADMIN_NAV, filterAdminNav, hasPermission } from "@/lib/auth/admin-nav"
import { usePermissions } from "@/components/auth/permissions-provider"
import { getActiveSession } from "@/lib/auth/active-session"
import { PortalUserMenu } from "@/components/shared/portal-user-menu"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

const ICONS = {
  "/admin": LayoutDashboard,
  "/admin/apps": AppWindow,
  "/admin/activity": Activity,
  "/admin/communications": PhoneCall,
  "/admin/notifications": Bell,
  "/admin/pipeline": Workflow,
  "/admin/students": Users,
  "/admin/waitlist": ListTodo,
  "/admin/educators": GraduationCap,
  "/admin/classes": CalendarRange,
  "/admin/courses": BookOpen,
  "/admin/recordings": Video,
  "/admin/locations": MapPin,
  "/admin/website": Globe,
  "/admin/proposals": FileText,
  "/admin/finance": Wallet,
  "/admin/reports": BarChart3,
  "/admin/settings": Settings,
} as const

const MOBILE_TABS = [
  { href: "/admin", label: "Home", icon: LayoutDashboard, permission: "access_portal" as const },
  { href: "/admin/students", label: "Students", icon: Users, permission: "view_records" as const },
  { href: "/admin/pipeline", label: "Pipeline", icon: Workflow, permission: "view_records" as const },
  { href: "/admin/finance", label: "Finance", icon: Wallet, permission: "manage_finance" as const },
]

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href)
}

/** id of the hidden checkbox that drives the mobile drawer via the CSS-only
 * "checkbox hack". Using a native <label htmlFor> + checkbox means iOS Safari
 * toggles the menu itself — no React onClick / hydration required, which is the
 * only thing that reliably works on a real iPhone. */
export const MOBILE_NAV_TOGGLE_ID = "admin-mobile-nav-toggle"

export function clearStuckInteractionLocks() {
  document.body.style.removeProperty("pointer-events")
  document.documentElement.style.removeProperty("pointer-events")
  document.body.removeAttribute("data-scroll-locked")
  document.documentElement.removeAttribute("data-scroll-locked")
}

/** Programmatically close the drawer (used by nav links on client-side nav). */
export function closeMobileNav() {
  if (typeof document === "undefined") return
  const toggle = document.getElementById(MOBILE_NAV_TOGGLE_ID)
  if (toggle instanceof HTMLInputElement) toggle.checked = false
  document.body.style.removeProperty("overflow")
}

export function MobileNavTrigger() {
  return (
    <label
      htmlFor={MOBILE_NAV_TOGGLE_ID}
      role="button"
      tabIndex={0}
      className={cn(
        "relative z-[60] inline-flex h-11 w-11 shrink-0 cursor-pointer select-none items-center justify-center rounded-md text-foreground",
        "active:bg-muted lg:hidden",
        "[touch-action:manipulation] [-webkit-tap-highlight-color:transparent]",
      )}
      style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
      aria-label="Open navigation menu"
      aria-controls="admin-mobile-nav-drawer"
      data-mobile-menu-button
    >
      <Menu className="h-5 w-5" aria-hidden />
    </label>
  )
}

export function MobileNavDrawer({ children }: { children: React.ReactNode }) {
  return (
    <>
      <input
        type="checkbox"
        id={MOBILE_NAV_TOGGLE_ID}
        className="peer sr-only"
        aria-hidden="true"
        tabIndex={-1}
        onChange={(event) => {
          const open = event.currentTarget.checked
          if (open) clearStuckInteractionLocks()
          document.body.style.overflow = open ? "hidden" : ""
        }}
      />
      {/* Backdrop — also a label so a tap anywhere outside closes the drawer. */}
      <label
        htmlFor={MOBILE_NAV_TOGGLE_ID}
        aria-label="Close navigation menu"
        className={cn(
          "fixed inset-0 z-[200] hidden bg-black/50 peer-checked:block lg:!hidden",
          "[touch-action:manipulation] [-webkit-tap-highlight-color:transparent]",
        )}
        style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
      />
      <aside
        id="admin-mobile-nav-drawer"
        className={cn(
          "fixed left-0 top-0 z-[201] flex w-72 max-w-[85vw] flex-col border-r bg-background shadow-xl",
          "h-[100dvh] max-h-[100dvh] min-h-[100dvh]",
          "pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]",
          "-translate-x-full transition-transform duration-200 ease-out peer-checked:translate-x-0",
          "lg:hidden",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Admin navigation"
      >
        {children}
      </aside>
    </>
  )
}

export function MobileNavPanel({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const permissions = usePermissions()
  const items = filterAdminNav(ADMIN_NAV, permissions)
  const session = getActiveSession()
  const name = session ? `${session.firstName} ${session.lastName}`.trim() || "Staff" : "Staff"
  const initials = session
    ? `${session.firstName[0] ?? ""}${session.lastName[0] ?? ""}`.toUpperCase() || "?"
    : "?"
  const subtitle = session?.jobTitle?.trim() || "Admin"
  const canSettings = hasPermission(permissions, "manage_settings")

  const close = () => {
    closeMobileNav()
    onNavigate?.()
  }

  return (
    <>
      <div className="flex items-center justify-between border-b px-4 py-3">
        <p className="text-sm font-semibold">SBD Academy</p>
        <label
          htmlFor={MOBILE_NAV_TOGGLE_ID}
          role="button"
          tabIndex={0}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md hover:bg-muted [touch-action:manipulation] [-webkit-tap-highlight-color:transparent]"
          style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
        >
          <X className="h-5 w-5" aria-hidden />
        </label>
      </div>

      <nav className="flex-1 overflow-y-auto overscroll-contain px-2 py-3">
        <ul className="space-y-0.5">
          {items.map((item) => {
            const Icon = ICONS[item.href as keyof typeof ICONS] ?? LayoutDashboard
            const active =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className={cn(
                    "flex items-center gap-2.5 rounded-md px-2 py-2.5 text-sm font-medium",
                    "[touch-action:manipulation] [-webkit-tap-highlight-color:transparent]",
                    active ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t p-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]">
        <PortalUserMenu
          name={name}
          subtitle={subtitle}
          initials={initials}
          photoUrl={session?.photoUrl}
          avatarHue={session?.avatarHue ?? 220}
          allowMfaSetup
        >
          <DropdownMenuItem asChild>
            <Link href="/admin/account" onClick={close}>
              <UserCircle className="h-4 w-4" />
              My account
            </Link>
          </DropdownMenuItem>
          {canSettings && (
            <DropdownMenuItem asChild>
              <Link href="/admin/settings" onClick={close}>
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
          )}
        </PortalUserMenu>
      </div>
    </>
  )
}

export function MobileBottomBar({ showMenu = true }: { showMenu?: boolean }) {
  const pathname = usePathname()
  const permissions = usePermissions()
  const tabs = MOBILE_TABS.filter((t) => permissions.has(t.permission))
  if (tabs.length === 0) return null

  const cols = Math.min(tabs.length + (showMenu ? 1 : 0), 5)

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 transform-gpu border-t bg-background pb-[env(safe-area-inset-bottom,0px)] lg:hidden">
      <ul
        className="grid"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {tabs.map((t) => {
          const Icon = t.icon
          const active = isActive(pathname, t.href)
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium",
                  "[touch-action:manipulation] [-webkit-tap-highlight-color:transparent]",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {t.label}
              </Link>
            </li>
          )
        })}
        {showMenu ? (
          <li>
            <label
              htmlFor={MOBILE_NAV_TOGGLE_ID}
              role="button"
              tabIndex={0}
              className={cn(
                "flex w-full cursor-pointer select-none flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-muted-foreground",
                "[touch-action:manipulation] [-webkit-tap-highlight-color:transparent]",
              )}
              style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
              aria-label="Open navigation menu"
              data-mobile-menu-button
            >
              <Menu className="h-5 w-5" />
              Menu
            </label>
          </li>
        ) : null}
      </ul>
    </nav>
  )
}
