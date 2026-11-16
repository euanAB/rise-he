"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react"
import { ScreenNotes } from "@/components/rise/screen-notes/widget"
import { decodePath, preserveFeedbackRecord, urlFor, type DemoSnap } from "@/lib/portal-v2/url"

type RiseWindow = Window & {
  __riseRoute?: string
  __riseGo?: (route: string) => void
  __riseRender?: () => void
  __riseSync?: () => void
  __riseState?: () => DemoSnap
  __riseApply?: (nav: ReturnType<typeof decodePath>) => void
  __riseMarkup?: string
  __riseScriptText?: string
  __riseReady?: Promise<void>
  __riseScript?: boolean
}

const CHART = "https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"
const FONTS = "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Lato:wght@400;700&family=Merriweather:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap"

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve()
      return
    }
    const script = document.createElement("script")
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error("Chart library failed to load"))
    document.head.appendChild(script)
  })
}

export function PortalV2Host() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const rootRef = useRef<HTMLDivElement>(null)
  const pushRef = useRef(router.push)
  const pushing = useRef(false)
  const search = searchParams.toString()

  useEffect(() => {
    const rise = window as RiseWindow
    let cancel = false
    pushRef.current = router.push

    rise.__riseSync = () => {
      const snap = rise.__riseState?.()
      if (!snap || !document.getElementById("view")) return
      const url = urlFor(snap)
      const here = `${window.location.pathname}${window.location.search}`
      if (url === here || preserveFeedbackRecord(window.location.pathname, url)) return
      pushing.current = true
      pushRef.current(url)
    }
    rise.__riseGo = (route) => {
      rise.__riseRoute = route
      rise.__riseSync?.()
      rise.__riseRender?.()
    }

    const ready = rise.__riseReady ?? (rise.__riseReady = (async () => {
      const response = await fetch("/design/portal-v2/bundle")
      if (!response.ok) throw new Error("The design file could not be loaded")
      const bundle = await response.json() as { styles: string; markup: string; script: string }
      rise.__riseMarkup = bundle.markup
      rise.__riseScriptText = bundle.script
      if (!document.getElementById("rise-v2-styles")) {
        const style = document.createElement("style")
        style.id = "rise-v2-styles"
        style.textContent = bundle.styles
        document.head.appendChild(style)
      }
      if (!document.querySelector(`link[href="${FONTS}"]`)) {
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = FONTS
        document.head.appendChild(link)
      }
      await loadScript(CHART)
    })())

    void ready.then(() => {
      const root = rootRef.current
      if (cancel || !root || !rise.__riseMarkup) return
      if (!root.querySelector("#view")) root.innerHTML = rise.__riseMarkup
      if (!rise.__riseScript) {
        rise.__riseScript = true
        const original = document.addEventListener.bind(document)
        document.addEventListener = ((type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) => {
          const wrapped: EventListener = (event) => {
            if (!document.getElementById("view")) return
            if (typeof listener === "function") listener.call(document, event)
            else listener.handleEvent(event)
          }
          original(type, wrapped, options)
        }) as typeof document.addEventListener
        document.addEventListener("click", (event) => {
          const target = event.target
          if (!(target instanceof Element) || !document.getElementById("view")) return
          const link = target.closest("a[href^='#']")
          if (link) event.preventDefault()
        }, true)
        const script = document.createElement("script")
        script.textContent = rise.__riseScriptText || ""
        document.body.appendChild(script)
        document.addEventListener = original as typeof document.addEventListener
        const sync = () => rise.__riseSync?.()
        document.addEventListener("click", sync, true)
        document.addEventListener("click", (event) => {
          const target = event.target
          if (!(target instanceof Element) || !document.getElementById("view")) return
          const link = target.closest("a[href^='#']")
          if (link) {
            const route = (link.getAttribute("href") || "").slice(1)
            if (route && route !== rise.__riseRoute) rise.__riseGo?.(route)
          }
          sync()
        })
      }
      if (pushing.current) {
        pushing.current = false
        return
      }
      rise.__riseApply?.(decodePath(pathname, search))
      rise.__riseRender?.()
    }).catch((error: unknown) => {
      const root = rootRef.current
      if (!root || cancel) return
      root.textContent = error instanceof Error ? error.message : "The design file could not be loaded"
    })

    return () => {
      cancel = true
    }
  }, [pathname, router, search])

  return (
    <>
      <div ref={rootRef} />
      <ScreenNotes />
    </>
  )
}
