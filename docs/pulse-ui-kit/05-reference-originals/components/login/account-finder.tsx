"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  ShieldCheck,
} from "lucide-react"
import { formatPhoneDisplay } from "@/lib/auth/phone"
import { ACADEMY_ADMISSIONS_PHONE, ACADEMY_ADMISSIONS_TEL } from "@/lib/shared/academy"

type Stage =
  | "email"
  | "email-reset-sent"
  | "identity"
  | "identity-found"
  | "identity-phone"
  | "identity-otp"
  | "identity-done"
  | "error"

export function AccountFinder({ nextPath = null }: { nextPath?: string | null }) {
  const loginHref = nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : "/login"
  const [stage, setStage] = useState<Stage>("email")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [email, setEmail] = useState("")

  const [surname, setSurname] = useState("")
  const [dob, setDob] = useState("")
  const [postcode, setPostcode] = useState("")
  const [sessionToken, setSessionToken] = useState("")
  const [mobileLast3, setMobileLast3] = useState("")
  const [phone, setPhone] = useState("")
  const [smsCode, setSmsCode] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  function reset() {
    setStage("email")
    setError(null)
    setEmail("")
    setSurname("")
    setDob("")
    setPostcode("")
    setSessionToken("")
    setMobileLast3("")
    setPhone("")
    setSmsCode("")
    setSuccessMessage("")
  }

  async function lookupByEmail(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/auth/recovery/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = (await res.json()) as {
        error?: string
        message?: string
      }

      if (!res.ok) {
        setError(data.error ?? "Could not look up that email.")
        setStage("error")
        return
      }

      // Same UX whether or not the account exists (no enumeration).
      const entered = email.trim()
      setSuccessMessage(
        data.message ??
          `If an account exists for ${entered}, we’ve sent reset instructions.`,
      )
      setStage("email-reset-sent")
    } catch {
      setError("Something went wrong. Please try again.")
      setStage("error")
    } finally {
      setLoading(false)
    }
  }

  async function findIdentity(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/auth/recovery/identity/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ surname, dob, postcode }),
      })
      const data = (await res.json()) as {
        error?: string
        continue?: boolean
        sessionToken?: string
        mobileLast3?: string
      }
      if (!res.ok) {
        setError(data.error ?? "Could not continue recovery.")
        setStage("error")
        return
      }
      if (!data.continue || !data.sessionToken) {
        setError(
          "We couldn’t continue with those details. Check your surname, date of birth and postcode, or contact admissions.",
        )
        setStage("error")
        return
      }
      setSessionToken(data.sessionToken)
      setMobileLast3(data.mobileLast3 ?? "")
      setStage("identity-found")
    } catch {
      setError("Something went wrong. Please try again.")
      setStage("error")
    } finally {
      setLoading(false)
    }
  }

  async function sendSmsOtp(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/auth/recovery/identity/send-sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionToken, phone }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        setError(data.error ?? "Could not send SMS code.")
        return
      }
      setStage("identity-otp")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  async function verifySmsOtp(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/auth/recovery/identity/verify-sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionToken, code: smsCode }),
      })
      const data = (await res.json()) as { error?: string; message?: string }
      if (!res.ok) {
        setError(data.error ?? "Invalid code.")
        return
      }
      setSuccessMessage(data.message ?? "")
      setStage("identity-done")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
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
          className="h-12 w-auto"
        />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground text-balance">
          Recover your account
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
          Enter your email and we&apos;ll send a password reset link if an account exists. You can also verify with your
          personal details and mobile.
        </p>
      </div>

      {stage === "email" && (
        <form className="space-y-4 rounded-xl border bg-card p-5 shadow-sm" onSubmit={lookupByEmail}>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Enter your email</Label>
            <div className="relative">
              <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@sbdacademy.co.uk"
                className="pl-9"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <Button type="submit" className="h-11 w-full gap-2" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
          <button
            type="button"
            onClick={() => setStage("identity")}
            className="block w-full text-center text-sm text-muted-foreground hover:text-foreground"
          >
            I don&apos;t know my email — verify with personal details
          </button>
        </form>
      )}

      {stage === "email-reset-sent" && (
        <SuccessPanel title="Check your email" message={successMessage} onReset={reset} loginHref={loginHref} />
      )}

      {stage === "identity" && (
        <form className="space-y-4 rounded-xl border bg-card p-5 shadow-sm" onSubmit={findIdentity}>
          <p className="text-sm text-muted-foreground">
            Enter your surname, date of birth and postcode. If we match an account with a mobile on file, you can
            continue.
          </p>
          <div className="grid gap-1.5">
            <Label htmlFor="surname">Surname</Label>
            <Input id="surname" value={surname} onChange={(e) => setSurname(e.target.value)} autoComplete="family-name" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="dob">Date of birth</Label>
            <Input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} autoComplete="bday" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="postcode">Postcode</Label>
            <Input id="postcode" value={postcode} onChange={(e) => setPostcode(e.target.value)} autoComplete="postal-code" placeholder="M14 6FS" required />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-11 w-full gap-2" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Find details
            <ArrowRight className="h-4 w-4" />
          </Button>
          <button type="button" onClick={() => setStage("email")} className="block w-full text-center text-sm text-muted-foreground hover:text-foreground">
            Try a different email
          </button>
        </form>
      )}

      {stage === "identity-found" && (
        <div className="space-y-4 rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-success">
            <CheckCircle2 className="h-5 w-5" />
            <p className="text-sm font-semibold text-foreground">Continue with mobile verification</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Enter the mobile number on your account to receive a verification code.
          </p>
          <div className="rounded-lg border bg-muted/40 px-4 py-3 text-center">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Mobile ends in</p>
            <p className="mt-1 font-mono text-2xl font-semibold tracking-widest">{mobileLast3}</p>
          </div>
          <Button className="h-11 w-full" onClick={() => setStage("identity-phone")}>
            Enter my mobile number
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}

      {stage === "identity-phone" && (
        <form className="space-y-4 rounded-xl border bg-card p-5 shadow-sm" onSubmit={sendSmsOtp}>
          <p className="text-sm text-muted-foreground">
            Enter your full mobile number. It must match the number ending in{" "}
            <span className="font-mono font-semibold text-foreground">{mobileLast3}</span>.
          </p>
          <div className="grid gap-1.5">
            <Label htmlFor="phone">Mobile number</Label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+44 7710 609960"
                className="pl-9"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onBlur={(e) => setPhone(formatPhoneDisplay(e.target.value))}
                required
              />
            </div>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-11 w-full gap-2" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Send code via SMS
          </Button>
        </form>
      )}

      {stage === "identity-otp" && (
        <form className="space-y-4 rounded-xl border bg-card p-5 shadow-sm" onSubmit={verifySmsOtp}>
          <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to your mobile.</p>
          <div className="grid gap-1.5">
            <Label htmlFor="smsCode">SMS verification code</Label>
            <Input
              id="smsCode"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123456"
              value={smsCode}
              onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              required
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-11 w-full gap-2" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Verify and send email
          </Button>
        </form>
      )}

      {stage === "identity-done" && (
        <SuccessPanel title="Check your email" message={successMessage} onReset={reset} loginHref={loginHref} />
      )}

      {stage === "error" && error && (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <p className="text-sm leading-relaxed text-foreground">{error}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Button onClick={reset} className="h-11 w-full">
              Try again
            </Button>
            <Button asChild variant="outline" className="h-11 w-full">
              <a href={`tel:${ACADEMY_ADMISSIONS_TEL}`}>Call admissions: {ACADEMY_ADMISSIONS_PHONE}</a>
            </Button>
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-center">
        <Link
          href={loginHref}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      </div>
    </div>
  )
}

function SuccessPanel({
  title,
  message,
  onReset,
  loginHref = "/login",
}: {
  title: string
  message: string
  onReset: () => void
  loginHref?: string
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          <div>
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">{message}</p>
          </div>
        </div>
      </div>
      <Button asChild className="h-12 w-full justify-between gap-3 px-5">
        <Link href={loginHref}>
          <span className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5" />
            Continue to sign in
          </span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
      <button type="button" onClick={onReset} className="block w-full text-center text-sm text-muted-foreground hover:text-foreground">
        Recover another account
      </button>
    </div>
  )
}
