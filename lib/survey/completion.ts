export type QuestionPurpose = "regulation" | "feedback" | "general" | "business_intel"

export type RegulationProgress = {
  answered: number
  applicable: number
  pct: number
  complete: boolean
  otherOpen: boolean
}

/** Completion uses regulation questions that are still on the flow and on this path. */
export function regulationProgress(
  path: readonly string[],
  answered: readonly string[],
  onFlow: ReadonlySet<string>,
  purposeOf: (key: string) => QuestionPurpose,
): RegulationProgress {
  const done = new Set(answered)
  const applicableKeys = path.filter((key) => purposeOf(key) === "regulation" && onFlow.has(key))
  const answeredCount = applicableKeys.filter((key) => done.has(key)).length
  const applicable = applicableKeys.length
  const pct = applicable === 0 ? 0 : Math.round((answeredCount / applicable) * 100)
  const complete = applicable > 0 && answeredCount === applicable
  const otherOpen = path.some((key) => purposeOf(key) !== "regulation" && !done.has(key))
  return { answered: answeredCount, applicable, pct, complete, otherOpen }
}
