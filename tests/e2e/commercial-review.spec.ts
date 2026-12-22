import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("risehe-tour", "seen"))
})

test("the official survey page shows who cannot be reached, and a fix counts", async ({ page }) => {
  await page.goto("/students/graduate-outcomes")
  const issue = page.locator("[data-goiss=uni]")
  await issue.click()
  await expect(issue).toHaveAttribute("aria-pressed", "true")
  const before = Number(await issue.locator("b").innerText())
  await page.getByRole("button", { name: "Add details" }).first().click()
  await page.getByLabel("Their own email").fill("someone@bucks.ac.uk")
  await page.getByRole("button", { name: "Save details" }).click()
  await expect(page.getByText("That looks like a university address", { exact: false })).toBeVisible()
  await page.getByLabel("Their own email").fill("someone@example.com")
  await page.getByRole("button", { name: "Save details" }).click()
  await expect(issue.locator("b")).toHaveText(String(before - 1))
  await page.getByRole("button", { name: /Make a list of these/ }).click()
  await expect(page).toHaveURL(/\/students\/lists\/l/)
})

test("being ready never depends on how someone is doing", async ({ page }) => {
  await page.goto("/students/graduate-outcomes")
  await expect(page.getByText("never about how they are doing", { exact: false })).toBeVisible()
  const lights = await page.evaluate("[...new Set(POOL.filter(isJiscReady).map(g => g.rag))].sort()")
  expect(lights).toEqual(["amber", "green", "red"])
})

test("the check-in finishes before the official survey opens", async ({ page }) => {
  await page.goto("/settings/cohorts")
  await expect(page.getByRole("cell", { name: "1 Sept 2027" })).toBeVisible()
  const late = await page.evaluate("COHORTS.filter(c => { const t = timing(c); return t.end >= t.W; }).length")
  expect(late).toBe(0)
})

test("measures are compared with benchmarks, and no overall rating is claimed", async ({ page }) => {
  await page.goto("/analytics")
  await expect(page.getByText("This is not a TEF rating.", { exact: false })).toBeVisible()
  await expect(page.getByText("Check Computing and Policing.", { exact: false })).toBeVisible()
  await expect(page.locator(".tefscale")).toHaveCount(0)
  await page.getByText("What these words mean").click()
  await expect(page.getByText("Rating rules pending", { exact: false })).toBeVisible()
  const bands = await page.evaluate("[tefKey(70.5, 68), tefKey(65.5, 68), tefKey(65.4, 68), tefNeed(60, 68, 100)]")
  expect(bands).toEqual(["above", "in", "below", 6])
})

test("section tabs reach every settings page with the sidebar closed", async ({ page }) => {
  await page.goto("/settings/institution")
  const tabs = page.getByRole("navigation", { name: "Pages in this section" })
  await tabs.getByRole("link", { name: "Data & GDPR" }).click()
  await expect(page).toHaveURL("/settings/data")
  await expect(tabs.getByRole("link", { name: "Data & GDPR" })).toHaveAttribute("aria-current", "page")
})

test("old profile addresses open the page that holds the information", async ({ page }) => {
  await page.goto("/graduates/amara/messages")
  await expect(page.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true")
})

test("inviting a colleague and hiding team tools both work", async ({ page }) => {
  await page.goto("/settings/users")
  await page.getByRole("button", { name: "Invite user" }).click()
  await page.getByLabel("Name", { exact: true }).fill("Robin Example")
  await page.getByLabel("Work email").fill("robin@bucks.example")
  await page.getByRole("button", { name: "Create invite" }).click()
  await expect(page.getByRole("cell", { name: "Robin Example" })).toBeVisible()
  await page.evaluate("document.body.classList.add('no-tools')")
  await expect(page.locator("#tours")).toBeHidden()
})

test("nothing moves when someone asks for less motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" })
  const page = await context.newPage()
  await page.addInitScript(() => localStorage.setItem("risehe-tour", "seen"))
  await page.goto("/students/graduate-outcomes")
  await page.locator("[data-goiss=uni]").click()
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0)
  await context.close()
})

test("the official survey page fits a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/students/graduate-outcomes")
  await expect(page.locator(".gocal")).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
})

test("a saved reply fills the box and is not sent", async ({ page }) => {
  await page.goto("/inbox")
  await page.getByRole("button", { name: "Templates" }).click()
  await page.getByRole("button", { name: /Offer a call/ }).click()
  await expect(page.locator("#ibText")).toHaveValue(/would a quick call help/)
})

test("buttons that need a live service never claim success", async ({ page }) => {
  await page.goto("/settings/security")
  await page.getByRole("button", { name: "Test connection" }).click()
  await expect(page.getByText("Nothing was tested", { exact: false })).toBeVisible()
  await page.goto("/billing/overview")
  await page.getByRole("button", { name: "Talk to us" }).click()
  await page.getByLabel("What would you like to change?").fill("More graduates")
  await page.getByRole("button", { name: "Send request" }).click()
  await page.goto("/account")
  await page.getByRole("button", { name: "Upload photo" }).click()
  await expect(page.locator("#modal").getByRole("heading", { name: "Contact and hours" })).toBeVisible()
})

test("on Careers only what changed moves, and nothing is left behind", async ({ page }) => {
  await page.goto("/careers")
  await expect(page.locator(".crrow").first()).toBeVisible()
  await page.waitForTimeout(1000)
  await page.evaluate(() => {
    const w = window as unknown as { moved: Element[] }
    const animate = Element.prototype.animate
    w.moved = []
    Element.prototype.animate = function (...args) {
      w.moved.push(this)
      return animate.apply(this, args)
    }
  })
  const moved = (selector: string) => page.evaluate((s) => {
    const w = window as unknown as { moved: Element[] }
    const count = w.moved.filter((e) => e.matches(s)).length
    w.moved = []
    return count
  }, selector)
  await page.getByRole("button", { name: /^Next 7 days/ }).click()
  expect(await moved(".crrow")).toBeGreaterThan(3)
  await page.getByRole("group", { name: "Whose work" }).getByRole("button", { name: "Whole team" }).click()
  expect(await moved(".cm-hero")).toBe(0)
  await page.locator(".crrow .cm-tick").first().click()
  await page.getByRole("button", { name: "Save result" }).click()
  expect(await moved(".motion-ghost")).toBeGreaterThan(0)
  await expect(page.locator(".motion-ghost, .motion-thumb, .is-sliding, .is-moving")).toHaveCount(0)
})
