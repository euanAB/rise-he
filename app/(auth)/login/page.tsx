import type { Metadata } from "next"
import { demoTenant } from "@/lib/tenant"
import { SignInForm } from "./sign-in-form"

export const metadata: Metadata = { title: "Sign in" }

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col lg:flex-row">
      <section className="flex items-center justify-center bg-brand-navy px-8 py-12 text-primary-foreground lg:w-[52%]">
        <div className="max-w-md">
          <img
            src={demoTenant.riseLogoSrc}
            alt={demoTenant.riseLogoAlt}
            className="mb-8 h-10 w-auto brightness-0 invert"
          />
          <h1 className="text-3xl font-semibold tracking-tight">RISE HE Portal</h1>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Graduate-outcomes analytics and careers support, in one place for your university.
          </p>
        </div>
      </section>
      <section className="flex flex-1 items-center justify-center bg-background px-6 py-12">
        <SignInForm />
      </section>
    </main>
  )
}
