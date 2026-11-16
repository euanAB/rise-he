"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export type SheetFilter = {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}

export type SheetColumn<T> = {
  id: string
  label: string
  frozen?: boolean
  sortValue?: (row: T) => string | number
  filter?: SheetFilter
  render: (row: T) => React.ReactNode
}

export type SheetRow<T> = {
  id: string
  group?: { title: string; detail?: string }
  data?: T
}

type DataSheetProps<T> = {
  sheetId: string
  rows: SheetRow<T>[]
  columns: SheetColumn<T>[]
  onReview?: (row: T) => void
  review?: React.ReactNode
  reviewOpen?: boolean
  onReviewOpenChange?: (open: boolean) => void
  empty?: string
  minWidth?: string
}

function storedOrder(sheetId: string, fallback: string[]) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(`rise-sheet:${sheetId}`) || "null")
    if (!Array.isArray(saved)) return fallback
    const known = saved.filter((id): id is string => typeof id === "string" && fallback.includes(id))
    const missing = fallback.filter((id) => !known.includes(id))
    const order = [...known, ...missing]
    const frozen = fallback[0]
    return order[0] === frozen ? order : [frozen, ...order.filter((id) => id !== frozen)]
  } catch {
    return fallback
  }
}

export function DataSheet<T>({
  sheetId,
  rows,
  columns,
  onReview,
  review,
  reviewOpen = false,
  onReviewOpenChange,
  empty = "Nothing matches this cut.",
  minWidth = "1100px",
}: DataSheetProps<T>) {
  const fallback = columns.map((column) => column.id).join("|")
  const [order, setOrder] = useState<string[]>(() => columns.map((column) => column.id))
  const [sort, setSort] = useState<{ id: string; dir: 1 | -1 } | null>(null)
  const [panning, setPanning] = useState(false)
  const [dragId, setDragId] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const panned = useRef(false)

  useEffect(() => {
    const ids = fallback.split("|")
    setOrder(storedOrder(sheetId, ids))
  }, [sheetId, fallback])

  const byId = useMemo(() => new Map(columns.map((column) => [column.id, column])), [columns])
  const ordered = order.map((id) => byId.get(id)).filter((column): column is SheetColumn<T> => !!column)

  const visible = useMemo(() => {
    const groups = rows.some((row) => row.group)
    if (!sort || groups) return rows
    const column = byId.get(sort.id)
    if (!column?.sortValue) return rows
    const data = rows.filter((row) => row.data)
    const sorted = [...data].sort((a, b) => {
      const left = column.sortValue!(a.data as T)
      const right = column.sortValue!(b.data as T)
      const compared = typeof left === "string" || typeof right === "string" ? String(left).localeCompare(String(right)) : Number(left) - Number(right)
      return compared * sort.dir
    })
    return sorted
  }, [rows, sort, byId])

  function persist(next: string[]) {
    setOrder(next)
    sessionStorage.setItem(`rise-sheet:${sheetId}`, JSON.stringify(next))
  }

  function onHeaderPointerDown(event: React.PointerEvent<HTMLTableCellElement>, column: SheetColumn<T>) {
    if (event.pointerType === "touch") return
    if ((event.target as HTMLElement).closest("select,button,a,input")) return
    const startX = event.clientX
    const startY = event.clientY
    let moved = false
    const move = (ev: PointerEvent) => {
      if (column.frozen) return
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) {
        moved = true
        setDragId(column.id)
      }
    }
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      setDragId(null)
      if (!moved) {
        if (!column.sortValue) return
        setSort((current) => (current?.id === column.id ? { id: column.id, dir: current.dir === 1 ? -1 : 1 } : { id: column.id, dir: 1 }))
        return
      }
      const target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("th[data-col]")
      const targetId = target instanceof HTMLElement ? target.dataset.col : ""
      if (!targetId || targetId === column.id || targetId === ordered[0]?.id) return
      const next = order.filter((id) => id !== column.id)
      const index = next.indexOf(targetId)
      if (index < 0) return
      next.splice(index, 0, column.id)
      const frozen = ordered.find((item) => item.frozen)?.id
      persist(frozen && next[0] !== frozen ? [frozen, ...next.filter((id) => id !== frozen)] : next)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
  }

  function onSheetPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return
    if ((event.target as HTMLElement).closest("a,button,select,input,label,th")) return
    const node = scroller.current
    if (!node) return
    const startX = event.clientX
    const startY = event.clientY
    const left = node.scrollLeft
    const top = node.scrollTop
    panned.current = false
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX
      const dy = ev.clientY - startY
      if (!panned.current && Math.hypot(dx, dy) < 5) return
      panned.current = true
      setPanning(true)
      node.scrollLeft = left - dx
      node.scrollTop = top - dy
    }
    const up = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      setPanning(false)
      if (panned.current) {
        const stop = (ev: Event) => {
          ev.stopPropagation()
          ev.preventDefault()
          window.removeEventListener("click", stop, true)
        }
        window.addEventListener("click", stop, true)
      }
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
  }

  const dataCount = visible.filter((row) => row.data).length

  return (
    <>
      <div
        ref={scroller}
        onPointerDown={onSheetPointerDown}
        className={cn(
          "max-h-[640px] overflow-auto rounded-xl border bg-card",
          panning ? "cursor-grabbing select-none" : "cursor-grab",
        )}
      >
        <table className="w-full border-separate border-spacing-0 text-sm" style={{ minWidth }}>
          <thead>
            <tr>
              {ordered.map((column) => {
                const active = sort?.id === column.id
                return (
                  <th
                    key={column.id}
                    data-col={column.id}
                    onPointerDown={(event) => onHeaderPointerDown(event, column)}
                    className={cn(
                      "sticky top-0 z-20 h-9 border-b bg-card px-3 text-left text-xs font-medium text-muted-foreground",
                      column.frozen && "left-0 z-40",
                      column.sortValue && "cursor-pointer",
                      dragId === column.id && "bg-accent",
                    )}
                    aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
                  >
                    {column.label}
                    {column.sortValue ? <span className="ml-1" aria-hidden="true">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span> : null}
                  </th>
                )
              })}
            </tr>
            <tr>
              {ordered.map((column) => (
                <th key={column.id} className={cn("sticky top-9 z-20 border-b bg-muted px-2 py-1.5", column.frozen && "left-0 z-40")}>
                  {column.filter ? (
                    <select
                      aria-label={`Filter ${column.filter.label}`}
                      className="h-8 w-full min-w-28 rounded-md border border-input bg-card px-2 text-xs"
                      value={column.filter.value}
                      onChange={(event) => column.filter?.onChange(event.target.value)}
                    >
                      <option value="">All</option>
                      {column.filter.options.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataCount === 0 ? (
              <tr>
                <td colSpan={ordered.length} className="px-3 py-8 text-center text-sm text-muted-foreground">{empty}</td>
              </tr>
            ) : visible.map((row) => row.group ? (
              <tr key={row.id} className="bg-muted/70">
                <td colSpan={ordered.length} className="border-b px-3 py-2 text-xs">
                  <span className="font-semibold">{row.group.title}</span>
                  {row.group.detail ? <span className="text-muted-foreground"> · {row.group.detail}</span> : null}
                </td>
              </tr>
            ) : (
              <tr
                key={row.id}
                className="cursor-pointer border-b hover:bg-muted/40"
                onClick={(event) => {
                  if (panned.current || !row.data || !onReview) return
                  if ((event.target as HTMLElement).closest("a,button,select,input,label")) return
                  onReview(row.data)
                }}
              >
                {ordered.map((column) => (
                  <td key={column.id} className={cn("border-b px-3 py-2 align-middle", column.frozen && "sticky left-0 z-10 bg-card")}>
                    {column.render(row.data as T)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Sheet open={reviewOpen} onOpenChange={onReviewOpenChange}>
        <SheetContent className="sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Review</SheetTitle>
            <SheetDescription>Example record. Opening it does not send anything.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4 pb-6 text-sm">{review}</div>
        </SheetContent>
      </Sheet>
    </>
  )
}
