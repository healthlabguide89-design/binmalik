# Aluminium Costing — Netlify deploy package

This is a responsive React/Vite application starter built from the supplied `2026.1.4.xlsx` workbook.

## Included now
- Responsive admin workspace and design selector.
- All 10 non-empty design/calculation sheets listed from the workbook.
- 257 distinct aluminium section codes and their five colour-rate columns imported from the workbook `DATA` sheet.
- Rate search and editable rates (browser-local in preview mode).
- Section-based costing calculator with colour-wise rate lookup, line lengths, piece quantity, aluminium discount, glass, making, hardware and fixing.
- Saved calculation snapshots in browser local storage.
- Optional Supabase email/password authentication and costing-record insert.
- Supabase SQL starter schema and Netlify configuration.

## Important calculation limitation — read before using for live costing
This package is a deployable first application build, not yet a verified one-to-one replacement for the Excel workbook. The Excel contains design-specific formulas, linked sheets (`Sheet1` references `BOX`, `Sheet2` references `COLLER`), section-length logic, special kick-plate calculations and different input locations per design. Those formulas have **not** all been translated and validated in this first package. The current calculator is a generic section-rate estimator; do not use its totals as final customer/job costing until each design's formula mapping has been completed and compared against Excel.

The workbook DATA sheet contains the imported rate master. Rate values are included as a JSON seed file; the original workbook itself is not modified.

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP.
3. Open the extracted folder in terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed by Vite.

## Deploy to GitHub + Netlify
1. Create a new GitHub repository, e.g. `aluminium-costing`.
2. Upload/extract all files and folders from this ZIP into the repository root. `package.json`, `index.html`, `src/`, `public/`, `netlify.toml` must be at repository root.
3. In Netlify choose **Add new site → Import an existing project** and connect the GitHub repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy. The included `netlify.toml` already contains these settings.

## Supabase setup
1. Create a Supabase project.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Authentication settings, disable public signups. Create your admin user yourself from the Supabase dashboard.
4. In Netlify: Site configuration → Environment variables, add:
   - `VITE_SUPABASE_URL` = Project URL
   - `VITE_SUPABASE_ANON_KEY` = Supabase anon/publishable key
5. Trigger a fresh Netlify deploy so Vite can read the environment variables at build time.
6. Use the admin email/password to sign in.

Only the anon/publishable key belongs in frontend environment variables. **Never put the Supabase service_role/secret key in this application or GitHub.**

## Preview mode
If Supabase environment variables are absent, the app offers a local preview mode so you can inspect the interface. Preview data is stored only in that browser's local storage and is not shared or backed up. This is not secure production admin authentication.

## Next development milestone
Complete a formula-by-formula mapping for each design sheet from `2026.1.4.xlsx`, including exact section quantity/length rules, cross-sheet dependencies, discount logic, glass/making/hardware/fixing handling, and rounding. Then implement and compare sample cases against Excel before production use.
