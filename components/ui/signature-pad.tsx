"use client"

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react"
import { Eraser } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Point = { x: number; y: number }

export type SignaturePadHandle = {
  exportPng: () => string | null
  clear: () => void
  hasStroke: () => boolean
}

function getPoint(canvas: HTMLCanvasElement, clientX: number, clientY: number): Point {
  const rect = canvas.getBoundingClientRect()
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  }
}

export const SignaturePad = forwardRef<
  SignaturePadHandle,
  {
    className?: string
    disabled?: boolean
    onChange?: (hasStroke: boolean) => void
  }
>(function SignaturePad({ className, disabled, onChange }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const lastRef = useRef<Point | null>(null)
  const hasStrokeRef = useRef(false)
  const [hasStroke, setHasStroke] = useState(false)

  const notifyChange = useCallback(
    (next: boolean) => {
      hasStrokeRef.current = next
      setHasStroke(next)
      onChange?.(next)
    },
    [onChange],
  )

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.max(1, Math.floor(rect.width * dpr))
    canvas.height = Math.max(1, Math.floor(rect.height * dpr))
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.lineWidth = 2.2
    ctx.strokeStyle = "#141823"
    ctx.fillStyle = "#141823"
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    resizeCanvas()
    const observer = new ResizeObserver(() => resizeCanvas())
    observer.observe(canvas)

    window.addEventListener("resize", resizeCanvas)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [resizeCanvas])

  const clear = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    notifyChange(false)
  }, [notifyChange])

  const exportPng = useCallback((): string | null => {
    if (!hasStrokeRef.current) return null
    const canvas = canvasRef.current
    if (!canvas) return null
    return canvas.toDataURL("image/png")
  }, [])

  useImperativeHandle(ref, () => ({
    exportPng,
    clear,
    hasStroke: () => hasStrokeRef.current,
  }), [clear, exportPng])

  const strokeTo = useCallback((point: Point) => {
    const canvas = canvasRef.current
    const last = lastRef.current
    if (!canvas || !last) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.beginPath()
    ctx.moveTo(last.x, last.y)
    ctx.lineTo(point.x, point.y)
    ctx.stroke()
    lastRef.current = point
    notifyChange(true)
  }, [notifyChange])

  const dotAt = useCallback((point: Point) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.beginPath()
    ctx.arc(point.x, point.y, ctx.lineWidth / 2, 0, Math.PI * 2)
    ctx.fill()
    notifyChange(true)
  }, [notifyChange])

  const startDraw = useCallback(
    (point: Point) => {
      if (disabled) return
      drawingRef.current = true
      lastRef.current = point
      dotAt(point)
    },
    [disabled, dotAt],
  )

  const endDraw = useCallback(() => {
    drawingRef.current = false
    lastRef.current = null
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const pad = canvas

    function onPointerDown(e: PointerEvent) {
      if (disabled) return
      pad.setPointerCapture(e.pointerId)
      startDraw(getPoint(pad, e.clientX, e.clientY))
    }

    function onPointerMove(e: PointerEvent) {
      if (!drawingRef.current || disabled) return
      strokeTo(getPoint(pad, e.clientX, e.clientY))
    }

    function onPointerUp(e: PointerEvent) {
      if (pad.hasPointerCapture(e.pointerId)) pad.releasePointerCapture(e.pointerId)
      endDraw()
    }

    canvas.addEventListener("pointerdown", onPointerDown)
    canvas.addEventListener("pointermove", onPointerMove)
    canvas.addEventListener("pointerup", onPointerUp)
    canvas.addEventListener("pointercancel", onPointerUp)

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown)
      canvas.removeEventListener("pointermove", onPointerMove)
      canvas.removeEventListener("pointerup", onPointerUp)
      canvas.removeEventListener("pointercancel", onPointerUp)
    }
  }, [disabled, endDraw, startDraw, strokeTo])

  return (
    <div className={cn("space-y-2", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border-2 border-dashed bg-white",
          disabled ? "border-muted opacity-60" : "border-border",
        )}
      >
        <canvas
          ref={canvasRef}
          className={cn("block h-36 w-full touch-none", disabled && "pointer-events-none")}
          aria-label="Draw your signature"
        />
        {!hasStroke && !disabled ? (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
            Sign here with your mouse or finger
          </span>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">Use your pen, mouse, or finger to sign above.</p>
        <Button type="button" variant="ghost" size="sm" className="h-7 text-xs" onClick={clear} disabled={disabled || !hasStroke}>
          <Eraser className="h-3.5 w-3.5" /> Clear
        </Button>
      </div>
    </div>
  )
})
