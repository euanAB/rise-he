import { describe, expect, it } from "vitest"
import { METRIC_IDS, itemHref, portalPaths, resolveSection, sidebarLabels } from "@/lib/navigation"
import { PORTAL_NAV } from "@/lib/navigation"
import { decodePath, preserveFeedbackRecord, urlFor } from "@/lib/portal-v2/url"
import { demoTenant } from "@/lib/tenant"

describe("portal navigation", () => {
  it("follows the portal-v2 order", () => {
    expect(sidebarLabels()).toEqual([
      "Home",
      "Analytics",
      "Profiles",
      "Goals",
      "Outreach",
      "Careers",
      "Inbox",
      "Student portal",
      "Notifications",
      "Support",
      "Settings",
      "Billing",
    ])
  })

  it("sends Settings and Billing to their first panel", () => {
    const settings = PORTAL_NAV.find((item) => item.href === "/settings")
    const billing = PORTAL_NAV.find((item) => item.href === "/billing")
    expect(itemHref(settings!)).toBe("/settings/institution")
    expect(itemHref(billing!)).toBe("/billing/overview")
  })

  it("resolves a sub-page and rejects an unknown one", () => {
    expect(resolveSection("/analytics", ["engagement"])?.title).toBe("Engagement")
    expect(resolveSection("/outreach", ["surveys"])?.title).toBe("Send surveys")
    expect(decodePath("/careers/advisers/jas-patel")).toMatchObject({ route: "careers", tabs: { careers: "advisers" }, adviser: "jas-patel" })
    expect(urlFor({ route: "careers", tabs: { careers: "advisers" }, adviser: "jas-patel" })).toBe("/careers/advisers/jas-patel")
    expect(decodePath("/graduates/joel/overview")).toMatchObject({ route: "graduate", grad: "joel", tabs: { grad: "everything" } })
    expect(urlFor({ route: "survey-send", tabs: {} })).toBe("/outreach/send-survey")
    expect(decodePath("/flows/library")).toMatchObject({ route: "survey-library" })
    expect(decodePath("/flows/library/lib-he/uses")).toMatchObject({ route: "survey-edit", campaign: "lib-he", tabs: { lib: "uses" } })
    expect(urlFor({ route: "survey-edit", campaign: "lib-event", tabs: { lib: "preview" } })).toBe("/flows/library/lib-event/preview")
    expect(decodePath("/analytics/students")).toMatchObject({ route: "traffic-lights" })
    expect(decodePath("/analytics/subjects")).toMatchObject({ route: "analytics", tabs: { analytics: "subject" } })
    expect(decodePath("/outreach")).toMatchObject({ route: "outreach" })
    expect(urlFor({ route: "traffic-lights", tabs: {} })).toBe("/analytics/students")
    expect(urlFor({ route: "analytics", tabs: { analytics: "engagement" } })).toBe("/analytics/engagement")
    expect(decodePath("/flows/surveys/c25/builder/flow")).toMatchObject({ route: "builder", campaign: "c25", tabs: { builder: "flow" } })
    expect(decodePath("/campaigns/dropin")).toMatchObject({ route: "send-campaign", campaign: "dropin" })
    expect(decodePath("/campaigns/dropin/audience/nursing")).toMatchObject({ route: "send-campaign", campaign: "dropin", tabs: { send: "audience:nursing" } })
    expect(decodePath("/flows/jisc-date")).toMatchObject({ route: "flow-canvas", campaign: "jisc-date" })
    expect(decodePath("/campaigns/c25/builder")).toMatchObject({ route: "builder", campaign: "c25" })
    expect(resolveSection("/analytics", ["not-a-page"])).toBeNull()
    expect(resolveSection("/", undefined)?.title).toBe("Home")
  })

  it("lists every established portal URL once", () => {
    const paths = portalPaths()
    expect(paths).toEqual([...new Set(paths)])
    expect(paths).toEqual(expect.arrayContaining([
      "/",
      "/analytics",
      "/analytics/metrics",
      "/analytics/engagement",
      "/analytics/subjects",
      "/analytics/students",
      "/outreach",
      "/analytics/deliverability",
      "/analytics/custom",
      "/students",
      "/profiles",
      "/students/lists/l1",
      "/students/lists/l1/settings",
      "/students/upload",
      "/students/linking",
      "/students/live",
      "/goals",
      "/flows",
      "/flows/library",
      "/flows/library/lib-he",
      "/flows/surveys",
      "/campaigns",
      "/campaigns/dropin",
      "/campaigns/dropin/report",
      "/campaigns/event-reminder",
      "/flows/jisc-date",
      "/flows/clicked-noreply",
      "/flows/surveys/c25/builder",
      "/flows/surveys/c25/builder/goals",
      "/flows/surveys/c25/builder/flow",
      "/flows/surveys/c25/builder/logic",
      "/flows/surveys/c25/builder/schedule",
      "/flows/surveys/c25/builder/preview",
      "/flows/surveys/c25/builder/review",
      "/flows/surveys/c25/builder/versions",
      "/flows/surveys/c25/report",
      "/flows/surveys/c25/report/people",
      "/flows/surveys/c25/report/results",
      "/flows/surveys/c25/report/responses",
      "/flows/surveys/c25/report/rewards",
      "/flows/surveys/c25/report/final",
      "/graduates/amara",
      "/graduates/amara/responses",
      "/graduates/amara/progress",
      "/graduates/amara/messages",
      "/graduates/amara/audit",
      "/careers",
      "/careers/cases",
      "/careers/advisers",
      "/careers/advisers/jas-patel",
      "/students/lists/new",
      "/outreach/send-survey",
      "/outreach/rewards",
      "/settings/benchmarks",
      "/settings/reminders",
      "/careers/schedule",
      "/careers/caseload",
      "/careers/phone",
      "/careers/phone/joel",
      "/careers/outreach",
      "/careers/flow",
      "/careers/team",
      "/careers/settings",
      "/inbox",
      "/inbox/amara",
      "/hosted-page",
      "/notifications",
      "/support",
      "/settings/institution",
      "/settings/users",
      "/settings/cohorts",
      "/settings/branding",
      "/settings/security",
      "/settings/data",
      "/settings/audit",
      "/settings/feedback",
      "/billing/overview",
      "/billing/invoices",
      "/billing/preferences",
      "/account",
      "/account/security",
      "/account/notifications",
      "/account/preferences",
      ...METRIC_IDS.map((id) => `/analytics/metrics/${id}`),
    ]))
  })
})

describe("feedback records", () => {
  it("keeps an open request on the Feedback screen and lets other settings pages navigate", () => {
    const id = "6f1e2c8a-1b2c-4d3e-8f90-123456789abc"
    expect(decodePath(`/settings/feedback/${id}`)).toMatchObject({ route: "setup", tabs: { setup: "feedback" } })
    expect(preserveFeedbackRecord(`/settings/feedback/${id}`, "/settings/feedback")).toBe(true)
    expect(preserveFeedbackRecord(`/settings/feedback/${id}`, "/settings/audit")).toBe(false)
    expect(preserveFeedbackRecord("/settings/feedback", "/settings/feedback")).toBe(false)
  })
})

describe("demo tenant", () => {
  it("takes both logos from tenant config", () => {
    expect(demoTenant.riseLogoSrc).toBe("/brand/rise-he-logo.png")
    expect(demoTenant.logoSrc).toBe("/brand/bnu-logo.svg")
    expect(demoTenant.exampleDataLabel).toContain("not Buckinghamshire New University performance")
  })
})
