import { Suspense } from "react"
import { PortalV2Host } from "@/components/rise/portal-v2-host"

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  void children
  return (
    <Suspense fallback={null}>
      <PortalV2Host />
    </Suspense>
  )
}
