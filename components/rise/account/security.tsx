import { Panel, RagBadge } from "@/components/rise/bits"

export function AccountSecurity() {
  return (
    <Panel title="Sign-in">
      <ul className="space-y-3 text-sm">
        <li className="flex items-center justify-between gap-3"><span>Single sign-on <span className="block text-xs text-muted-foreground">Not connected in this demo.</span></span><RagBadge rag="none" label="Not connected" /></li>
        <li className="flex items-center justify-between gap-3"><span>Two-step verification <span className="block text-xs text-muted-foreground">Example: authenticator, on since 2 Oct 2026.</span></span><RagBadge rag="green" label="On" /></li>
        <li className="flex items-center justify-between gap-3"><span>Inactivity lock <span className="block text-xs text-muted-foreground">Last sign-in today, 08:41. 81 days to spare.</span></span><RagBadge rag="green" label="On · cannot turn off" /></li>
      </ul>
    </Panel>
  )
}
