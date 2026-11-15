import type { Metadata } from "next"
import Image from "next/image"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { LoginForm } from "@/components/login/login-form"
import { portalForRole } from "@/lib/auth/constants"
import { getMfaChallengePending } from "@/lib/auth/mfa"
import { getPasswordChangePending } from "@/lib/auth/password-change"
import { getSession } from "@/lib/auth/session"
import { getPulseOrigin, isTeachHost } from "@/lib/teach/host"
import { getPulseOriginFromSso, isSsoHost } from "@/lib/sso/host"

export const metadata: Metadata = {
  title: "Sign in · SBD Academy",
  description: "Sign in to SBD Academy with your email and password.",
}

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const headerList = await headers()
  const host = headerList.get("host")
  const teach = isTeachHost(host)
  const sso = isSsoHost(host)
  const { next } = await searchParams
  const nextPath = next && next.startsWith("/") && !next.startsWith("//") ? next : null

  const session = await getSession()
  if (session) {
    // Already signed in and returning to an OAuth authorize URL — continue the RP flow.
    if (nextPath?.startsWith("/oauth")) {
      redirect(nextPath)
    }
    if (teach) {
      if (session.role === "student") {
        redirect(`${getPulseOrigin()}/student`)
      }
      redirect(nextPath ?? "/")
    }
    if (sso) {
      redirect(getPulseOriginFromSso() + portalForRole(session.role))
    }
    redirect(nextPath ?? portalForRole(session.role))
  }
  const passwordChangePending = await getPasswordChangePending()
  const mfaPending = passwordChangePending ? null : await getMfaChallengePending()

  const tagline = teach
    ? "Teach — open your class, present with clarity, and get back to what matters: your students."
    : sso
      ? "One SBD Academy sign-in for Pulse, Teach and every connected academy app."
      : "The operating platform for SBD Academy — students, classes, finance and communications in one place."

  const brandSrc = teach
    ? "/images/teach-logo-transparent.png"
    : sso
      ? "/images/sbd-academy-logo.png"
      : "/images/pulse-logo.png"
  const brandAlt = teach ? "Teach" : sso ? "SBD Academy" : "Pulse"
  const variant = teach ? "teach" : sso ? "sso" : "pulse"

  return (
    <main className="flex min-h-svh flex-col lg:flex-row">
      <section className="relative order-2 flex shrink-0 items-center justify-center overflow-hidden bg-[oklch(0.18_0.018_255)] px-8 py-10 lg:order-1 lg:w-[52%] lg:py-0">
        <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center lg:items-start lg:text-left">
          <Image
            src={brandSrc}
            alt={brandAlt}
            width={520}
            height={210}
            priority
            className={
              teach
                ? "h-16 w-auto sm:h-20 lg:h-24"
                : sso
                  ? "h-16 w-auto sm:h-20 lg:h-24"
                  : "h-20 w-auto sm:h-24 lg:h-28"
            }
          />
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-pretty text-[oklch(0.92_0.005_250)]">
            {tagline}
          </p>
          <div className="mt-8 h-px w-16 bg-[oklch(0.92_0.005_250)]/20" />
        </div>
      </section>

      <section className="order-1 flex min-h-[50svh] flex-1 flex-col items-center justify-center overflow-y-auto bg-background px-6 py-8 sm:py-10 lg:order-2 lg:min-h-0 lg:py-14">
        <LoginForm
          nextPath={nextPath ?? (teach ? "/" : null)}
          variant={variant}
          passwordChangePending={
            passwordChangePending
              ? { email: passwordChangePending.email, firstName: passwordChangePending.firstName }
              : null
          }
          mfaPending={
            mfaPending ? { email: mfaPending.email, firstName: mfaPending.firstName } : null
          }
        />
      </section>
    </main>
  )
}
