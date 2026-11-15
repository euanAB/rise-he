# Paste this to Grokbot with the unzipped folder

You are porting the **Pulse UI kit** into this project so login + admin dashboard match Pulse’s look and layout.

Read `README.md` and `DEPENDENCIES.md` in this kit first.

Tasks:
1. Install the npm packages listed in `DEPENDENCIES.md` if missing.
2. Apply design tokens from `00-design/globals.css` and PostCSS config.
3. Copy `01-lib/utils.ts` and all of `02-components-ui` into `components/ui`.
4. Copy `03-admin-patterns` into `components/admin`.
5. Integrate `04-ready-to-use` admin shell, login page/form, and sample dashboard.
6. Wire login submit to this app’s existing auth (do not invent a new auth system if one exists).
7. Keep brand strings/logos configurable for this product.
8. Do **not** import or depend on files under `05-reference-originals` unless you explicitly rewrite their Pulse-only dependencies.

When finished, `/login` should show the split brand/form layout and `/admin` should show the Pulse-style shell + sample dashboard composition with this app’s data where possible.
