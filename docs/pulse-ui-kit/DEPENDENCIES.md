# npm packages required for this UI kit

Install into a **Next.js (App Router) + React 19 + Tailwind CSS v4** project.

## Core UI

```bash
npm install clsx tailwind-merge class-variance-authority lucide-react next-themes sonner cmdk date-fns react-day-picker vaul embla-carousel-react input-otp react-hook-form @hookform/resolvers zod recharts react-resizable-panels
```

## Radix (shadcn / New York style)

```bash
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip
```

## Tailwind 4 tooling

```bash
npm install -D tailwindcss @tailwindcss/postcss postcss tw-animate-css
```

## Path alias

Ensure `tsconfig.json` has:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Versions used in Pulse (approximate): Next 16, React 19, Tailwind 4.2, lucide-react 0.564, tw-animate-css 1.3.3.
