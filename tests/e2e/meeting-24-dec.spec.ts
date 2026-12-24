import { readFileSync } from "node:fs"

import { expect, test, type Page } from "@playwright/test"

/* Changes agreed in the 24 December 2026 meeting. C numbers match the change list. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("risehe-tour", "seen"))
})

const chooseList = async (page: Page, name: string) => {
  await page.goto("/outreach/send-survey")
  await page.getByRole("combobox", { name: "Send to" }).click()
  await page.locator(".lpick__menu").getByText(name, { exact: true }).click()
}
const slide = (page: Page, name: string, v: number) => page.getByRole("slider", { name }).fill(String(v))

test("C01 to C10: sliders, cost, budget and length carry into the draft", async ({ page }) => {
  await chooseList(page, "Computing graduates")
  await expect(page.locator(".sendlib").getByText("Default", { exact: true }).first()).toBeVisible()
  await expect(page.getByText(/These are the recommended settings/)).toBeVisible()
  await expect(page.getByText("Reminders go out on days 4, 8, 12 and 16.")).toBeVisible()
  const cost = page.locator(".costchip")
  const before = await cost.textContent()
  await slide(page, "Most reminders for each graduate", 2)
  await slide(page, "How often we remind them", 7)
  await expect(page.getByText("Reminders go out on days 7 and 14.")).toBeVisible()
  await expect(cost).not.toHaveText(before!)
  await cost.hover()
  await expect(page.getByText(/2 reminders: up to/)).toBeVisible()

  const budget = page.getByLabel("Budget", { exact: true })
  await budget.fill("5")
  await expect(page.getByText("Your budget may not cover the first message.")).toBeVisible()
  await budget.fill("40")
  await expect(page.getByText("These settings could go over your budget.")).toBeVisible()
  await budget.fill("5000")
  await expect(page.getByText("Your budget covers these settings.")).toBeVisible()
  await budget.press("Tab")
  await expect(page.getByLabel("How long it runs")).toHaveValue("6")
  await page.getByText(/^Channels:/).click()
  await page.getByRole("checkbox", { name: "Email", exact: true }).uncheck()
  await expect(page.getByText("Channels: WhatsApp and Survey web page")).toBeVisible()

  await page.getByRole("button", { name: "Create draft" }).click()
  await page.getByRole("tab", { name: /Reminders/ }).click()
  await expect(page).toHaveURL(/\/builder\/schedule$/)
  await page.reload()
  await expect(page.getByLabel("Budget", { exact: true })).toHaveValue("5000")
  await expect(page.getByText("Reminders go out on days 7 and 14.")).toBeVisible()
})

test("C03: the day-by-day schedule is behind a link and can be left again", async ({ page }) => {
  await chooseList(page, "Computing graduates")
  await page.getByRole("button", { name: "Set your own day-by-day reminder schedule" }).click()
  await page.getByLabel("Start from a saved plan").selectOption("std")
  await page.getByRole("button", { name: "Use the sliders instead" }).click()
  await expect(page.getByRole("slider", { name: "How often we remind them" })).toHaveValue("4")
})

test("C11 to C14: reward kinds, live total, who gives it out, and the message", async ({ page }) => {
  await chooseList(page, "Computing graduates")
  await page.getByRole("radio", { name: /^Random prize draw/ }).click()
  await expect(page.locator("#rwPrev")).toContainText("for a chance to win one of 5 £50 shopping vouchers")
  await page.getByRole("button", { name: "New reward" }).click()
  const box = page.locator("#modal")
  await box.getByRole("slider", { name: /Value of each one/ }).fill("100")
  await box.getByLabel("Number of winners", { exact: true }).fill("10")
  await expect(box.getByText("10 × £100 = £1,000")).toBeVisible()
  await box.getByRole("radio", { name: /We give them out ourselves/ }).check()
  await box.getByRole("button", { name: "Save reward" }).click()
  await expect(page.locator("#rwPrev")).toContainText("one of 10 £100 Amazon vouchers")
  await page.locator("#rwMsg").fill("Win one of {reward_count} vouchers.")
  await expect(page.getByRole("button", { name: "Create draft" })).toBeEnabled()
  await page.locator("#rwMsg").press("Tab")
  await page.getByRole("button", { name: "Create draft" }).click()
  await expect(page.getByText("Add the survey link to the reward message.").first()).toBeVisible()
})

test("C09 and C13: budget alert and rewards sit with the campaign report", async ({ page }) => {
  await page.goto("/flows/surveys/c25/report")
  await expect(page.getByText("83% of the budget is used.")).toBeVisible()
  await page.getByRole("tab", { name: "Rewards" }).click()
  await expect(page).toHaveURL("/flows/surveys/c25/report/rewards")
  await expect(page.getByText("100 of 100")).toBeVisible()
  await expect(page.getByRole("tab", { name: "Rewards" })).toHaveAttribute("aria-selected", "true")
  await expect(page.locator('[role="tab"][aria-selected="true"]')).toHaveCount(1)
  await page.getByRole("button", { name: "Increase budget" }).first().click()
  await page.getByLabel("New budget, in pounds").fill("600")
  await page.locator("#modal").getByRole("button", { name: "Increase budget" }).click()
  await expect(page.getByText("83% of the budget is used.")).toHaveCount(0)
  await page.reload()
  await expect(page.getByText("100 of 100")).toBeVisible()
})

test("C16 to C19, C24: labels, concerns, and one table for any group", async ({ page }) => {
  await page.goto("/analytics")
  await expect(page.locator(".ancard .rate")).toHaveText(["Gold", "Bronze", "Gold"])
  await expect(page.getByRole("region", { name: "Subjects of concern" }).locator("tbody tr")).toHaveCount(4)
  await expect(page.getByRole("region", { name: "Demographic groups of concern" })).toContainText("Ethnicity: Asian")
  await page.getByLabel("Taught or registered").selectOption("Registered")
  await expect(page.getByText(/of 251$/).first()).toBeVisible()
  await page.getByRole("tab", { name: "Subject and demographic" }).click()
  await page.getByLabel("Show by").selectOption("teach")
  await expect(page.locator(".an3 tbody tr")).toHaveCount(4)
  await page.getByRole("button", { name: "Clear all" }).click()
  await expect(page.locator(".an3 tbody tr")).toHaveCount(5)
  await expect(page.locator(".an3 thead th")).toHaveText(["Teaching institution", "Progression", "Use of skills", "Earnings", "Overall rating", "Population"])
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Export CSV" }).click()])
  const csv = readFileSync((await file.path())!, "utf8")
  expect(csv).toContain("Overall rating")
  expect(csv).toContain("Fewer than 10")
})

test("C20: the light uses progression and use of skills only", async ({ page }) => {
  await page.goto("/analytics")
  await expect(page.getByText("Overall performance")).toBeVisible()
  const l = await page.evaluate(`[[4, 0, 4], [4, 0, 1], [1, 5, 1], [2, 0, 1], [2, 0, 3]].map(([activity, qualReq, useSkills]) => ragFrom({ activity, qualReq: qualReq || undefined, useSkills, salary: 1, life: 1 }, true)[0])`)
  expect(l).toEqual(["red", "amber", "amber", "green", "amber"])
})

test("C23: lists can use ratings, missing records and earlier surveys in plain words", async ({ page }) => {
  await page.goto("/analytics")
  await expect(page.getByText("Overall performance")).toBeVisible()
  const r = await page.evaluate(`["graduates not using their skills", "never signed in", "did not respond last time", "no information", "taught by a partner", "no adviser"].map(t => segRule(segParse(t).groups || segParse(t)))`)
  expect(r).toEqual(["Use of skills rating is Red", "Student portal is Never signed in", "Earlier survey is Did not respond", "Missing information is Nothing known about what they do now", "Taught or registered is Registered, taught by a partner", "Adviser is Unassigned"])
  const n = await page.evaluate(`["prog","skills","info","past","hub","tools","level","mode","taught","teach"].filter(k => !SEG[k] || !segVals(k).length)`)
  expect(n).toEqual([])
})

test("C25 and C26: a profile shows where someone was taught", async ({ page }) => {
  await page.goto("/graduates/amara/overview")
  await expect(page.getByText("Campus or teaching location")).toBeVisible()
  await expect(page.getByText("Teaching institution").first()).toBeVisible()
})
