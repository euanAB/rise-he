import { expect, test, type Page } from "@playwright/test"

async function openMessages(page: Page) {
  await page.goto("/flows/surveys/draft-new/builder/flow")
  await page.getByRole("button", { name: "Explore on my own" }).click()
  await page.getByRole("button", { name: "Messages" }).click()
  await expect(page.locator('[data-jline="invite"]')).toBeAttached()
  await page.getByRole("button", { name: "Fit" }).click()
}

const card = (page: Page, id: string) => page.locator(`.jinner .jnode[data-jnode="${id}"]`)
const line = (page: Page, from: string) => page.locator(`[data-jline="${from}"]`)

async function draw(page: Page, from: string, to: string) {
  const dot = page.locator(`[data-jport="${from}"]`)
  await card(page, to).scrollIntoViewIfNeeded()
  await dot.scrollIntoViewIfNeeded()
  const a = (await dot.boundingBox())!
  const b = (await card(page, to).boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(a.x + 40, a.y + 20, { steps: 3 })
  await page.mouse.move(b.x + b.width / 3, b.y + 14, { steps: 8 })
  await page.mouse.up()
}

test.use({ viewport: { width: 1680, height: 1500 } })

test("the starting flow is drawn with lines and passes the check", async ({ page }) => {
  await openMessages(page)
  await page.getByRole("button", { name: "Check flow", exact: true }).click()
  await expect(page.getByText("This flow is ready")).toBeVisible()
  await expect(page.getByText("3 ways through")).toBeVisible()
  await expect(page.getByText("Invite · Main activity → Wait 3 days → Thank you, and finish")).toBeVisible()
})

test("drawing a line joins two paths, and undo puts it back", async ({ page }) => {
  await openMessages(page)
  await expect(line(page, "resume")).toHaveCount(0)
  await draw(page, "resume", "phone")
  await expect(line(page, "resume")).toHaveClass(/is-own/)
  await page.getByRole("button", { name: "Check flow", exact: true }).click()
  await expect(page.getByText("Resume from saved question → Add to phone-assist queue")).toBeVisible()
  await page.getByRole("button", { name: "Undo line" }).click()
  await expect(line(page, "resume")).toHaveCount(0)
})

test("the check finds a step left out, a loop, and blocks review until fixed", async ({ page }) => {
  await openMessages(page)
  await draw(page, "email", "phone")
  await expect(card(page, "wait2")).toContainText("Not connected")
  await page.getByRole("button", { name: "Check flow · 1 to fix" }).click()
  await expect(page.getByRole("button", { name: /Wait 5 days is not connected/ })).toBeVisible()
  await page.getByRole("button", { name: "Update status" }).click()
  await expect(page.locator('#jStatus option[value="review"]')).toBeDisabled()
  await page.getByRole("button", { name: "Undo line" }).click()

  await draw(page, "resume", "invite")
  await expect(page.getByText("Connected, but this makes a loop. Check the flow before review.")).toBeVisible()
  await page.getByRole("button", { name: /^Check flow/ }).click()
  await expect(page.getByRole("button", { name: /go round in a circle back to Invite/ })).toBeVisible()

  await page.getByRole("tab", { name: /Check and publish/ }).click()
  await expect(page.getByText(/The message flow has 1 thing to fix/).first()).toBeVisible()
})

test("a step dropped on empty canvas takes its place when a line reaches it", async ({ page }) => {
  await openMessages(page)
  await page.locator('[data-jpal="delay"]').click()
  const box = (await page.locator("#jcanvas").boundingBox())!
  await page.mouse.click(box.x + 20, box.y + 300)
  await expect(page.getByText("Added, not placed yet. Draw a line to connect.")).toBeVisible()
  const id = (await page.locator(".jloose .jnode").getAttribute("data-jnode"))!
  await page.getByRole("button", { name: "Save draft" }).click()
  await page.getByRole("button", { name: "Fit" }).click()
  await expect(page.getByRole("button", { name: "Check flow · 1 to fix" })).toBeVisible()
  await draw(page, "wait1", id)
  await expect(page.locator(".jloose")).toHaveCount(0)
  await page.getByRole("button", { name: "Check flow", exact: true }).click()
  await expect(page.getByText("Wait 3 days → Wait 1 day → Reminder with survey link")).toBeVisible()
})

test("lines can be removed, and changed without drawing", async ({ page }) => {
  await openMessages(page)
  await line(page, "wait2").locator(".jl__hit").dispatchEvent("click")
  await page.getByRole("button", { name: "Remove line" }).click()
  await expect(line(page, "wait2")).toHaveCount(0)
  await page.getByRole("button", { name: "Check flow · 2 to fix" }).click()
  await expect(page.getByRole("button", { name: /Wait 5 days leads nowhere/ })).toBeVisible()
  await page.getByRole("button", { name: /Wait 5 days leads nowhere/ }).click()
  await page.getByLabel("Then go to").selectOption({ label: "Add to phone-assist queue" })
  await expect(page.getByRole("button", { name: "Check flow", exact: true })).toBeVisible()

  await page.locator('[data-jport="resume"]').press("Enter")
  await expect(page.getByText("Choose the step that Resume from saved question goes to")).toBeVisible()
  await card(page, "phone").press("Enter")
  await expect(line(page, "resume")).toHaveClass(/is-own/)
})

test("messages too close together are pointed out, and deleting a step closes the gap", async ({ page }) => {
  await openMessages(page)
  await draw(page, "trigger", "email")
  await draw(page, "email", "invite")
  await page.getByRole("button", { name: /^Check flow/ }).click()
  await expect(page.getByRole("button", { name: /Invite · Main activity goes out straight after Reminder with survey link/ })).toBeVisible()
  await page.evaluate(() => (window as unknown as { jDelete: (id: string) => void }).jDelete("email"))
  await page.getByRole("button", { name: /^Check flow/ }).click()
  await expect(page.getByRole("button", { name: /goes out straight after/ })).toHaveCount(0)
  await expect(line(page, "trigger")).toBeAttached()
})

test("on a phone, the check result comes into view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openMessages(page)
  await page.getByRole("button", { name: "Check flow", exact: true }).click()
  await expect(page.getByText("This flow is ready")).toBeInViewport()
})
