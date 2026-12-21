import { describe, expect, it } from "vitest"
import {
  alignmentPositions,
  dataCodewords,
  encodeQr,
  formatBits,
  functionPatterns,
  qrSvgPath,
  rsDivisor,
  rsRemainder,
  versionBits,
  versionFor,
  type QrCode,
} from "@/lib/qr"

/* Level M block layout, written out again here so the decoder does not reuse the encoder's tables. */
const M_BLOCKS: Record<number, { blocks: number; ecc: number }> = {
  1: { blocks: 1, ecc: 10 }, 2: { blocks: 1, ecc: 16 }, 3: { blocks: 1, ecc: 26 }, 4: { blocks: 2, ecc: 18 }, 5: { blocks: 2, ecc: 24 },
  6: { blocks: 4, ecc: 16 }, 7: { blocks: 4, ecc: 18 }, 8: { blocks: 4, ecc: 22 }, 9: { blocks: 5, ecc: 22 }, 10: { blocks: 5, ecc: 26 },
}
/* Mask conditions as listed in ISO/IEC 18004 (i = row, j = column). */
const SPEC_MASKS = [
  (i: number, j: number) => (i + j) % 2 === 0,
  (i: number) => i % 2 === 0,
  (_i: number, j: number) => j % 3 === 0,
  (i: number, j: number) => (i + j) % 3 === 0,
  (i: number, j: number) => (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0,
  (i: number, j: number) => ((i * j) % 2) + ((i * j) % 3) === 0,
  (i: number, j: number) => (((i * j) % 2) + ((i * j) % 3)) % 2 === 0,
  (i: number, j: number) => (((i + j) % 2) + ((i * j) % 3)) % 2 === 0,
]

function readFormat(m: boolean[][], copy: 1 | 2): number {
  const s = m.length
  const at: Array<[number, number]> = copy === 1
    ? [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]]
    : [...Array.from({ length: 8 }, (_, i): [number, number] => [s - 1 - i, 8]), ...Array.from({ length: 7 }, (_, i): [number, number] => [8, s - 7 + i])]
  return at.reduce((v, [x, y], i) => v | (Number(m[y][x]) << i), 0)
}

/** Reads a code back: format, unmask, zigzag, de-interleave, check error correction, decode bytes. */
function decode(code: QrCode): string {
  const m = code.modules, s = m.length, version = (s - 17) / 4
  const format = readFormat(m, 1)
  expect(readFormat(m, 2)).toBe(format)
  const data = (format ^ 0x5412) >>> 10
  expect(data >>> 3).toBe(0) // level M
  const mask = data & 7
  expect(formatBits(mask)).toBe(format)
  const isFn = functionPatterns(version).isFunction
  const bits: boolean[] = []
  let upward = true
  for (let right = s - 1; right > 0; right -= 2) {
    if (right === 6) right--
    for (let k = 0; k < s; k++) {
      const y = upward ? s - 1 - k : k
      for (const x of [right, right - 1]) {
        if (!isFn[y][x]) bits.push(m[y][x] !== SPEC_MASKS[mask](y, x))
      }
    }
    upward = !upward
  }
  const codewords: number[] = []
  for (let i = 0; i + 8 <= bits.length; i += 8) codewords.push(bits.slice(i, i + 8).reduce((b, v) => (b << 1) | Number(v), 0))
  const { blocks: nb, ecc } = M_BLOCKS[version]
  const shortLen = Math.floor(codewords.length / nb), numShort = nb - (codewords.length % nb), dataShort = shortLen - ecc
  const dataBlocks: number[][] = Array.from({ length: nb }, () => [])
  const eccBlocks: number[][] = Array.from({ length: nb }, () => [])
  let idx = 0
  for (let i = 0; i <= dataShort; i++) for (let j = 0; j < nb; j++) if (i < dataShort || j >= numShort) dataBlocks[j].push(codewords[idx++])
  for (let i = 0; i < ecc; i++) for (let j = 0; j < nb; j++) eccBlocks[j].push(codewords[idx++])
  dataBlocks.forEach((block, j) => expect(rsRemainder(block, rsDivisor(ecc))).toEqual(eccBlocks[j]))
  const stream = dataBlocks.flat().flatMap((b) => Array.from({ length: 8 }, (_, i) => (b >>> (7 - i)) & 1))
  const read = (pos: number, len: number) => stream.slice(pos, pos + len).reduce((v, b) => (v << 1) | b, 0)
  expect(read(0, 4)).toBe(0b0100)
  const cb = version < 10 ? 8 : 16
  const length = read(4, cb)
  const bytes = Array.from({ length }, (_, i) => read(4 + cb + i * 8, 8))
  return new TextDecoder().decode(new Uint8Array(bytes))
}

describe("QR code encoder", () => {
  it("matches the published HELLO WORLD 1-M error correction codewords", () => {
    const data = [32, 91, 11, 120, 209, 114, 220, 77, 67, 64, 236, 17, 236, 17, 236, 17]
    expect(rsRemainder(data, rsDivisor(10))).toEqual([196, 35, 39, 119, 235, 215, 231, 226, 93, 23])
  })

  it("matches the published format and version information", () => {
    expect(formatBits(0).toString(2).padStart(15, "0")).toBe("101010000010010") // M, mask 0
    expect(formatBits(0, 1).toString(2).padStart(15, "0")).toBe("111011111000100") // L, mask 0
    expect(versionBits(7)).toBe(0x07c94)
  })

  it("uses the level M capacities and alignment positions from the standard", () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(dataCodewords)).toEqual([16, 28, 44, 64, 86, 108, 124, 154, 182, 216])
    expect(alignmentPositions(2)).toEqual([6, 18])
    expect(alignmentPositions(7)).toEqual([6, 22, 38])
    expect(alignmentPositions(10)).toEqual([6, 28, 50])
  })

  it("picks the smallest version that fits", () => {
    expect(versionFor(14)).toBe(1)
    expect(versionFor(15)).toBe(2)
    expect(versionFor(213)).toBe(10)
    expect(() => versionFor(214)).toThrow()
  })

  it.each([
    "http://192.168.1.24:3000/preview/student-hub",
    "https://bucks.risehe.example/preview/student-hub",
    "HELLO",
    "x".repeat(150),
    `https://example.com/${"long-path/".repeat(19)}`,
  ])("reads back %s", (text) => {
    const code = encodeQr(text)
    expect(code.size).toBe(code.version * 4 + 17)
    expect(decode(code)).toBe(text)
  })

  it("reads back under every mask", () => {
    for (let mask = 0; mask < 8; mask++) {
      const code = encodeQr("http://10.0.0.7:3000/preview/student-hub", mask)
      expect(code.mask).toBe(mask)
      expect(decode(code)).toBe("http://10.0.0.7:3000/preview/student-hub")
    }
  })

  it("draws finder patterns in three corners and a quiet zone in the SVG", () => {
    const code = encodeQr("HELLO")
    const m = code.modules, s = code.size
    for (const [x, y] of [[0, 0], [s - 7, 0], [0, s - 7]]) {
      expect(m[y][x] && m[y + 6][x + 6] && m[y + 3][x + 3]).toBe(true)
      expect(m[y + 1][x + 1]).toBe(false)
    }
    expect(qrSvgPath(code).startsWith("M4 4h7v1h-7z")).toBe(true)
  })
})
