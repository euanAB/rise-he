"use client"

import Image from "next/image"
import { GlobalSearch } from "@/components/admin/search/global-search"
import { PortalNotificationsPopover } from "@/components/admin/notifications-popover"
import { MobileNavTrigger } from "@/components/admin/mobile-nav"
import { cn } from "@/lib/utils"

export function AdminTopbar({
  onOpenCommand,
}: {
  onOpenCommand: () => void
}) {
  return (
    <header
      className={cn(
        "z-40 flex h-14 shrink-0 items-center gap-2 border-b px-3 sm:px-4",
        // Solid background + own compositing layer on mobile. iOS Safari has a
        // long-standing bug where `backdrop-filter` on a position:fixed element
        // breaks tap hit-testing for its children — so blur is desktop-only.
        "max-lg:fixed max-lg:inset-x-0 max-lg:top-0 max-lg:transform-gpu max-lg:bg-background max-lg:pt-[env(safe-area-inset-top,0px)]",
        "lg:sticky lg:top-0 lg:bg-background/95 lg:px-6 lg:backdrop-blur-md",
      )}
    >
      <MobileNavTrigger />

      <GlobalSearch onOpenCommand={onOpenCommand} />

      <div className="relative z-[60] ml-auto flex items-center gap-1">
        <PortalNotificationsPopover />
        <Image
          src="/images/pulse-logo.png"
          alt="Pulse"
          width={96}
          height={32}
          priority
          className="h-7 w-auto"
        />
      </div>
    </header>
  )
}
