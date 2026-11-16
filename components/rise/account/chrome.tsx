"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { PageHeader } from "@/components/admin/page-header"
import { Workspace } from "@/components/rise/bits"
import { ACCOUNT_SECTIONS, accountHref } from "@/lib/navigation"
import { cn } from "@/lib/utils"

export function AccountChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <div>
      <PageHeader title="Your account" subtitle="Euan M · euan.m@bucks.example · Bucks New University" />
      <Workspace>
        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col" aria-label="Account sections">
            {ACCOUNT_SECTIONS.map((section) => {
              const href = accountHref(section.slug)
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn("rounded-md px-3 py-2 text-left text-sm", active ? "bg-muted font-medium" : "text-muted-foreground")}
                >
                  {section.label}
                </Link>
              )
            })}
          </nav>
          <div className="min-w-0">{children}</div>
        </div>
      </Workspace>
    </div>
  )
}
