import { readFileSync } from "node:fs"
import { pathToFileURL } from "node:url"

import { expect, test } from "@playwright/test"

/* Changes agreed in the 22 December 2026 meeting. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("risehe-tour", "seen"))
})

test("home cards open the right place", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("button", { name: /Draft outreach messages/ })).toHaveCount(0)
  await page.getByRole("button", { name: /Find students who need support/ }).click()
  await expect(page).toHaveURL("/analytics/students")
  await page.goto("/")
  await page.getByRole("button", { name: /View results of a completed campaign/ }).click()
  await expect(page).toHaveURL("/flows/surveys/c24/report")
  await expect(page.getByText("1,099 of 1,540 invited started")).toBeVisible()
  await page.goto("/")
  await page.getByRole("button", { name: /Plan a check-in campaign/ }).click()
  await expect(page.getByRole("radio", { name: /^Follow-up/ })).toBeVisible()
})

test("a follow-up keeps the same people and can be narrowed", async ({ page }) => {
  await page.goto("/outreach")
  await page.locator('[data-followup^="send:"]').first().click()
  await page.getByRole("radio", { name: /one-off message/ }).click()
  await page.getByRole("button", { name: "Continue", exact: true }).click()
  await expect(page).toHaveURL(/\/campaigns\/.+\/audience\/p1/)
  const total = page.locator("#view").getByText("Estimated recipients").locator("..")
  await expect(total).toContainText("1,739")
  await page.locator('[data-ax="rag"][value="red"]').check()
  await expect(total).toContainText("Estimated recipients153")
  await expect(page.locator('input[type=checkbox]:not([data-ax])').first()).toBeDisabled()
  const leaveOut = page.locator("details").filter({ has: page.locator("#axFile") })
  if (!(await leaveOut.getAttribute("open").then((v) => v !== null))) await leaveOut.locator("summary").click()
  await page.locator('[data-axsub="Nursing"]').click()
  await expect(page.locator('[data-axsub="Nursing"]')).toHaveAttribute("aria-pressed", "true")
  await page.locator("#axFile").setInputFiles({ name: "leave-out.csv", mimeType: "text/csv", buffer: Buffer.from("student_id\n22004417\n99999999\n") })
  await expect(page.getByText("2 student IDs read · 1 match your records")).toBeVisible()
  await page.locator('[data-ax="chans"][value="WhatsApp"]').uncheck()
  await page.locator('[data-ax="chans"][value="Email"]').uncheck()
  await page.getByRole("button", { name: "Save and return" }).click()
  await expect(page.getByText("Tick at least one of WhatsApp, Email or SMS")).toBeVisible()
})

test("analytics tabs carry the TEF caveat and count anyone who started", async ({ page }) => {
  await page.goto("/analytics")
  await expect(page.getByText("1,055 of 1,800", { exact: true })).toBeVisible()
  await expect(page.getByText("This is not an estimate or prediction of your TEF rating.", { exact: false }).first()).toBeVisible()
  await page.getByRole("tab", { name: "Engagement" }).click()
  await expect(page).toHaveURL("/analytics/engagement")
  await page.getByRole("tab", { name: "Subject and demographic" }).click()
  await expect(page).toHaveURL("/analytics/subjects")
  await page.getByRole("button", { name: "More filters" }).click()
  await page.getByLabel("Ethnicity").selectOption("Other")
  await expect(page.getByText("n<10").first()).toBeVisible()
})

test("analytics tabs: scores agree and every chart follows the filters", async ({ page }) => {
  const csv = async () => {
    const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Export CSV" }).click()])
    return readFileSync((await file.path())!, "utf8")
  }
  await page.goto("/analytics")
  await expect(page.getByText("166 graduates need support but have no adviser")).toBeVisible()
  expect(await csv()).toContain('"Progression","71.3","68.0","3.3","726"')
  await page.getByRole("button", { name: "Compare subjects for use of skills" }).click()
  await expect(page).toHaveURL("/analytics/subjects")
  await page.getByLabel("Subject", { exact: true }).selectOption("Nursing")
  await expect(page.locator(".an3 tbody tr")).toHaveCount(1)
  await expect(page.locator(".an3 tbody tr")).toContainText("62.6%")
  expect(await csv()).toContain('"Subject: Nursing"')

  await page.getByRole("tab", { name: "Engagement" }).click()
  await expect(page.getByText("201 students invited")).toBeVisible()
  await page.getByRole("button", { name: "Save as a list" }).click()
  await page.getByRole("button", { name: "Save list" }).click()
  await expect(page.getByText("List saved with 76 students. Find it in Lists.")).toBeVisible()
  await page.getByRole("button", { name: "Clear all" }).click()
  await expect(page.getByText("1,800 students invited")).toBeVisible()

  await page.getByRole("tab", { name: "Overview" }).click()
  await page.locator('[data-anstu="timing:overdue"]').click()
  await expect(page).toHaveURL("/analytics/students")
  await expect(page.getByText("Showing 50 of 72")).toBeVisible()
})

test("fixed example scores match the student records", async ({ page }) => {
  await page.goto(pathToFileURL("docs/design/portal-v2.html").href)
  const pairs = await page.evaluate(() =>
    // The prototype keeps these as script globals.
    (0, eval)(`[["prog","progression","o1"],["skills","skills","o2"]].map(([k, m, o]) => {
      const real = anGroup("", DONE_POOL, 1, BENCH_ALL).ind.find(x => x.k === k).v.toFixed(1), n = indKnown(DONE_POOL, k).length
      return { real, n, shown: [METRICS[m].value, YOY[m][2].toFixed(1) + "%", OBJECTIVES.find(x => x.id === o).value.toFixed(1) + "%"], denom: METRICS[m].denom }
    })`) as { real: string; n: number; shown: string[]; denom: string }[]
  )
  for (const p of pairs) {
    expect(p.shown).toEqual(p.shown.map(() => `${p.real}%`))
    expect(p.denom).toBe(`Valid answers (n=${p.n})`)
  }
})

test("individual students: the table and its counts follow the filters", async ({ page }) => {
  await page.goto("/traffic-lights")
  await expect(page).toHaveURL("/analytics/students")
  await expect(page.getByText("Showing 50 of 415")).toBeVisible()
  await expect(page.getByRole("switch", { name: "Include earnings" })).toHaveCount(0)
  await expect(page.locator(".isgrid")).toHaveCount(0)

  await page.getByLabel("List", { exact: true }).selectOption({ label: "Computing graduates" })
  await expect(page.getByText("Showing 50 of 60")).toBeVisible()
  await page.getByLabel("Mode", { exact: true }).selectOption("Part-time")
  await expect(page.getByRole("button", { name: "Remove List: Computing graduates" })).toBeVisible()
  await page.getByRole("button", { name: "Clear all" }).click()
  await page.getByLabel("Taught or registered", { exact: true }).selectOption("Registered")
  await expect(page.getByText("Showing 50 of 53")).toBeVisible()
  await page.getByRole("button", { name: "Clear all" }).click()

  await page.getByRole("button", { name: /^View/ }).click()
  await page.getByRole("button", { name: "Red in TEF and league tables" }).click()
  await page.keyboard.press("Escape")
  await expect(page.getByText("Showing 50 of 115")).toBeVisible()
  await page.getByPlaceholder("Name, student ID or course").fill("22004417")
  await expect(page.getByText("Showing 1 of 1")).toBeVisible()
  await page.getByRole("link", { name: "Amara Okafor" }).click()
  await expect(page).toHaveURL(/\/graduates\/amara/)
})

test("part-finished graduates show early lights that match the rule", async ({ page }) => {
  await page.goto("/analytics/students")
  await page.getByRole("button", { name: "More filters" }).click()
  await page.getByLabel("Survey", { exact: true }).selectOption("part")
  await expect(page.getByText("Showing 50 of 63")).toBeVisible()
  await expect(page.locator("#tlBody").getByText("Part-finished").first()).toBeVisible()
  await page.getByLabel("Survey", { exact: true }).selectOption("done")
  await expect(page.getByText("Showing 50 of 352")).toBeVisible()

  await page.goto(pathToFileURL("docs/design/portal-v2.html").href)
  const wrong = await page.evaluate(() => (0, eval)(`POOL.filter(g => (g.eng === "partial" || g.eng === "full") && ragFrom(gradAnswers(g).a, g.eng === "full")[0] !== g.rag).length`))
  expect(wrong).toBe(0)
})

test("individual students: export, save and draft use the filtered group", async ({ page }) => {
  await page.goto("/analytics/students")
  await page.getByRole("button", { name: "More filters" }).click()
  await page.getByLabel("Timing", { exact: true }).selectOption("overdue")
  await page.getByRole("button", { name: /^Red \d+/ }).click()
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Export CSV" }).click()])
  const text = readFileSync((await file.path())!, "utf8")
  expect(text.trim().split("\r\n")).toHaveLength(30)
  expect(text).not.toMatch(/@example\.com|\+44/)

  await page.getByRole("button", { name: "Save as list" }).click()
  await page.getByLabel("List name").fill("Urgent calls")
  await page.getByRole("button", { name: "Save list" }).click()
  await expect(page.getByText("List saved with 29 students. Find it in Lists.")).toBeVisible()

  await page.getByRole("button", { name: "Draft message to 29" }).click()
  await expect(page).toHaveURL(/\/campaigns\/.+\/audience\/p1/)
  await expect(page.getByText("Draft created for 29 students. Nothing was sent.")).toBeVisible()
})

test("the student invite checks the mobile before showing a name", async ({ page }) => {
  await page.goto("/preview/student-hub?invite=demo")
  await expect(page.getByRole("heading", { name: "Set up your Student Hub" })).toBeVisible()
  await expect(page.locator("#sheet")).not.toContainText("Alex")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("heading", { name: "Set up your Student Hub" })).toBeVisible()
  await page.getByRole("button", { name: "Text me a code" }).click()
  await page.locator('.otp-d[data-i="0"]').fill("000000")
  await expect(page.getByText(/That code doesn't match/)).toBeVisible()
})
