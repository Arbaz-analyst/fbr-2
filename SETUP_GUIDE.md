# FBR Digital Invoicing Portal - Setup Guide

## Local setup

1. Install Node.js LTS from `https://nodejs.org/`.
2. Open the project folder in PowerShell.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env`.
5. Fill in SMTP settings and Postgres connection details in `.env` for local use only.
   - Use `POSTGRES_URL` for Vercel Postgres.
   - If you use Supabase, put the Supabase Postgres connection string in `POSTGRES_URL`.
   - Set `FBR_API_TOKEN` if the server should own the FBR token.
   - Set `FBR_ENV=sandbox` for testing or `FBR_ENV=production` for live calls.
   - Keep `FBR_DI_ROUTING_MODE=token` to match the PDF's note that DI routing depends on the security token.
   - Set `FBR_TRANS_TYPE_ID` so the backend can validate item tax rates against the FBR reference table.
   - Set `PROXY_URL` if your FBR calls must exit through a static-IP proxy such as QuotaGuard or Fixie. Use an `http://` proxy endpoint.
   - Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` for the admin portal.
   - Keep `ENABLE_LEGACY_JSON_IMPORT=false` in production unless you intentionally want one-time seed import from local JSON.
   - Do not commit `.env`; configure production secrets in Vercel Environment Variables.
6. Start the backend API:
   ```bash
   npm start
   ```
7. In another terminal, serve the frontend:
   ```bash
   python -m http.server 8000
   ```
8. Open `http://localhost:8000`.

## Vercel deployment

1. Push the project to GitHub.
2. Import it into Vercel.
3. Add the Postgres integration or set `POSTGRES_URL`.
4. Add environment variables in Vercel (do not rely on local `.env` in production):
   - `POSTGRES_URL`
   - `FBR_API_TOKEN`
   - `FBR_ENV`
   - `FBR_GATEWAY_BASE_URL`
   - `FBR_DI_ROUTING_MODE`
   - `FBR_TRANS_TYPE_ID`
   - `PROXY_URL`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH`
   - `ENABLE_LEGACY_JSON_IMPORT=false`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_SECURE`
   - `EMAIL_FROM`
5. Deploy.

## Important notes

- The backend is now serverless and handled by `api/index.js`.
- Local JSON files are not suitable for persistence on Vercel; deploys are ephemeral and `fbr_portal.json` resets every deploy.
- A live Postgres URL is required for user/session/invoice persistence. Set `POSTGRES_URL` in Vercel before use.
- Do not rely on `.env` for production; use Vercel Environment Variables instead.
- `ENABLE_LEGACY_JSON_IMPORT=false` should remain in production unless you intentionally want one-time seed import from `fbr_portal.json`.
- The backend automatically creates `users`, `sessions`, `invoices`, `activity`, and `admin_users` if they do not exist.
- The backend resolves DI and reference endpoints from the PRAL PDF and never accepts a client-supplied upstream URL.
- `FBR_ENV` still exists, but it only changes the DI URL when `FBR_DI_ROUTING_MODE=explicit`; otherwise token-based routing uses the security token routing mode.
- For FBR whitelisting, Vercel IPs rotate. Use a static proxy such as QuotaGuard or Fixie and set `PROXY_URL`.
- The admin login page no longer contains any default credentials; admin access is provisioned from environment variables only.
