"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { searchPortal } from "@/lib/search"

export function PortalSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const hits = useMemo(() => searchPortal(query), [query])
  const show = open && query.trim().length > 0

  function go(href: string) {
    setOpen(false)
    setQuery("")
    router.push(href)
  }

  return (
    <div className={cn("relative px-2 pb-3", compact && "sr-only")}>
      <label>
        <span className="sr-only">Search graduates, campaigns, IDs</span>
        <input
          id="portal-search"
          data-testid="portal-search"
          role="combobox"
          aria-expanded={show}
          aria-controls="portal-search-results"
          aria-autocomplete="list"
          type="search"
          value={query}
          placeholder="Search graduates, campaigns, IDs…"
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
            setActive(0)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false)
              return
            }
            if (!show || hits.length === 0) return
            if (event.key === "ArrowDown") {
              event.preventDefault()
              setActive((index) => Math.min(index + 1, hits.length - 1))
            }
            if (event.key === "ArrowUp") {
              event.preventDefault()
              setActive((index) => Math.max(index - 1, 0))
            }
            if (event.key === "Enter") {
              event.preventDefault()
              go(hits[active].href)
            }
          }}
          className="h-9 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {show ? (
        <ul
          id="portal-search-results"
          role="listbox"
          className="absolute left-2 right-2 z-50 mt-1 max-h-80 overflow-auto rounded-md border bg-popover py-1 shadow-md"
        >
          {hits.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted-foreground">No matches</li>
          ) : (
            hits.map((hit, index) => (
              <li key={`${hit.kind}-${hit.href}`} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  className={`flex w-full flex-col px-3 py-2 text-left text-sm ${index === active ? "bg-muted" : "hover:bg-muted/70"}`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(hit.href)}
                >
                  <span className="font-medium">{hit.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {hit.kind} · {hit.meta}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  )
}
