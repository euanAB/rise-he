"use client"

import { useCallback, useEffect, useState, useTransition } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Download, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/admin/page-header"
import { StudentAvatar } from "@/components/admin/students/student-avatar"
import { StatCard } from "@/components/admin/stat-card"
import { HealthStrip } from "@/components/admin/health-strip"
import { TasksNeedingAttention } from "@/components/admin/tasks-needing-attention"
import { ActivityFeed } from "@/components/admin/activity-feed"
import { FinancialChart } from "@/components/admin/financial-chart"
import { PipelineSnapshot } from "@/components/admin/pipeline-snapshot"
import { UpcomingClasses } from "@/components/admin/upcoming-classes"
import { EducatorCompliance } from "@/components/admin/educator-compliance"
import { QuickActions } from "@/components/admin/quick-actions"
import { StatusBadge } from "@/components/admin/status-badge"
import { PortalDateRangePicker } from "@/components/admin/portal-date-range-picker"
import type { AdminDashboardData } from "@/lib/admin/dashboard-data"
import {
  portalDateRangeToQueryString,
  readPortalDateRangeDefault,
  type PortalDateRangeState,
} from "@/lib/admin/portal-date-range"
import { cn } from "@/lib/utils"

type SessionInfo = {
  firstName: string
  displayName: string
  avatarHue: number
  photoUrl: string | null
}

export function AdminDashboardClient({
  initialData,
  initialRange,
  session,
  today,
}: {
  initialData: AdminDashboardData
  initialRange: PortalDateRangeState
  session: SessionInfo
  today: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [data, setData] = useState(initialData)
  const [range, setRange] = useState(initialRange)
  const [pending, startTransition] = useTransition()
  const [hydrated, setHydrated] = useState(false)

  const refreshDashboard = useCallback(async (nextRange: PortalDateRangeState) => {
    const qs = portalDateRangeToQueryString(nextRange)
    const res = await fetch(`/api/admin/dashboard?${qs}`, { cache: "no-store" })
    if (!res.ok) throw new Error("Could not refresh dashboard.")
    const json = (await res.json()) as AdminDashboardData
    setData(json)
    router.replace(`/admin?${qs}`, { scroll: false })
  }, [router])

  useEffect(() => {
    setHydrated(true)
    const hasUrlPreset = searchParams.has("preset")
    const stored = readPortalDateRangeDefault()
    if (!hasUrlPreset && stored && stored.preset !== initialRange.preset) {
      setRange(stored)
      startTransition(async () => {
        try {
          await refreshDashboard(stored)
        } catch {
          // keep server-rendered data
        }
      })
    }
  }, [initialRange.preset, refreshDashboard, searchParams])

  function onRangeChange(next: PortalDateRangeState) {
    setRange(next)
    startTransition(async () => {
      try {
        await refreshDashboard(next)
      } catch {
        // keep previous data visible
      }
    })
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Pulse", href: "/admin" }, { label: "Dashboard" }]}
        leading={
          <StudentAvatar
            name={session.displayName}
            hue={session.avatarHue}
            photoUrl={session.photoUrl}
            size={56}
            className="shrink-0"
          />
        }
        title={`Hi ${session.firstName}`}
        subtitle={`${today} · Here's what's happening across the academy.`}
        meta={<StatusBadge tone="success">All systems operational</StatusBadge>}
        secondaryActions={
          <>
            {hydrated ? (
              <PortalDateRangePicker value={range} onChange={onRangeChange} />
            ) : (
              <Button variant="outline" size="sm" className="gap-1.5" disabled>
                {data.rangeLabel}
              </Button>
            )}
            <Button variant="outline" size="sm" className="gap-1.5">
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline">Filter</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </>
        }
        primaryAction={
          <Button size="sm" asChild>
            <Link href="/admin/classes/new">Propose class</Link>
          </Button>
        }
      />

      <div className={cn("space-y-4 px-4 py-4 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8", pending && "opacity-70")}>
        <HealthStrip stats={data.quickStats} />

        <section
          aria-label="Key performance indicators"
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-4"
        >
          {data.kpis.map((k) => (
            <StatCard
              key={k.id}
              label={k.label}
              value={k.value}
              delta={k.delta}
              deltaLabel={k.deltaLabel}
              series={k.series}
              tone={k.tone}
              href={k.href}
            />
          ))}
        </section>

        <QuickActions />

        <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <TasksNeedingAttention tasks={data.tasks} />
          </div>
          <div className="xl:col-span-1">
            <ActivityFeed items={data.activity} rangeLabel={data.rangeLabel} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <FinancialChart data={data.revenueChart} title={data.chartTitle} />
          </div>
          <div className="xl:col-span-1">
            <PipelineSnapshot
              funnel={data.funnel}
              pipeline={data.pipeline}
              conversionPct={data.funnelConversionPct}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <UpcomingClasses classes={data.upcomingClasses} total={data.upcomingTotal} />
          </div>
          <div className="xl:col-span-1">
            <EducatorCompliance educators={data.educatorCompliance} />
          </div>
        </div>
      </div>
    </>
  )
}
