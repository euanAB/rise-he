# Pulse UI Kit — port pack for Grokbot / another Next.js app

This ZIP is a **design + layout extract** from SBD Pulse. It is meant to be copied into another Next.js App Router project so the dashboard / login look and feel match Pulse.

**Do not** expect Pulse business logic, database, OAuth, phone, or permissions to work out of the box. Use `04-ready-to-use` for drop-ins; use `05-reference-originals` only as visual / structure reference.

---

## Folder map

| Folder | What it is | How to use |
|--------|------------|------------|
| `00-design/` | `globals.css` tokens, PostCSS, shadcn `components.json`, layout font snippet | Copy first |
| `01-lib/` | `utils.ts` (`cn`) | Copy to `lib/utils.ts` |
| `02-components-ui/` | Full shadcn New York UI kit | Copy to `components/ui/` |
| `03-admin-patterns/` | Page header, stat cards, sparklines, status badges, health strip | Copy to `components/admin/` |
| `04-ready-to-use/` | Decoupled admin shell, login page/form, sample dashboard | Prefer these for a new app |
| `05-reference-originals/` | Real Pulse login + admin chrome (wired to Pulse auth/comms) | Study only; rewrite deps |

Also see `DEPENDENCIES.md` for npm installs.

---

## Apply order (give this to Grokbot)

1. Confirm target is **Next.js App Router + Tailwind v4**.
2. Install packages from `DEPENDENCIES.md`.
3. Copy:
   - `00-design/globals.css` → `app/globals.css` (replace or merge tokens)
   - `00-design/postcss.config.mjs` → project root
   - `00-design/components.json` → project root (optional)
   - `01-lib/utils.ts` → `lib/utils.ts`
   - `02-components-ui/*` → `components/ui/`
   - `03-admin-patterns/*` → `components/admin/`
4. Wire fonts like `00-design/layout-snippet.tsx` into `app/layout.tsx` and import `./globals.css`.
5. Copy ready-to-use:
   - `04-ready-to-use/admin-shell.tsx` → `components/admin/admin-shell.tsx`
   - `04-ready-to-use/login-page.tsx` → `app/login/page.tsx` (adjust imports)
   - `04-ready-to-use/login-form.tsx` → `components/login/login-form.tsx`
   - `04-ready-to-use/sample-dashboard.tsx` → use inside an `/admin` page wrapped by `AdminShell`
6. Point login `onSubmit` at the target app’s auth. Replace nav items / brand strings.
7. **Do not** paste `05-reference-originals` unless you also port Pulse auth, permissions, search, and phone providers.

---

## Import path notes

Ready-to-use files assume aliases:

- `@/components/ui/...`
- `@/components/admin/...`
- `@/lib/utils`

After copying `03-admin-patterns` into `components/admin`, `sample-dashboard` imports resolve.

`04-ready-to-use/login-page.tsx` imports `./login-form` — when moved to `app/login/page.tsx`, change to `@/components/login/login-form`.

---

## Visual DNA (keep this)

- OKLCH CSS variables in `:root` / `.dark` (`--background`, `--primary`, `--sidebar`, chart tones)
- Split login: dark brand panel (~52% desktop) + light form panel
- Admin: left `bg-sidebar` rail (~256px), sticky top bar, content with `px-4 sm:px-6 lg:px-8`
- Soft borders, muted labels, compact nav (`text-sm`, `rounded-md`, active = `bg-sidebar-accent`)
- Stat cards with optional sparkline; status pills via `StatusBadge`

---

## What was intentionally left out

- Database / API routes / server actions
- OAuth / SSO / MFA / Turnstile
- Telnyx web phone / call provider
- Permissions provider / admin nav config
- Brand image assets (`/images/...`) — use your own logos

---

## Suggested first smoke test

1. `/login` renders split layout.
2. `/admin` wraps `SampleDashboard` in `AdminShell`.
3. Buttons, inputs, badges use theme tokens (not raw Tailwind blue/purple defaults).

If something looks “generic purple AI”, the CSS variables from `globals.css` were not applied.
