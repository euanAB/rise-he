"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RagBadge } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { NOTIFICATIONS } from "@/lib/demo/data"

export function NotificationsScreen() {
  const [items, setItems] = useState(NOTIFICATIONS)
  const unread = items.filter((item) => !item.read).length
  return (
    <ScreenFrame
      title="Notifications"
      subtitle="Notices for your team. These never message a graduate."
      secondaryActions={
        <Button variant="outline" onClick={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}>
          Mark all read
        </Button>
      }
    >
      <p className="text-sm text-muted-foreground">{unread} unread</p>
      <ul className="overflow-hidden rounded-xl border bg-card">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3 border-b px-4 py-3 last:border-0">
            <RagBadge rag={item.tone} />
            <div className="min-w-0 flex-1">
              <p className={item.read ? "text-sm" : "text-sm font-semibold"}>{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.body}</p>
              <p className="text-xs text-muted-foreground">{item.when}</p>
            </div>
            {item.read ? null : (
              <Button size="sm" variant="ghost" onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, read: true } : entry))}>
                Mark read
              </Button>
            )}
          </li>
        ))}
      </ul>
    </ScreenFrame>
  )
}
