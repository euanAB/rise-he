"use client"

import { LoginForm } from "@/components/login/login-form"

export function SignInForm() {
  return (
    <LoginForm
      title="Sign in"
      subtitle="Accounts are not connected yet. This screen is the sign-in layout only."
      onSubmit={async () => {
        throw new Error("Sign-in is not connected yet. Accounts arrive in the next phase.")
      }}
    />
  )
}
