import type { Metadata } from "next"
import { LoginForm } from "./login-form"

/**
 * Visual login layout from Pulse (split brand panel + form).
 * Wire onSubmit / forgot-password to your auth. Replace brandName / tagline / logo.
 */

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in with your email and password.",
}

export default function LoginPage() {
  const brandName = "Your Product"
  const tagline =
    "The operating platform for your team — people, work and communications in one place."

  return (
    <main className="flex min-h-svh flex-col lg:flex-row">
      <section className="relative order-2 flex shrink-0 items-center justify-center overflow-hidden bg-[oklch(0.18_0.018_255)] px-8 py-10 lg:order-1 lg:w-[52%] lg:py-0">
        <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center lg:items-start lg:text-left">
          {/* Swap for <Image src="/logo.png" ... /> when you have brand assets */}
          <p className="text-3xl font-semibold tracking-tight text-[oklch(0.98_0.005_250)] sm:text-4xl">
            {brandName}
          </p>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-pretty text-[oklch(0.92_0.005_250)]">
            {tagline}
          </p>
          <div className="mt-8 h-px w-16 bg-[oklch(0.92_0.005_250)]/20" />
        </div>
      </section>

      <section className="order-1 flex min-h-[50svh] flex-1 flex-col items-center justify-center overflow-y-auto bg-background px-6 py-8 sm:py-10 lg:order-2 lg:min-h-0 lg:py-14">
        <LoginForm />
      </section>
    </main>
  )
}
