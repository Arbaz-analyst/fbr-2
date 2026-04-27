# FBR Digital Invoicing Portal

This project includes a frontend UI for building FBR invoice requests and a Vercel-compatible backend API for sending requests to FBR sandbox and production endpoints.

## What is included

- `index.html` - frontend UI
- `style.css` - page styling
- `app.js` - frontend logic
- `api/index.js` - serverless API entrypoint for Vercel and local Node usage
- `api/fbr-api.js` - PRAL/PDF-driven endpoint map
- `api/fbr-fetch.js` - FBR request wrapper with optional static-proxy routing
- `proxy-server.js` - compatibility entrypoint that forwards to `api/index.js`
- `admin.html` - admin dashboard for viewing user details
- `package.json` - Node.js dependencies and start script
- `SETUP_GUIDE.md` - setup instructions

## Features

- User authentication system
- Interactive invoice builder
- Sandbox testing environment
- API request proxy to bypass CORS
- Email notifications for API responses
- Admin dashboard for viewing user login details
- Postgres-backed persistence for users, sessions, invoices, and activity history
- Admin dashboard fed by `/api/admin/stats`
- Optional static-IP proxy routing for FBR calls through `PROXY_URL`

## Architecture

- All backend routes are handled through `api/index.js`
- Vercel rewrites `/api/*` to that single serverless entrypoint
- No backend state is stored in local JSON files or in-memory session stores after startup
- Session and history data persist through Postgres, which is safe for Vercel serverless functions
- Legacy data in `fbr_portal.json` is imported only when `ENABLE_LEGACY_JSON_IMPORT=true`

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in SMTP and database settings.
   - For Vercel Postgres, set `POSTGRES_URL`
   - For Supabase, set `POSTGRES_URL` to your Supabase Postgres connection string
   - Set `FBR_API_TOKEN` if the server should hold the FBR token instead of the browser
   - Set `FBR_ENV` to `sandbox` or `production`
   - Leave `FBR_DI_ROUTING_MODE=token` to follow the PDF note that DI routing is driven by the security token
   - Set `FBR_TRANS_TYPE_ID` for strict tax-rate reference validation
   - Set `PROXY_URL` if FBR traffic must go through a static-IP proxy. Use an `http://` proxy endpoint.
   - Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` for admin access
   - Keep `ENABLE_LEGACY_JSON_IMPORT=false` in production unless you explicitly want one-time local seed import
3. Start the backend API:
   ```bash
   npm start
   ```
4. Serve the static frontend in another terminal:
   ```bash
   python -m http.server 8000
   ```
5. Open:
   ```text
   http://localhost:8000
   ```

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Ensure the `api/` directory is included in the deployment source.
4. Configure environment variables in Vercel's dashboard. Do not rely on a local `.env` file in production.
   - `POSTGRES_URL` or the Vercel Postgres integration
   - `DATABASE_URL` (optional alias)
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

## Notes

- The backend API is required for CORS bypass, authentication, persistence, and email delivery.
- `users` stores `ntn_cnic`, `name`, `email`, and a SHA-256 `token_hash`; raw bearer tokens are not persisted.
- `activity` stores the FBR endpoint called, timestamp, response status, timing, and request/response metadata.
- The backend resolves FBR endpoints from the PRAL PDF. By default it uses token-based DI routing on `/di_data/v1/di/postinvoicedata` and `/di_data/v1/di/validateinvoicedata`, because the manual says sandbox vs production routing is driven by the security token.
- If you need explicit `_sb` sandbox URLs, set `FBR_DI_ROUTING_MODE=explicit`; `FBR_ENV` will then choose between `_sb` and production variants.
- Before any FBR invoice call, the backend validates `sellerNTNCNIC`, `invoiceDate`, and item `hsCode` / `rate` / `uoM` against FBR reference APIs.
- When `PROXY_URL` is set, FBR requests are routed through the configured proxy so you can front them with static whitelisted IPs. The current deployment path expects an `http://` CONNECT proxy endpoint.
- Vercel deployment requires a live Postgres database; `fbr_portal.json` cannot persist user/session state across deploys.
- `ENABLE_LEGACY_JSON_IMPORT=false` should remain set in production unless you intentionally want one-time seed import from `fbr_portal.json`.
- Admin credentials come only from environment variables; the frontend no longer exposes any default username/password.
- Do not store credentials in frontend files.
