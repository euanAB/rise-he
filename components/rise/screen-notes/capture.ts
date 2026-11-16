import { domToBlob } from "modern-screenshot"
import { cropSource, type CropBox } from "@/lib/screen-notes/crop"

type Shot = { sx: number; sy: number; sw: number; sh: number; width: number; height: number }

/** Matches the API limit in lib/screen-notes/image.ts. */
const MAX_SCREEN_BYTES = 2 * 1024 * 1024

function dataBytes(url: string) {
  const body = url.slice(url.indexOf(",") + 1)
  return Math.floor((body.length * 3) / 4)
}

function drawCrop(bitmap: ImageBitmap, source: Shot, scale: number) {
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(source.width * scale))
  canvas.height = Math.max(1, Math.round(source.height * scale))
  const context = canvas.getContext("2d")
  if (!context) throw new Error("The picture could not be cropped.")
  context.drawImage(bitmap, source.sx, source.sy, source.sw, source.sh, 0, 0, canvas.width, canvas.height)
  return canvas
}

function viewportJpeg(bitmap: ImageBitmap, source: Shot) {
  let scale = 1
  let quality = 0.72
  let url = ""
  for (let attempt = 0; attempt < 8; attempt += 1) {
    url = drawCrop(bitmap, source, scale).toDataURL("image/jpeg", quality)
    if (dataBytes(url) <= MAX_SCREEN_BYTES) return url
    scale *= 0.75
    quality = Math.max(0.5, quality - 0.06)
  }
  return url
}

function snippetPng(bitmap: ImageBitmap, source: Shot) {
  let scale = 1
  let url = ""
  for (let attempt = 0; attempt < 8; attempt += 1) {
    url = drawCrop(bitmap, source, scale).toDataURL("image/png")
    if (dataBytes(url) <= MAX_SCREEN_BYTES) return url
    scale *= 0.75
  }
  return url
}

function markScrollers() {
  const marked: HTMLElement[] = []
  document.querySelectorAll<HTMLElement>("*").forEach((element) => {
    if (element.closest("[data-note-ui]")) return
    const style = getComputedStyle(element)
    const scrolls = /(auto|scroll)/.test(`${style.overflow}${style.overflowX}${style.overflowY}`)
    if (!scrolls || (element.scrollTop < 1 && element.scrollLeft < 1)) return
    element.dataset.noteScroll = `${element.scrollLeft},${element.scrollTop}`
    marked.push(element)
  })
  return () => {
    marked.forEach((element) => {
      delete element.dataset.noteScroll
    })
  }
}

function settleScroll(node: Node) {
  if (!(node instanceof HTMLElement) || !node.dataset.noteScroll) return
  const [x, y] = node.dataset.noteScroll.split(",").map(Number)
  node.style.overflow = "hidden"
  for (const child of node.children) {
    if (!(child instanceof HTMLElement)) continue
    const previous = child.style.transform
    child.style.transform = `translate(${-x || 0}px, ${-y || 0}px)${previous ? ` ${previous}` : ""}`
  }
  delete node.dataset.noteScroll
}

function swapCanvases() {
  const swaps: Array<{ canvas: HTMLCanvasElement; image: HTMLImageElement }> = []
  document.querySelectorAll("canvas").forEach((canvas) => {
    if (canvas.closest("[data-note-ui]")) return
    try {
      const image = document.createElement("img")
      image.src = canvas.toDataURL("image/png")
      image.alt = ""
      const box = canvas.getBoundingClientRect()
      image.style.cssText = canvas.style.cssText
      image.style.width = `${box.width}px`
      image.style.height = `${box.height}px`
      canvas.replaceWith(image)
      swaps.push({ canvas, image })
    } catch {
      /* A tainted canvas cannot be copied. The chart is left as drawn. */
    }
  })
  return () => {
    swaps.forEach(({ canvas, image }) => image.replaceWith(canvas))
  }
}

export async function captureSelection(rect: CropBox) {
  const restoreScroll = markScrollers()
  const restoreCanvas = swapCanvases()
  const hidden: HTMLElement[] = []
  document.querySelectorAll<HTMLElement>("[data-note-ui]").forEach((element) => {
    element.style.visibility = "hidden"
    hidden.push(element)
  })
  try {
    const blob = await domToBlob(document.documentElement, {
      scale: Math.min(window.devicePixelRatio || 1, 2),
      backgroundColor: getComputedStyle(document.body).backgroundColor || null,
      filter: (node) => !(node instanceof Element && node.closest("[data-note-ui]")),
      onCloneNode: settleScroll,
    })
    const bitmap = await createImageBitmap(blob)
    const root = document.documentElement
    const frame = {
      imageWidth: bitmap.width,
      imageHeight: bitmap.height,
      clientWidth: root.clientWidth,
      clientHeight: root.clientHeight,
      scrollWidth: root.scrollWidth,
      scrollHeight: root.scrollHeight,
      scrollX: window.scrollX,
      scrollY: window.scrollY,
    }
    const snippet = cropSource(frame, rect)
    const screen = cropSource(frame, { left: 0, top: 0, width: root.clientWidth, height: root.clientHeight })
    const snippetUrl = snippetPng(bitmap, snippet)
    const screenUrl = viewportJpeg(bitmap, screen)
    bitmap.close()
    return { screen: screenUrl, snippet: snippetUrl }
  } finally {
    hidden.forEach((element) => {
      element.style.visibility = ""
    })
    restoreCanvas()
    restoreScroll()
  }
}
