/**
 * A small QR code encoder for preview links: byte mode, error correction level M,
 * versions 1 to 10 (up to 213 bytes). It follows ISO/IEC 18004, laid out the same
 * way as Project Nayuki's reference encoder, so no QR package is needed.
 */

export const QR_MAX_VERSION = 10

/* Error correction level M, by version (index 0 unused). */
const ECC_PER_BLOCK = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26]
const NUM_BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5]
const ECC_FORMAT_M = 0 // format bits for level M

export type QrCode = {
  version: number
  size: number
  mask: number
  /** modules[y][x], true is a dark module */
  modules: boolean[][]
}

export const qrSize = (version: number) => version * 4 + 17

/** Modules left for data and error correction once the fixed patterns are drawn. */
export function rawDataModules(version: number): number {
  let result = (16 * version + 128) * version + 64
  if (version >= 2) {
    const numAlign = Math.floor(version / 7) + 2
    result -= (25 * numAlign - 10) * numAlign - 55
    if (version >= 7) result -= 36
  }
  return result
}

export function dataCodewords(version: number): number {
  return Math.floor(rawDataModules(version) / 8) - ECC_PER_BLOCK[version] * NUM_BLOCKS[version]
}

const countBits = (version: number) => (version < 10 ? 8 : 16)

export function versionFor(byteLength: number): number {
  for (let v = 1; v <= QR_MAX_VERSION; v++) {
    if (4 + countBits(v) + byteLength * 8 <= dataCodewords(v) * 8) return v
  }
  throw new Error(`Text is too long for a version ${QR_MAX_VERSION} QR code`)
}

export function alignmentPositions(version: number): number[] {
  if (version === 1) return []
  const numAlign = Math.floor(version / 7) + 2
  const step = Math.ceil((version * 4 + 4) / (numAlign * 2 - 2)) * 2
  const result = [6]
  for (let pos = qrSize(version) - 7; result.length < numAlign; pos -= step) result.splice(1, 0, pos)
  return result
}

/* ---------- Reed-Solomon over GF(256), polynomial 0x11D ---------- */

export function gfMultiply(x: number, y: number): number {
  let z = 0
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d)
    z ^= ((y >>> i) & 1) * x
  }
  return z & 0xff
}

export function rsDivisor(degree: number): number[] {
  const result = new Array<number>(degree).fill(0)
  result[degree - 1] = 1
  let root = 1
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < result.length; j++) {
      result[j] = gfMultiply(result[j], root)
      if (j + 1 < result.length) result[j] ^= result[j + 1]
    }
    root = gfMultiply(root, 0x02)
  }
  return result
}

export function rsRemainder(data: readonly number[], divisor: readonly number[]): number[] {
  const result = divisor.map(() => 0)
  for (const b of data) {
    const factor = b ^ (result.shift() as number)
    result.push(0)
    divisor.forEach((coef, i) => {
      result[i] ^= gfMultiply(coef, factor)
    })
  }
  return result
}

/* ---------- Data, padding and interleaving ---------- */

export function dataCodewordsFor(bytes: readonly number[], version: number): number[] {
  const bits: number[] = []
  const push = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1)
  }
  push(0b0100, 4) // byte mode
  push(bytes.length, countBits(version))
  bytes.forEach((b) => push(b, 8))
  const capacity = dataCodewords(version) * 8
  push(0, Math.min(4, capacity - bits.length))
  push(0, (8 - (bits.length % 8)) % 8)
  for (let pad = 0xec; bits.length < capacity; pad ^= 0xec ^ 0x11) push(pad, 8)
  const out: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]
    out.push(b)
  }
  return out
}

export function withErrorCorrection(data: readonly number[], version: number): number[] {
  const numBlocks = NUM_BLOCKS[version]
  const blockEccLen = ECC_PER_BLOCK[version]
  const rawCodewords = Math.floor(rawDataModules(version) / 8)
  const numShortBlocks = numBlocks - (rawCodewords % numBlocks)
  const shortBlockLen = Math.floor(rawCodewords / numBlocks)
  const divisor = rsDivisor(blockEccLen)
  const blocks: number[][] = []
  for (let i = 0, k = 0; i < numBlocks; i++) {
    const dat = data.slice(k, k + shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1))
    k += dat.length
    const ecc = rsRemainder(dat, divisor)
    if (i < numShortBlocks) dat.push(0) // placeholder, skipped below
    blocks.push(dat.concat(ecc))
  }
  const result: number[] = []
  for (let i = 0; i < blocks[0].length; i++) {
    blocks.forEach((block, j) => {
      if (i !== shortBlockLen - blockEccLen || j >= numShortBlocks) result.push(block[i])
    })
  }
  return result
}

/* ---------- Format and version information ---------- */

export function formatBits(mask: number, eccFormat = ECC_FORMAT_M): number {
  const data = (eccFormat << 3) | mask
  let rem = data
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537)
  return ((data << 10) | rem) ^ 0x5412
}

export function versionBits(version: number): number {
  let rem = version
  for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25)
  return (version << 12) | rem
}

const bit = (value: number, i: number) => ((value >>> i) & 1) !== 0

export const MASKS: ReadonlyArray<(x: number, y: number) => boolean> = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
]

/* ---------- Matrix ---------- */

type Grid = { size: number; modules: boolean[][]; isFunction: boolean[][] }

function newGrid(version: number): Grid {
  const size = qrSize(version)
  const make = () => Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  return { size, modules: make(), isFunction: make() }
}

function setFn(g: Grid, x: number, y: number, dark: boolean) {
  g.modules[y][x] = dark
  g.isFunction[y][x] = true
}

function drawFormat(g: Grid, mask: number) {
  const bits = formatBits(mask)
  const s = g.size
  for (let i = 0; i <= 5; i++) setFn(g, 8, i, bit(bits, i))
  setFn(g, 8, 7, bit(bits, 6))
  setFn(g, 8, 8, bit(bits, 7))
  setFn(g, 7, 8, bit(bits, 8))
  for (let i = 9; i < 15; i++) setFn(g, 14 - i, 8, bit(bits, i))
  for (let i = 0; i < 8; i++) setFn(g, s - 1 - i, 8, bit(bits, i))
  for (let i = 8; i < 15; i++) setFn(g, 8, s - 15 + i, bit(bits, i))
  setFn(g, 8, s - 8, true) // the dark module
}

/** Draws every fixed pattern; isFunction marks the modules data must skip. */
export function functionPatterns(version: number): Grid {
  const g = newGrid(version)
  const s = g.size
  for (let i = 0; i < s; i++) {
    setFn(g, 6, i, i % 2 === 0)
    setFn(g, i, 6, i % 2 === 0)
  }
  for (const [cx, cy] of [[3, 3], [s - 4, 3], [3, s - 4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx, y = cy + dy
        if (x < 0 || y < 0 || x >= s || y >= s) continue
        const dist = Math.max(Math.abs(dx), Math.abs(dy))
        setFn(g, x, y, dist !== 2 && dist !== 4)
      }
    }
  }
  const align = alignmentPositions(version)
  const last = align.length - 1
  align.forEach((ay, i) => {
    align.forEach((ax, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) setFn(g, ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
      }
    })
  })
  drawFormat(g, 0) // reserves the format areas; redrawn with the real mask
  if (version >= 7) {
    const bits = versionBits(version)
    for (let i = 0; i < 18; i++) {
      const a = s - 11 + (i % 3), b = Math.floor(i / 3)
      setFn(g, a, b, bit(bits, i))
      setFn(g, b, a, bit(bits, i))
    }
  }
  return g
}

/** The order data modules are filled in: two-column zigzag from the bottom right. */
export function dataModuleOrder(isFunction: boolean[][]): Array<[number, number]> {
  const size = isFunction.length
  const order: Array<[number, number]> = []
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j
        const upward = ((right + 1) & 2) === 0
        const y = upward ? size - 1 - vert : vert
        if (!isFunction[y][x]) order.push([x, y])
      }
    }
  }
  return order
}

function penalty(m: boolean[][]): number {
  const s = m.length
  let score = 0
  const line = (get: (i: number) => boolean) => {
    let run = 1
    for (let i = 1; i <= s; i++) {
      if (i < s && get(i) === get(i - 1)) run++
      else {
        if (run >= 5) score += 3 + (run - 5)
        run = 1
      }
    }
    const pattern = (offset: number, p: string) => p.split("").every((c, k) => get(offset + k) === (c === "1"))
    for (let i = 0; i + 11 <= s; i++) {
      if (pattern(i, "10111010000") || pattern(i, "00001011101")) score += 40
    }
  }
  for (let y = 0; y < s; y++) line((x) => m[y][x])
  for (let x = 0; x < s; x++) line((y) => m[y][x])
  for (let y = 0; y < s - 1; y++) {
    for (let x = 0; x < s - 1; x++) {
      const c = m[y][x]
      if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) score += 3
    }
  }
  const dark = m.reduce((n, row) => n + row.filter(Boolean).length, 0)
  const total = s * s
  score += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10
  return score
}

export function encodeQr(text: string, forceMask?: number): QrCode {
  const bytes = Array.from(new TextEncoder().encode(text))
  const version = versionFor(bytes.length)
  const codewords = withErrorCorrection(dataCodewordsFor(bytes, version), version)
  const base = functionPatterns(version)
  const order = dataModuleOrder(base.isFunction)
  const unmasked = base.modules.map((row) => row.slice())
  order.forEach(([x, y], i) => {
    unmasked[y][x] = i < codewords.length * 8 && bit(codewords[i >>> 3], 7 - (i & 7))
  })
  let best: QrCode | null = null
  let bestScore = Infinity
  const masks = forceMask === undefined ? [0, 1, 2, 3, 4, 5, 6, 7] : [forceMask]
  for (const mask of masks) {
    const g: Grid = { size: base.size, modules: unmasked.map((row) => row.slice()), isFunction: base.isFunction.map((row) => row.slice()) }
    order.forEach(([x, y]) => {
      if (MASKS[mask](x, y)) g.modules[y][x] = !g.modules[y][x]
    })
    drawFormat(g, mask)
    const score = penalty(g.modules)
    if (score < bestScore) {
      bestScore = score
      best = { version, size: g.size, mask, modules: g.modules }
    }
  }
  return best as QrCode
}

/** One SVG path for every dark module, with a quiet zone of `margin` modules. */
export function qrSvgPath(code: QrCode, margin = 4): string {
  let d = ""
  code.modules.forEach((row, y) => {
    let x = 0
    while (x < code.size) {
      if (!row[x]) { x++; continue }
      const start = x
      while (x < code.size && row[x]) x++
      d += `M${start + margin} ${y + margin}h${x - start}v1h${start - x}z`
    }
  })
  return d
}
