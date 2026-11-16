import Link from "next/link"

export default function PortalNotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-3 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-sm text-muted-foreground">That address is not a page in this portal.</p>
      <Link href="/" className="text-sm font-medium text-primary hover:underline">
        Back to Home
      </Link>
    </div>
  )
}
