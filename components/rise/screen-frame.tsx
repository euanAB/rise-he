import { PageHeader } from "@/components/admin/page-header"
import { Workspace } from "@/components/rise/bits"

export function ScreenFrame({
  title,
  subtitle,
  breadcrumbs,
  primaryAction,
  secondaryActions,
  meta,
  children,
}: {
  title: string
  subtitle?: string
  breadcrumbs?: { label: string; href?: string }[]
  primaryAction?: React.ReactNode
  secondaryActions?: React.ReactNode
  meta?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        breadcrumbs={breadcrumbs}
        primaryAction={primaryAction}
        secondaryActions={secondaryActions}
        meta={meta}
      />
      <Workspace>{children}</Workspace>
    </div>
  )
}
