"use client"

import { useEffect, useState } from "react"
import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminTopbar } from "@/components/admin/topbar"
import { CommandPalette } from "@/components/admin/command-palette"
import {
  MobileBottomBar,
  MobileNavDrawer,
  MobileNavPanel,
} from "@/components/admin/mobile-nav"
import { CallProvider } from "@/components/admin/comms/call-provider"
import { WebPhonePanel } from "@/components/admin/comms/web-phone-panel"
import { CallWrapUpDialog } from "@/components/admin/comms/call-wrap-up-dialog"
import { AdminAccessGuard } from "@/components/admin/admin-access-guard"

export function AdminAppShell({ children }: { children: React.ReactNode }) {
  const [cmdOpen, setCmdOpen] = useState(false)
  const [cmdMounted, setCmdMounted] = useState(false)

  useEffect(() => {
    if (cmdOpen) setCmdMounted(true)
  }, [cmdOpen])

  function openCommand() {
    setCmdMounted(true)
    setCmdOpen(true)
  }

  return (
    <CallProvider>
      <AdminAccessGuard>
        <div className="flex min-h-screen min-h-[100dvh] bg-background">
          <AdminSidebar />
          <div className="relative flex min-w-0 flex-1 flex-col">
            <AdminTopbar onOpenCommand={openCommand} />
            <div className="flex min-h-0 flex-1">
              <main className="min-w-0 flex-1 overflow-auto pb-20 max-lg:pt-[calc(3.5rem+env(safe-area-inset-top,0px))] lg:pb-0">
                {children}
              </main>
              <WebPhonePanel />
            </div>
            {cmdMounted ? <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} /> : null}
            <MobileBottomBar />
            <MobileNavDrawer>
              <MobileNavPanel />
            </MobileNavDrawer>
            <CallWrapUpDialog />
          </div>
        </div>
      </AdminAccessGuard>
    </CallProvider>
  )
}
