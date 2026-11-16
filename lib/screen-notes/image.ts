export const MAX_NOTE_IMAGE_BYTES = 2 * 1024 * 1024

export function decodeNoteImage(value: string) {
  const match = value.match(/^data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/=\s]+)$/)
  const encoded = (match ? match[1] : value).replace(/\s/g, "")
  if (!encoded || !/^[A-Za-z0-9+/=]+$/.test(encoded)) return null
  const buffer = Buffer.from(encoded, "base64")
  if (buffer.length === 0 || buffer.length > MAX_NOTE_IMAGE_BYTES) return null
  return buffer
}
