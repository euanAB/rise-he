import { describe, expect, it } from "vitest"
import { GRADUATES } from "@/lib/demo/data"
import { lensValues, matchesSupport, nextKind, parseLens, parseSupport } from "@/lib/demo/report-lens"

describe("report lens", () => {
  it("keeps example student IDs as 22 plus six digits", () => {
    const ids = GRADUATES.map((graduate) => graduate.sid)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^22\d{6}$/)
  })

  it("filters each goal without merging the two lights", () => {
    const sofia = GRADUATES.find((graduate) => graduate.id === "sofia")!
    const noah = GRADUATES.find((graduate) => graduate.id === "noah")!
    expect(parseLens("tef")).toBe("tef")
    expect(parseLens("nope")).toBe("both")
    expect(parseSupport("amber")).toBe("amber")
    expect(parseSupport("none")).toBe("")
    expect(matchesSupport(sofia, "both", "")).toBe(true)
    expect(matchesSupport(sofia, "tef", "red")).toBe(false)
    expect(lensValues(noah, "both")).toEqual(["amber", "red"])
    expect(matchesSupport(noah, "tef", "amber")).toBe(true)
    expect(matchesSupport(noah, "tef", "red")).toBe(false)
    expect(matchesSupport(noah, "uni", "red")).toBe(true)
    expect(matchesSupport(noah, "both", "red")).toBe(true)
    expect(matchesSupport(noah, "both", "green")).toBe(false)
  })

  it("reads the next-action sentence as a kind", () => {
    expect(nextKind("No action — ready for the Jisc survey")).toBe("done")
    expect(nextKind("WhatsApp reminder goes out in about 6 hours")).toBe("automatic")
    expect(nextKind("Call and carry on from the saved question")).toBe("call")
    expect(nextKind("No messages — they opted out")).toBe("none")
    for (const graduate of GRADUATES) {
      expect(graduate.next.startsWith("Nothing:")).toBe(false)
      expect(graduate.next.includes("(automatic)")).toBe(false)
    }
  })
})
