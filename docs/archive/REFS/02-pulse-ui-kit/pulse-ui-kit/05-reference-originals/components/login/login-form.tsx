"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useFormStatus } from "react-dom"
import {
  changePasswordAction,
  loginAction,
  verifyMfaAction,
  type LoginActionState,
} from "@/app/login/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react"
import { PasswordInput } from "@/components/ui/password-input"
import { InvisibleTurnstile } from "@/components/shared/turnstile-invisible"

type PasswordChangePending = {
  email: string
  firstName: string
}

type MfaPending = {
  email: string
  firstName: string
}

type LoginFormProps = {
  nextPath?: string | null
  passwordChangePending?: PasswordChangePending | null
  mfaPending?: MfaPending | null
  /** Host-specific sign-in copy. */
  variant?: "pulse" | "teach" | "sso"
}

function LoginError({ message }: { message: string }) {
  return (
    <div
      className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm font-medium text-destructive"
      role="alert"
      aria-live="assertive"
    >
      {message}
    </div>
  )
}

function LoginSubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" className="h-12 w-full gap-2 shadow-sm" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {label === "Sign in" ? "Signing in…" : label === "Verify" ? "Verifying…" : "Saving…"}
        </>
      ) : (
        <>
          <ShieldCheck className="h-4 w-4" />
          {label}
          <ArrowRight className="h-4 w-4" />
        </>
      )}
    </Button>
  )
}

function FormErrorBanner({ error }: { error?: string }) {
  const errorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (error) {
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }, [error])

  if (!error) return null

  return (
    <div ref={errorRef} className="sticky top-0 z-10 -mx-1 px-1 pb-1">
      <LoginError message={error} />
    </div>
  )
}

export function LoginForm({
  nextPath = null,
  passwordChangePending = null,
  mfaPending = null,
  variant = "pulse",
}: LoginFormProps) {
  const [email, setEmail] = useState("")
  const turnstileGetToken = useRef<(() => Promise<string>) | null>(null)
  const [loginState, loginFormAction] = useActionState<LoginActionState | null, FormData>(
    async (prev, formData) => {
      try {
        const token = await turnstileGetToken.current?.()
        if (!token) {
          return {
            error: "Security check is still loading. Please try again.",
            email: String(formData.get("email") ?? ""),
          }
        }
        formData.set("cf-turnstile-response", token)
      } catch {
        return {
          error: "Security check failed. Please try again.",
          email: String(formData.get("email") ?? ""),
        }
      }
      return loginAction(prev, formData)
    },
    null,
  )
  const [changeState, changeFormAction] = useActionState<LoginActionState | null, FormData>(
    changePasswordAction,
    null,
  )
  const [mfaState, mfaFormAction] = useActionState<LoginActionState | null, FormData>(
    verifyMfaAction,
    null,
  )

  useEffect(() => {
    if (!loginState?.error) return
    if (loginState.email) setEmail(loginState.email)
    const passwordEl = document.getElementById("password") as HTMLInputElement | null
    if (passwordEl) {
      passwordEl.value = ""
      passwordEl.focus()
    }
  }, [loginState])

  if (passwordChangePending) {
    return (
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/images/sbd-academy-logo.png"
            alt="SBD Academy"
            width={220}
            height={90}
            priority
            className="h-14 w-auto"
          />
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground text-balance">
            Choose a new password
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
            {passwordChangePending.firstName
              ? `${passwordChangePending.firstName}, your`
              : "Your"}{" "}
            temporary password worked — set a new one to continue.
          </p>
        </div>

        <form action={changeFormAction} className="space-y-4">
          <FormErrorBanner error={changeState?.error} />
          {nextPath ? <input type="hidden" name="next" value={nextPath} /> : null}
          <div className="grid gap-1.5">
            <Label htmlFor="new-password">New password</Label>
            <PasswordInput
              id="new-password"
              name="password"
              autoComplete="new-password"
              placeholder="••••••••"
              required
              minLength={8}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="confirm-password">Confirm password</Label>
            <PasswordInput
              id="confirm-password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="••••••••"
              required
              minLength={8}
            />
          </div>
          <LoginSubmitButton label="Continue" />
        </form>
      </div>
    )
  }

  if (mfaPending) {
    return (
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/images/sbd-academy-logo.png"
            alt="SBD Academy"
            width={220}
            height={90}
            priority
            className="h-14 w-auto"
          />
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground text-balance">
            Two-factor authentication
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
            {mfaPending.firstName ? `${mfaPending.firstName}, enter` : "Enter"} the 6-digit code from
            your authenticator app to finish signing in
            {mfaPending.email ? ` as ${mfaPending.email}` : ""}.
          </p>
        </div>

        <form action={mfaFormAction} className="space-y-4">
          <FormErrorBanner error={mfaState?.error} />
          {nextPath ? <input type="hidden" name="next" value={nextPath} /> : null}
          <div className="grid gap-1.5">
            <Label htmlFor="mfa-code">Authenticator code</Label>
            <Input
              id="mfa-code"
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123456"
              required
              minLength={6}
              maxLength={6}
              pattern="[0-9]{6}"
              className="text-center text-lg tracking-[0.3em]"
              autoFocus
            />
          </div>
          <LoginSubmitButton label="Verify" />
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Locked out? Ask an academy administrator to remove 2FA from your account.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8 flex flex-col items-center text-center">
        <Image
          src="/images/sbd-academy-logo.png"
          alt="SBD Academy"
          width={220}
          height={90}
          priority
          className="h-14 w-auto"
        />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground text-balance">
          {variant === "teach"
            ? "Sign in to Teach"
            : variant === "sso"
              ? "SBD Academy SSO"
              : "SBD Pulse SSO sign in"}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
          {variant === "teach"
            ? "Educators and academy staff — use your Pulse email and password."
            : variant === "sso"
              ? "Sign in once — then Pulse, Teach and connected apps recognise you."
              : "Enter your SBD Academy email and password to continue."}
        </p>
      </div>

      <form action={loginFormAction} className="space-y-4">
        <InvisibleTurnstile action="pulse-login" getTokenRef={turnstileGetToken} />
        <FormErrorBanner error={loginState?.error} />
        {nextPath ? <input type="hidden" name="next" value={nextPath} /> : null}
        <div className="grid gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            placeholder="you@sbdacademy.co.uk"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
          />
        </div>
        <LoginSubmitButton label="Sign in" />
      </form>

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        {variant === "pulse" && (
          <Button asChild size="lg" className="h-11 w-full max-w-sm gap-2 shadow-sm">
            <Link href="/signup">
              Create your account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
        <Link
          href={nextPath ? `/login/find?next=${encodeURIComponent(nextPath)}` : "/login/find"}
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Forgot your email or need to recover access?
        </Link>
        <p className="text-xs text-muted-foreground">
          Trouble signing in? Contact your SBD Academy administrator.
        </p>
      </div>
    </div>
  )
}
