"use client"

import { Button } from "@/components/ui/button"
import { Banner, Panel, StatusPill, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { USERS } from "@/lib/demo/data"

export function UsersScreen() {
  return (
    <ScreenFrame
      title="Users and roles"
      subtitle="Who can sign in, and the 90-day lock. The lock cannot be switched off."
      primaryAction={<Button onClick={() => demoToast("Saved. A live workspace would write an audit row.")}>Save</Button>}
    >
      <Banner>
        <strong>The 90-day inactivity lock is on.</strong>{" "}
        <span className="text-muted-foreground">It cannot be switched off. An admin can unlock a person, and that unlock is audited.</span>
      </Banner>
      <Panel bodyClassName="overflow-x-auto p-0" action={<Button size="sm" onClick={() => demoToast("Invite drafted for a colleague. Nothing was emailed.")}>Invite</Button>}>
        <table className="w-full min-w-[640px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Name", "Email", "Role", "Status", "Last seen", ""].map((heading) => (
                <th key={heading || "action"} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {USERS.map((user) => (
              <tr key={user.email} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                <td className="px-4 py-3">{user.role}</td>
                <td className="px-4 py-3"><StatusPill status={user.status} /></td>
                <td className="px-4 py-3 font-mono text-xs">{user.seen}</td>
                <td className="px-4 py-3">
                  {user.status === "Locked" ? (
                    <Button size="sm" variant="outline" onClick={() => demoToast(`${user.name} would be unlocked. The 90-day rule stays on.`)}>Unlock</Button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
