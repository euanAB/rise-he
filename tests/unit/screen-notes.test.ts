import { describe, expect, it } from "vitest"
import { cropSource } from "@/lib/screen-notes/crop"
import { decodeNoteImage, MAX_NOTE_IMAGE_BYTES } from "@/lib/screen-notes/image"
import { originFrom } from "@/lib/screen-notes/origin"
import { databasePrompt } from "@/lib/screen-notes/prompt"
import { readZohoEnv, zohoColumns } from "@/lib/screen-notes/zoho"

describe("screen note crop", () => {
  it("crops a viewport-sized capture at the dragged rectangle", () => {
    const source = cropSource(
      {
        imageWidth: 2000,
        imageHeight: 1000,
        clientWidth: 1000,
        clientHeight: 500,
        scrollWidth: 1000,
        scrollHeight: 500,
        scrollX: 0,
        scrollY: 0,
      },
      { left: 100, top: 40, width: 200, height: 80 },
    )
    expect(source).toMatchObject({ sx: 200, sy: 80, sw: 400, sh: 160, width: 400, height: 160 })
  })

  it("adds the page scroll when the capture is the full document", () => {
    const source = cropSource(
      {
        imageWidth: 1000,
        imageHeight: 4000,
        clientWidth: 1000,
        clientHeight: 800,
        scrollWidth: 1000,
        scrollHeight: 4000,
        scrollX: 0,
        scrollY: 500,
      },
      { left: 10, top: 20, width: 100, height: 50 },
    )
    expect(source.sy).toBe(520)
    expect(source.sx).toBe(10)
  })
})

describe("screen note image", () => {
  it("decodes a png data url and rejects an oversized picture", () => {
    expect(decodeNoteImage("data:image/png;base64,aGk=")?.toString()).toBe("hi")
    expect(decodeNoteImage("data:image/jpeg;base64,aGk=")?.toString()).toBe("hi")
    expect(decodeNoteImage("data:image/gif;base64,aGk=")).toBeNull()
    const huge = Buffer.alloc(MAX_NOTE_IMAGE_BYTES + 1).toString("base64")
    expect(decodeNoteImage(huge)).toBeNull()
    expect(decodeNoteImage("not-a-picture")).toBeNull()
  })
})

describe("Zoho note row", () => {
  it("stays disconnected until every credential is present", () => {
    expect(readZohoEnv({})).toBeNull()
  })

  it("sends the comment and a link, not the file", () => {
    const columns = zohoColumns({
      id: "6f1e2c8a-1b2c-4d3e-8f90-123456789abc",
      createdAt: new Date("2026-11-16T12:00:00Z"),
      author: "",
      comment: "The meter is clipped",
      path: "https://trusting-galois.217-154-51-81.plesk.page/analytics",
      title: "Analytics",
      imageUrl: "https://example.test/api/screen-notes/6f1e2c8a-1b2c-4d3e-8f90-123456789abc/image",
    })
    expect(columns["Image URL"]).toMatch(/\/image$/)
    expect(columns.Page).toBe("https://trusting-galois.217-154-51-81.plesk.page/analytics")
    expect(columns.Author).toBe("")
    expect(Object.keys(columns)).toEqual(["Note id", "Created at", "Author", "Comment", "Page", "Title", "Image URL"])
    expect(columns.Comment).toBe("The meter is clipped")
    expect(columns["Created at"]).toBe("2026-11-16 12:00:00")
    expect(JSON.stringify(columns)).not.toContain("base64")
  })
})

describe("note origin", () => {
  it("prefers the forwarded host", () => {
    const request = new Request("http://localhost:3000/api/screen-notes", {
      headers: { "x-forwarded-host": "trusting-galois.217-154-51-81.plesk.page", "x-forwarded-proto": "https" },
    })
    expect(originFrom(request)).toBe("https://trusting-galois.217-154-51-81.plesk.page")
  })
})

describe("database prompt", () => {
  it("tells the operator how to connect Postgres", () => {
    expect(databasePrompt("missing")).toContain("DATABASE_URL")
    expect(databasePrompt("missing")).toContain("127.0.0.1:5432/risehe")
    expect(databasePrompt("unreachable")).toContain("could not reach")
  })
})
