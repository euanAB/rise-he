import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("risehe-tour", "seen"))
})

test("shell matches the portal chrome", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByRole("link", { name: "RISE HE home" })).toBeVisible()
  await expect(page.locator(".rh-topbar")).toBeHidden()
  await expect(page.getByRole("heading", { name: "Hi Euan", level: 1 })).toHaveCount(0)
  await expect(page.getByRole("heading", { name: "How can I help today, Euan?" })).toBeVisible()
  await expect(page.getByText("Pick up where you left off")).toBeVisible()
  await expect(page.getByText("Graduate outcomes summary")).toHaveCount(0)
  await expect(page.locator("a.rh-nav[href='#students']")).toBeVisible()

  await page.getByRole("button", { name: "I'm struggling to understand something" }).click()
  await expect(page.getByText("The RISE assistant uses AI and can make mistakes")).toBeVisible()

  await page.locator("a.rh-nav[href='#analytics']").click()
  await expect(page).toHaveURL("/analytics")
  await expect(page.getByRole("heading", { name: "Analytics", level: 1 })).toBeVisible()
  await expect(page.locator(".rh-topbar")).toBeVisible()
  await expect(page.getByRole("img", { name: "Bucks New University" })).toBeVisible()
})

test("old brief paths redirect onto the v2 routes", async ({ page }) => {
  await page.goto("/dashboard")
  await expect(page).toHaveURL("/")
  await page.goto("/reports")
  await expect(page).toHaveURL("/analytics")
  await page.goto("/students/cohorts")
  await expect(page).toHaveURL("/students")
  await page.goto("/lights")
  await expect(page).toHaveURL("/analytics/students")
  await page.goto("/traffic-lights")
  await expect(page).toHaveURL("/analytics/students")
  await page.goto("/analytics/benchmarks")
  await expect(page).toHaveURL("/analytics/subjects")
  await page.goto("/settings")
  await expect(page).toHaveURL("/settings/institution")
  await page.goto("/billing")
  await expect(page).toHaveURL("/billing/overview")
  await page.goto("/campaigns/c25/report")
  await expect(page).toHaveURL("/flows/surveys/c25/report")
})

test("portal screens are real pages and the survey token stays hidden", async ({ page }) => {
  await page.goto("/settings/institution")
  await expect(page.getByRole("heading", { name: "Settings", level: 1 })).toBeVisible()
  await expect(page.locator("#ukprn")).toHaveValue("10000975")

  await page.goto("/careers/phone")
  await expect(page.getByRole("heading", { name: "Case manager", level: 1 })).toBeVisible()

  await page.goto("/billing/overview")
  await expect(page.getByText("£20,000 a year ex VAT")).toBeVisible()
  await expect(page.getByText("RISE HE Standard").first()).toBeVisible()
  await expect(page.getByText("Stored records are separate from the list allowance")).toBeVisible()

  await page.goto("/students")
  await expect(page.getByRole("heading", { name: "Lists", level: 1 })).toBeVisible()
  await expect(page.getByRole("button", { name: "Table", pressed: true })).toBeVisible()
  await expect(page.getByRole("button", { name: "2025/26 UG graduates", exact: true })).toBeVisible()

  await page.goto("/profiles")
  await expect(page).toHaveURL("/profiles")
  await expect(page.getByRole("heading", { name: "All profiles", level: 1 })).toBeVisible()

  await page.goto("/r/example-token")
  await expect(page.getByRole("heading", { name: "Since completing your course, are you…?" })).toBeVisible()
  await expect(page.getByText("example-token")).toHaveCount(0)
})

test("sidebar search finds a graduate, a campaign, and closes on Escape", async ({ page }) => {
  await page.goto("/")
  const search = page.getByRole("combobox", { name: "Search" })

  await search.fill("Amara")
  await expect(page.getByRole("option", { name: /Amara Okafor/ }).first()).toBeVisible()
  await search.press("Enter")
  await expect(page).toHaveURL("/graduates/amara")
  await expect(page.getByRole("heading", { name: "Amara Okafor", level: 1 })).toBeVisible()

  await search.fill("Nursing")
  await expect(page.getByRole("option", { name: /non-completer nudge/ })).toBeVisible()
  await search.press("Escape")
  await expect(page.locator("#omni")).toBeHidden()
})

test("collapsed sidebar opens on hover and closes when the pointer leaves", async ({ page }) => {
  await page.goto("/")
  const panel = page.locator(".nav-container")
  const spacer = page.locator(".nav-spacer")
  const heading = page.getByRole("heading", { name: "How can I help today, Euan?" })
  const label = page.locator("a.rh-nav[href='#analytics'] .rh-nav__label")

  await heading.hover()
  await expect(spacer).toHaveCSS("width", "60px")
  await expect(label).toHaveCSS("opacity", "0")
  const before = await heading.boundingBox()
  expect(before).not.toBeNull()

  await panel.hover()
  await expect(label).not.toHaveCSS("opacity", "0")
  await expect(panel).toHaveCSS("width", "200px")
  await expect(spacer).toHaveCSS("width", "200px")
  await expect(heading).toBeVisible()
  const during = await heading.boundingBox()
  const menu = await panel.boundingBox()
  expect(during).not.toBeNull()
  expect(menu).not.toBeNull()
  expect((during?.x ?? 0) - (before?.x ?? 0)).toBeGreaterThan(40)
  expect((menu?.x ?? 0) + (menu?.width ?? 0)).toBeLessThanOrEqual((during?.x ?? 0) + 1)

  await page.getByRole("button", { name: "Expand menu" }).click()
  await expect(spacer).toHaveCSS("width", "200px")
  await expect.poll(() => page.evaluate(() => localStorage.getItem("risehe-nav"))).toBe("open")
  await panel.hover()
  await page.getByRole("button", { name: "Collapse menu" }).click()
  await expect(spacer).toHaveCSS("width", "60px")
  await expect(label).toHaveCSS("opacity", "0")
  await expect.poll(() => page.evaluate(() => localStorage.getItem("risehe-nav"))).toBe("collapsed")

  await heading.hover()
  await expect(spacer).toHaveCSS("width", "60px")
})

test("drill-down links change the address", async ({ page }) => {
  await page.goto("/analytics/metrics")
  await page.getByRole("row", { name: /Progression/ }).click()
  await expect(page).toHaveURL("/analytics/metrics/progression")
  await expect(page.getByRole("heading", { name: "Progression", level: 1 })).toBeVisible()

  await page.goto("/careers")
  await page.locator("#callbacks").getByRole("button", { name: "Call", exact: true }).first().click()
  await expect(page).toHaveURL(/\/graduates\/[^/]+/)

  await page.goto("/inbox")
  await page.getByRole("tab", { name: /^All/ }).click()
  await page.getByPlaceholder("Search name, student ID, course or message").fill("Amara")
  await page.locator("[data-ibk='amara']").click()
  await expect(page).toHaveURL("/inbox/amara")

  await page.goto("/campaigns/c25/builder")
  await expect(page).toHaveURL("/flows/surveys/c25/builder")
  await page.getByRole("tab", { name: "Questions" }).click()
  await expect(page).toHaveURL("/flows/surveys/c25/builder/flow")
})

test("sign-in does not pretend to authenticate", async ({ page }) => {
  await page.goto("/login")
  await page.getByLabel("Email").fill("euan.m@bucks.example")
  await page.getByRole("textbox", { name: "Password", exact: true }).fill("example-only")
  await page.getByRole("button", { name: "Sign in" }).click()
  await expect(page.getByText("Sign-in is not connected yet")).toBeVisible()
})
