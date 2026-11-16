import { PageHeader } from "@/components/admin/page-header"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"

export function PortalSection({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PageHeader title={title} subtitle={description} />
      <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <Empty className="border border-dashed bg-card">
          <EmptyHeader>
            <EmptyTitle>Not built yet</EmptyTitle>
            <EmptyDescription>
              This screen is in the portal. The working version arrives in a later phase. Nothing here is sent or saved.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    </div>
  )
}
