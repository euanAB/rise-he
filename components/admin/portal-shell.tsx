"use client"

import { useCallback, useEffect, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AppWindow,
  BarChart3,
  Bell,
  Briefcase,
  CircleDot,
  CreditCard,
  House,
  Inbox,
  LifeBuoy,
  Megaphone,
  ChevronDown,
  Menu,
  PanelLeft,
  Settings,
  Target,
  Users,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  NAV_GROUPS,
  PORTAL_NAV,
  childHref,
  isItemActive,
  itemHref,
  type IconName,
  type NavGroup,
  type NavItem,
} from "@/lib/navigation"
import { PortalSearch } from "@/components/rise/portal-search"
import { demoToast } from "@/components/rise/bits"
import { demoTenant, demoUser } from "@/lib/tenant"

const press =
  "transition-[transform,color,background-color] duration-150 ease-out active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-none"

function navIsCollapsed() {
  return localStorage.getItem("risehe-nav") === "collapsed"
}

function subscribeNav(onStoreChange: () => void) {
  window.addEventListener("risehe-nav", onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener("risehe-nav", onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

function publishNav(collapsed: boolean) {
  localStorage.setItem("risehe-nav", collapsed ? "collapsed" : "open")
  window.dispatchEvent(new Event("risehe-nav"))
}

const ICONS: Record<IconName, LucideIcon> = {
  home: House,
  analytics: BarChart3,
  students: Users,
  traffic: CircleDot,
  goals: Target,
  flows: Workflow,
  campaigns: Megaphone,
  careers: Briefcase,
  inbox: Inbox,
  hosted: AppWindow,
  notifications: Bell,
  support: LifeBuoy,
  settings: Settings,
  billing: CreditCard,
}

function contextLabel(pathname: string) {
  const match = PORTAL_NAV.find((item) => isItemActive(item, pathname))
  return match?.label ?? "Portal"
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const activeGroup =
    PORTAL_NAV.find((item) => item.children && isItemActive(item, pathname))?.href ?? null
  const [dockOpen, setDockOpen] = useState(false)
  const [menuForPath, setMenuForPath] = useState<string | null>(null)
  const [groupOverride, setGroupOverride] = useState<{ path: string; href: string | null } | null>(null)
  const [draft, setDraft] = useState("")
  const [assistantNote, setAssistantNote] = useState<string | null>(null)
  const collapsed = useSyncExternalStore(subscribeNav, navIsCollapsed, () => false)
  const [peek, setPeek] = useState(false)
  const menuOpen = menuForPath === pathname
  const openGroup = groupOverride?.path === pathname ? groupOverride.href : activeGroup
  const rail = collapsed && !peek

  function toggleGroup(href: string) {
    setGroupOverride({ path: pathname, href: openGroup === href ? null : href })
  }

  const setNavCollapsed = useCallback((on: boolean) => {
    publishNav(on)
    if (!on) setPeek(false)
  }, [])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      if (event.key === "/" && !typing) {
        event.preventDefault()
        document.getElementById("portal-search")?.focus()
      }
      if (event.key === "[" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        setNavCollapsed(!collapsed)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [collapsed, setNavCollapsed])

  function ask(event: React.FormEvent) {
    event.preventDefault()
    setAssistantNote(
      "The assistant is not connected yet. When it is, it will draft only. It will not send, publish or change a traffic light.",
    )
    setDraft("")
  }

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <button
        type="button"
        className={cn(
          "fixed inset-0 z-30 bg-foreground/40 transition-opacity duration-300 ease-out motion-reduce:transition-none lg:hidden",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
        aria-label="Close menu"
        onClick={() => setMenuForPath(null)}
      />

      <div aria-hidden className={cn("hidden shrink-0 lg:block", collapsed ? "w-[68px]" : "w-60")} />

      <aside
        data-testid="sidebar"
        aria-label="RISE HE"
        onMouseEnter={() => {
          if (collapsed) setPeek(true)
        }}
        onMouseLeave={() => setPeek(false)}
        onFocus={() => {
          if (collapsed) setPeek(true)
        }}
        onBlur={(event) => {
          const next = event.relatedTarget
          if (next instanceof Node && event.currentTarget.contains(next)) return
          setPeek(false)
        }}
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-dvh flex-col border-r border-sidebar-border bg-sidebar transition-[width,transform] duration-200 ease-out motion-reduce:transition-none",
          rail ? "w-60 lg:w-[68px]" : "w-60",
          menuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className={cn("flex h-16 items-center gap-2 border-b border-sidebar-border", rail ? "justify-center px-2" : "px-4")}>
          <Link href="/" aria-label="RISE HE home" className={cn("min-w-0", rail && "sr-only")}>
            <img
              src={demoTenant.riseLogoSrc}
              alt={demoTenant.riseLogoAlt}
              data-testid="rise-logo"
              className="h-9 w-auto"
            />
          </Link>
          <button
            type="button"
            className={cn(
              press,
              "hidden size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent lg:inline-flex",
              !rail && "ml-auto",
            )}
            aria-label={collapsed ? "Expand menu" : "Collapse menu"}
            onClick={() => setNavCollapsed(!collapsed)}
          >
            <PanelLeft className="size-4" aria-hidden />
          </button>
        </div>

        <PortalSearch compact={rail} />

        <div className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-2 py-3">
          <div className="space-y-4">
            {NAV_GROUPS.filter((group) => group !== "Account").map((group) => (
              <SidebarGroup
                key={group}
                group={group}
                pathname={pathname}
                openGroup={openGroup}
                onToggle={toggleGroup}
                rail={rail}
              />
            ))}
          </div>
          <SidebarGroup
            group="Account"
            pathname={pathname}
            openGroup={openGroup}
            onToggle={toggleGroup}
            rail={rail}
          />
        </div>

        <div className="border-t border-sidebar-border p-2">
          <Link
            href="/account"
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors duration-200 hover:bg-sidebar-accent",
              rail && "justify-center px-0",
            )}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-medium text-primary-foreground">
              {demoUser.initials}
            </span>
            <span className={cn("min-w-0", rail && "sr-only")}>
              <span className="block truncate text-sm font-medium">{demoUser.name}</span>
              <span className="block truncate text-xs text-muted-foreground">
                {demoUser.role} · {demoTenant.shortName}
              </span>
            </span>
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            className={cn(press, "inline-flex size-9 items-center justify-center rounded-md border border-border lg:hidden")}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuForPath(menuOpen ? null : pathname)}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => demoToast("The tour has 13 stops, starting on Home. Nothing is sent.")}
              className={cn(press, "hidden h-9 items-center rounded-full border border-border px-3 text-sm sm:inline-flex")}
            >
              Tour
            </button>
            <button
              type="button"
              data-testid="ask-rise"
              aria-expanded={dockOpen}
              aria-controls="assistant-dock"
              onClick={() => setDockOpen((open) => !open)}
              className={cn(
                press,
                "inline-flex h-9 items-center gap-2 rounded-full bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90",
              )}
            >
              <span className="size-2 rounded-full bg-brand-teal" aria-hidden />
              Ask RISE
            </button>
            <img
              src={demoTenant.logoSrc}
              alt={demoTenant.logoAlt}
              width={185}
              height={48}
              data-testid="tenant-logo"
              className="h-12 w-auto shrink-0"
            />
          </div>
        </header>

        <p
          data-testid="example-banner"
          className="border-b border-border bg-secondary px-4 py-2 text-sm text-secondary-foreground sm:px-6 lg:px-8"
        >
          {demoTenant.exampleDataLabel}. Nothing on this demo is sent.
        </p>

        <div className="flex min-h-0 flex-1">
          <main id="content" className="min-w-0 flex-1">
            <div
              key={pathname}
              className="animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out motion-reduce:animate-none"
            >
              {children}
            </div>
          </main>
          <aside
            id="assistant-dock"
            data-testid="assistant-dock"
            aria-label="RISE HE Assistant"
            aria-hidden={!dockOpen}
            inert={!dockOpen}
            className={cn(
              "fixed inset-y-0 right-0 z-40 flex shrink-0 flex-col overflow-hidden bg-card transition-[width,opacity] duration-300 ease-out motion-reduce:transition-none xl:static xl:z-0",
              dockOpen ? "w-[min(100%,340px)] border-l border-border opacity-100" : "pointer-events-none w-0 opacity-0",
            )}
          >
            <div className="flex h-full w-[min(100vw,340px)] min-w-[min(100vw,340px)] flex-col">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="text-sm font-semibold">RISE HE Assistant</h2>
                <button
                  type="button"
                  className={cn(press, "rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted")}
                  onClick={() => setDockOpen(false)}
                >
                  Close
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4 text-sm">
                <p className="text-muted-foreground">Context: {contextLabel(pathname)}</p>
                <p>
                  Ask about this page, or draft a message. Drafts stay drafts until you confirm them.
                </p>
                {assistantNote ? (
                  <p className="animate-in fade-in slide-in-from-bottom-1 rounded-md border border-border bg-secondary p-3 duration-300 motion-reduce:animate-none">
                    {assistantNote}
                  </p>
                ) : null}
              </div>
              <form onSubmit={ask} className="border-t border-border p-4">
                <label htmlFor="assistant-input" className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Ask or draft
                </label>
                <textarea
                  id="assistant-input"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  rows={2}
                  placeholder="Ask about your graduates, or draft a message…"
                  className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring"
                />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">AI can make mistakes. This preview does not run a model.</span>
                  <button
                    type="submit"
                    className={cn(press, "rounded-full bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:bg-primary/90")}
                  >
                    Ask
                  </button>
                </div>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

function SidebarGroup({
  group,
  pathname,
  openGroup,
  onToggle,
  rail,
}: {
  group: NavGroup
  pathname: string
  openGroup: string | null
  onToggle: (href: string) => void
  rail: boolean
}) {
  const items = PORTAL_NAV.filter((item) => item.group === group)
  return (
    <div>
      {group === "Action" && !rail ? (
        <p className="px-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{group}</p>
      ) : null}
      <ul className="space-y-0.5">
        {items.map((item) => (
          <NavRow
            key={item.href}
            item={item}
            pathname={pathname}
            open={openGroup === item.href}
            onToggle={onToggle}
            rail={rail}
          />
        ))}
      </ul>
    </div>
  )
}

function NavRow({
  item,
  pathname,
  open,
  onToggle,
  rail,
}: {
  item: NavItem
  pathname: string
  open: boolean
  onToggle: (href: string) => void
  rail: boolean
}) {
  const Icon = ICONS[item.icon]
  const active = isItemActive(item, pathname)
  return (
    <li>
      <div className="flex items-center">
        <Link
          href={itemHref(item)}
          aria-current={active ? "page" : undefined}
          data-testid={`nav-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
          title={rail ? item.label : undefined}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors duration-200",
            rail && "justify-center px-0 text-[0px]",
            active ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
          )}
        >
          <Icon className={cn("size-4 shrink-0", active && "text-primary")} aria-hidden />
          <span className={cn("truncate", rail && "sr-only")}>{item.label}</span>
        </Link>
        {item.children && !rail ? (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${open ? "Hide" : "Show"} ${item.label} pages`}
            onClick={() => onToggle(item.href)}
            className={cn(press, "rounded-md p-1 text-muted-foreground hover:bg-sidebar-accent")}
          >
            <ChevronDown
              className={cn(
                "size-4 transition-transform duration-300 ease-out motion-reduce:transition-none",
                open && "rotate-180",
              )}
              aria-hidden
            />
          </button>
        ) : null}
      </div>
      {item.children && !rail ? (
        <div
          aria-hidden={!open}
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
          <ul className="ml-4 space-y-0.5 border-l border-border py-1 pl-3">
            {item.children.map((child) => {
              const href = childHref(item, child)
              const childActive = pathname === href || (child.slug !== "" && pathname.startsWith(`${href}/`))
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={childActive ? "page" : undefined}
                    tabIndex={open ? undefined : -1}
                    className={cn(
                      "block rounded-md px-2 py-1.5 text-sm transition-colors duration-200",
                      childActive ? "bg-sidebar-accent font-medium text-foreground" : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground",
                    )}
                  >
                    {child.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          </div>
        </div>
      ) : null}
    </li>
  )
}
