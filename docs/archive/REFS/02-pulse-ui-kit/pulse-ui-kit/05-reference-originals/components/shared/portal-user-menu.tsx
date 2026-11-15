"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronsUpDown, LogOut, Camera, KeyRound, ShieldCheck } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProfilePhotoEditorDialog } from "@/components/shared/profile-photo-editor-dialog"
import { ChangePasswordDialog } from "@/components/shared/change-password-dialog"
import { MfaSetupDialog } from "@/components/shared/mfa-setup-dialog"
import { UserAvatarImage } from "@/components/shared/user-avatar-image"
import { getActiveSession, setActiveSession } from "@/lib/auth/active-session"
import { signOut } from "@/lib/auth/client"
import { cn } from "@/lib/utils"

import { persistUserPhoto } from "@/lib/me/photo"

export function PortalUserMenu({
  name,
  subtitle,
  initials,
  photoUrl: initialPhotoUrl,
  avatarHue = 220,
  onPhotoChange,
  children,
  allowPasswordChange = true,
  allowMfaSetup = false,
}: {
  name: string
  subtitle: string
  initials: string
  photoUrl?: string | null
  avatarHue?: number
  onPhotoChange?: (photoUrl: string | null) => void
  children?: React.ReactNode
  /** When false, hides Change password (e.g. pure external SSO-only shells). */
  allowPasswordChange?: boolean
  /** Admin / educator authenticator MFA setup. */
  allowMfaSetup?: boolean
}) {
  const router = useRouter()
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl ?? null)
  const [photoOpen, setPhotoOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [mfaOpen, setMfaOpen] = useState(false)

  useEffect(() => {
    setPhotoUrl(initialPhotoUrl ?? null)
  }, [initialPhotoUrl])

  const applyPhoto = useCallback(
    (next: string | null) => {
      setPhotoUrl(next)
      onPhotoChange?.(next)
      const session = getActiveSession()
      if (session) setActiveSession({ ...session, photoUrl: next })
    },
    [onPhotoChange],
  )

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm outline-none transition-colors hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring [touch-action:manipulation]"
          style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
        >
          <span
            className={cn(
              "grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full text-xs font-semibold",
              photoUrl ? "ring-1 ring-border" : "",
            )}
          >
            <UserAvatarImage
              photoUrl={photoUrl}
              initials={initials}
              hue={avatarHue}
              size={32}
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{name}</span>
            <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" side="top" className="w-[var(--radix-dropdown-menu-trigger-width)]">
          <DropdownMenuItem onSelect={() => setPhotoOpen(true)}>
            <Camera className="h-4 w-4" />
            Profile picture
          </DropdownMenuItem>
          {allowPasswordChange ? (
            <DropdownMenuItem onSelect={() => setPasswordOpen(true)}>
              <KeyRound className="h-4 w-4" />
              Change password
            </DropdownMenuItem>
          ) : null}
          {allowMfaSetup ? (
            <DropdownMenuItem onSelect={() => setMfaOpen(true)}>
              <ShieldCheck className="h-4 w-4" />
              Two-factor authentication
            </DropdownMenuItem>
          ) : null}
          {children}
          {(children || allowPasswordChange || allowMfaSetup) && <DropdownMenuSeparator />}
          <DropdownMenuItem
            onSelect={async () => {
              await signOut()
              router.push("/login")
              router.refresh()
            }}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ProfilePhotoEditorDialog
        open={photoOpen}
        onOpenChange={setPhotoOpen}
        name={name}
        initialPhotoUrl={photoUrl}
        onSave={async (next) => {
          const saved = await persistUserPhoto(next)
          applyPhoto(saved)
          router.refresh()
        }}
      />
      {allowPasswordChange ? (
        <ChangePasswordDialog open={passwordOpen} onOpenChange={setPasswordOpen} />
      ) : null}
      {allowMfaSetup ? <MfaSetupDialog open={mfaOpen} onOpenChange={setMfaOpen} /> : null}
    </>
  )
}
