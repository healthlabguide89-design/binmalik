# Binmalik Costing — Netlify deployment package

This version uses a simple admin username/password login handled by a Netlify server-side function. **Supabase authentication has been removed.**

## Configure admin login in Netlify
After importing the GitHub repository into Netlify, open **Site configuration → Environment variables** and add these three variables:

- `ADMIN_USERNAME` — your chosen admin username
- `ADMIN_PASSWORD` — your chosen strong admin password
- `SESSION_SECRET` — a long random secret (at least 32 characters) used to sign the secure session cookie

Do not put real credentials in GitHub, source files, or frontend environment variables. After adding/changing variables, trigger a fresh deploy. The login screen will accept only the username and password configured here. The session cookie is HttpOnly, Secure and SameSite=Strict, and expires after 8 hours.

## Deploy
1. Extract this ZIP and upload the contents of `binmalik-costing-app` to the root of a new GitHub repository.
2. In Netlify select **Add new site → Import an existing project** and connect the repository.
3. Build command: `npm run build`; publish directory: `dist`. `netlify.toml` already defines these settings and the serverless function directory.
4. Add the three environment variables above and redeploy.
5. Open the Netlify URL and sign in with your configured admin username/password.

## Local development
Run `npm install` and `npm run dev` for the frontend. The admin login endpoint is a Netlify Function, so to test authentication locally use Netlify CLI (`npx netlify dev`) and set the three environment variables in your local, untracked `.env` file.

## Current costing scope and important limitation
- Includes a responsive admin dashboard, 10 workbook design entries, 257 section codes and five colour-wise rate columns imported from the workbook DATA sheet.
- Includes a general section-based costing calculator, editable rate list and saved calculations in the current browser's local storage.
- Saved costing history and rate edits are **not yet shared across devices or stored in a central database**.
- The original workbook has design-specific formulas, linked sheets, section-length rules and special calculations. Those formulas have not all been mapped, implemented and checked against Excel in this build. Do not rely on the displayed totals for final commercial costing until each design has been validated against the original workbook.

## Security note
The login is checked server-side; credentials are not shipped to the browser. Use a unique strong password and keep `SESSION_SECRET` private. This protects the admin interface, but it does not yet add centralized persistence for costing records or rate changes.
