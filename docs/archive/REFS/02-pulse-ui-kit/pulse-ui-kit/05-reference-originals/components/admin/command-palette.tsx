"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { kindMeta, type SearchGroup } from "@/lib/admin/search-types"
import { SearchResultAvatar } from "@/components/admin/search/search-result-avatar"
import { Plus, Wallet, Loader2 } from "lucide-react"

const DEBOUNCE_MS = 140
const PER_KIND = 6

type ApiResponse = { query: string; total: number; groups: SearchGroup[] }

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [groups, setGroups] = useState<SearchGroup[]>([])
  const [loading, setLoading] = useState(false)

  const abortRef = useRef<AbortController | null>(null)
  const seqRef = useRef(0)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      abortRef.current?.abort()
    }
  }, [])

  // Bind the global keyboard shortcut once
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  // Reset query each time the dialog closes
  useEffect(() => {
    if (!open) {
      setQuery("")
      setGroups([])
      setLoading(false)
    }
  }, [open])

  // Debounced AJAX search against the live index, with request cancellation.
  useEffect(() => {
    const q = query.trim()
    if (q.length === 0) {
      abortRef.current?.abort()
      setGroups([])
      setLoading(false)
      return
    }

    setLoading(true)
    const handle = window.setTimeout(async () => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      const seq = ++seqRef.current
      try {
        const res = await fetch(`/api/admin/search?q=${encodeURIComponent(q)}&perKind=${PER_KIND}`, {
          signal: controller.signal,
          credentials: "include",
          headers: { Accept: "application/json" },
        })
        if (!res.ok) throw new Error(`Search failed: ${res.status}`)
        const data = (await res.json()) as ApiResponse
        if (!mountedRef.current || seq !== seqRef.current) return
        setGroups(data.groups)
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        if (!mountedRef.current || seq !== seqRef.current) return
        console.log("[v0] command palette search error:", (err as Error).message)
        setGroups([])
      } finally {
        if (mountedRef.current && seq === seqRef.current) setLoading(false)
      }
    }, DEBOUNCE_MS)

    return () => window.clearTimeout(handle)
  }, [query])

  function go(href: string) {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} shouldFilter={false}>
      <CommandInput
        placeholder="Search everything — students, leads, educators, admins, classes, payments…"
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        {query.trim().length > 0 && !loading && groups.length === 0 ? (
          <CommandEmpty>No results found for &quot;{query}&quot;.</CommandEmpty>
        ) : null}

        {query.length === 0 && (
          <>
            <CommandGroup heading="Quick actions">
              <CommandItem value="new-class-proposal" onSelect={() => go("/admin/classes/new")}>
                <Plus className="mr-2 h-4 w-4" />
                New class proposal
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem value="open-students" onSelect={() => go("/admin/students")}>
                <Plus className="mr-2 h-4 w-4" />
                Students CRM
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem value="open-finance" onSelect={() => go("/admin/finance")}>
                <Wallet className="mr-2 h-4 w-4" />
                Open finance
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        {loading && query.trim().length > 0 && groups.length === 0 ? (
          <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Searching…
          </div>
        ) : null}

        {groups.map((g, gi) => (
          <div key={g.kind}>
            {gi > 0 && <CommandSeparator />}
            <CommandGroup heading={`${kindMeta[g.kind].plural} · ${g.hits.length}`}>
              {g.hits.map((hit) => (
                <CommandItem key={hit.id} value={hit.id} onSelect={() => go(hit.href)} className="gap-3">
                  <SearchResultAvatar hit={hit} size={32} />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium">{hit.title}</span>
                    {hit.subtitle ? (
                      <span className="truncate text-xs text-muted-foreground">{hit.subtitle}</span>
                    ) : null}
                  </div>
                  {hit.status ? (
                    <CommandShortcut className="ml-auto text-[10px] uppercase tracking-wider">
                      {hit.status.label}
                    </CommandShortcut>
                  ) : null}
                </CommandItem>
              ))}
            </CommandGroup>
          </div>
        ))}
      </CommandList>
    </CommandDialog>
  )
}
