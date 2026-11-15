"use client"

import Link from "next/link"
import Image from "next/image"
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
  Wallet,
  BarChart3,
  Settings,
  PhoneCall,
  Phone,
  UserCircle,
  Bell,
  AppWindow,
  Globe,
  FileText,
  Video,
  ListTodo,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useCall } from "@/components/admin/comms/call-provider"
import { fmtDuration } from "@/lib/admin/format"
import { SidebarCallControl } from "@/components/admin/comms/sidebar-call-control"
import { ADMIN_NAV, filterAdminNav, hasPermission } from "@/lib/auth/admin-nav"
import { usePermissions } from "@/components/auth/permissions-provider"
import { getActiveSession } from "@/lib/auth/active-session"
import { PortalUserMenu } from "@/components/shared/portal-user-menu"
import {
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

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

function userInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase() || "?"
}

function userDisplayName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim() || "Staff"
}

export function AdminSidebar() {
  const pathname = usePathname()
  const permissions = usePermissions()
  const session = getActiveSession()
  const { togglePanel, call, elapsed } = useCall()
  const onCall = call && (call.phase === "active" || call.phase === "held" || call.phase === "dialing")
  const navItems = filterAdminNav(ADMIN_NAV, permissions)
  const name = session ? userDisplayName(session.firstName, session.lastName) : "Staff"
  const initials = session ? userInitials(session.firstName, session.lastName) : "?"
  const subtitle = session?.jobTitle?.trim() || "Admin"
  const canSettings = hasPermission(permissions, "manage_settings")

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar lg:flex lg:flex-col">
      <Link href="/admin" className="flex items-center gap-2.5 border-b border-sidebar-border px-3 py-3 text-left transition-colors hover:bg-sidebar-accent">
        <Image
          src="/images/sbd-academy-logo.png"
          alt="SBD Academy"
          width={150}
          height={61}
          priority
          className="h-9 w-auto"
        />
        <span className="sr-only">SBD Academy · Pulse Production</span>
      </Link>

      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <p className="px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Operations
        </p>
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = ICONS[item.href as keyof typeof ICONS] ?? LayoutDashboard
            const active =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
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
                  <span className="flex-1 truncate">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>

        <p className="mt-5 px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Workspace
        </p>
        <ul className="space-y-0.5">
          <li>
            <button
              onClick={togglePanel}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors",
                onCall
                  ? "bg-success/10 text-success"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span className="flex-1 truncate text-left">Web phone</span>
              {onCall && (
                <span className="font-mono text-[10px] tabular-nums">{fmtDuration(elapsed)}</span>
              )}
            </button>
          </li>
          <SidebarCallControl />
        </ul>
      </nav>

      <div className="border-t border-sidebar-border p-2">
        <PortalUserMenu
          name={name}
          subtitle={subtitle}
          initials={initials}
          photoUrl={session?.photoUrl}
          avatarHue={session?.avatarHue ?? 220}
          allowMfaSetup
        >
          <DropdownMenuItem asChild>
            <Link href="/admin/account">
              <UserCircle className="h-4 w-4" />
              My account
            </Link>
          </DropdownMenuItem>
          {canSettings && (
            <DropdownMenuItem asChild>
              <Link href="/admin/settings">
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
          )}
        </PortalUserMenu>
      </div>
    </aside>
  )
}
