import Link from "next/link"

export default function RecoverAccessPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Recover access</h1>
      <p className="text-sm text-muted-foreground">
        Password reset and account recovery are not connected yet. Ask your university admin once sign-in is live.
      </p>
      <Link href="/login" className="text-sm font-medium text-primary underline underline-offset-4">
        Back to sign in
      </Link>
    </main>
  )
}
