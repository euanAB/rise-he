import { describe, expect, it } from "vitest"
import { regulationProgress, type QuestionPurpose } from "@/lib/survey/completion"

const purposeOf = (key: string): QuestionPurpose => {
  const regulation = new Set(["activity", "empType", "jobTitle", "salary", "fitPlans", "useSkills"])
  if (regulation.has(key)) return "regulation"
  if (key === "life" || key === "helpful") return "feedback"
  return "business_intel"
}

const onFlow = new Set(["activity", "empType", "jobTitle", "salary", "fitPlans", "useSkills", "life", "jobStart"])

describe("regulation completion", () => {
  it("stays under 100% when the graduate stopped after salary", () => {
    const path = ["activity", "empType", "jobTitle", "jobStart", "salary", "fitPlans", "useSkills", "life"]
    const answered = ["activity", "empType", "jobTitle", "jobStart", "salary"]
    const progress = regulationProgress(path, answered, onFlow, purposeOf)
    expect(progress.complete).toBe(false)
    expect(progress.pct).toBeLessThan(100)
    expect(progress.answered).toBe(4)
    expect(progress.applicable).toBe(6)
  })

  it("is 100% when skills are answered and life satisfaction is still open", () => {
    const path = ["activity", "empType", "jobTitle", "salary", "fitPlans", "useSkills", "life"]
    const answered = ["activity", "empType", "jobTitle", "salary", "fitPlans", "useSkills"]
    const progress = regulationProgress(path, answered, onFlow, purposeOf)
    expect(progress).toMatchObject({ answered: 6, applicable: 6, pct: 100, complete: true, otherOpen: true })
  })

  it("does not wait on a regulation question that is off this branch", () => {
    const education = new Set(["activity", "fitPlans", "useSkills", "life"])
    const path = ["activity", "eduLevel", "fitPlans", "useSkills", "life"]
    const answered = ["activity", "eduLevel", "fitPlans", "useSkills"]
    const progress = regulationProgress(path, answered, education, purposeOf)
    expect(progress.complete).toBe(true)
    expect(progress.applicable).toBe(3)
  })
})
