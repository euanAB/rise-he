export type CropBox = { left: number; top: number; width: number; height: number }

export type CropFrame = {
  imageWidth: number
  imageHeight: number
  clientWidth: number
  clientHeight: number
  scrollWidth: number
  scrollHeight: number
  scrollX: number
  scrollY: number
}

export function cropSource(frame: CropFrame, rect: CropBox) {
  const fullHeight = frame.imageHeight > frame.clientHeight * 1.5
  const scaleX = frame.imageWidth / Math.max(frame.clientWidth, 1)
  const scaleY = fullHeight
    ? frame.imageHeight / Math.max(frame.scrollHeight, 1)
    : frame.imageHeight / Math.max(frame.clientHeight, 1)
  const sx = Math.max(0, (fullHeight ? frame.scrollX + rect.left : rect.left) * scaleX)
  const sy = Math.max(0, (fullHeight ? frame.scrollY + rect.top : rect.top) * scaleY)
  const sw = Math.max(1, Math.min(frame.imageWidth - sx, rect.width * scaleX))
  const sh = Math.max(1, Math.min(frame.imageHeight - sy, rect.height * scaleY))
  return { sx, sy, sw, sh, width: Math.max(1, Math.round(sw)), height: Math.max(1, Math.round(sh)) }
}
