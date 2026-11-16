import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/(auth)/login/page.tsx", "components/admin/portal-shell.tsx"],
    rules: {
      // Tenant marks include SVG and are sized in CSS. next/image warns on that.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "docs/**",
    "node_modules/**",
    "playwright-report/**",
    "test-results/**",
    "components/ui/**",
    "components/admin/admin-shell.tsx",
    "components/admin/health-strip.tsx",
    "components/admin/page-header.tsx",
    "components/admin/sparkline.tsx",
    "components/admin/stat-card.tsx",
    "components/admin/status-badge.tsx",
  ]),
])
