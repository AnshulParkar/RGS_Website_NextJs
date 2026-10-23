# Roop Glass Solutions — Claude Project Context

Prepared 2026-10-02 from the current working tree and project notes. The repository is the source of truth; this handoff can become stale and does not prove production readiness.

## Project identity

- Project: Roop Glass Solutions (RGS) commercial website and content-management platform.
- Repository: `C:\Users\Anshul Parkar\Documents\GitHub\RGS_Website_NextJs`
- Branch observed: `main`, tracking `origin/main`.
- Purpose: present commercial glass, facade, cladding, partition, railing and framework work; show projects and insights; collect and manage commercial inquiries.
- Owner-confirmed direction: one **Contact Us / commercial inquiry** flow. Do not bring back a separate consumer-style “Get Quote” journey. Prefer production-oriented complete flows over isolated mockups.
- README positions RGS in Mumbai and serving Maharashtra and India. Verify public and operational claims before making them more specific.

## Working rules for Claude

1. Check `git status`, then inspect relevant files and diffs before editing. On 2026-10-02 the tree had extensive uncommitted changes. Treat them as user work; preserve them. Never reset/revert unrelated work.
2. Current code and explicit owner instructions override this document and README.
3. Keep business claims factual. Do not invent ratings, years of experience, addresses, guarantees, response-time promises, project scope, certifications, or endorsements. Seed records and asset names are not independent verification.
4. Keep the public lead journey to the Contact Us form. Inquiries are leads for follow-up, not e-commerce orders.
5. Keep secrets (especially Supabase service-role key) server-only. Do not expose or reproduce values from `.env`.
6. Do not claim live email, database, admin, storage, deployment, or build verification unless actually performed.
7. If building, capture the complete run and final exit status. “Compiled successfully” by itself is not a completed successful build.
8. Inspect before running DB setup or other mutating integration scripts; confirm target environment from existing configuration.

## Current state and verification

- Last observed working tree had modified tracked files and new/deleted files across homepage, contact, catalog, projects, insights, admin, Supabase, SEO and UI. Recheck before every edit.
- Prior build reached compilation/page-data stages, but no final successful exit code was recorded. Current build status is unknown.
- SMTP delivery, Supabase connectivity/data, admin auth/CRUD/upload, production deployment, and business data are not live-verified here.
- README advertises `.env.example`, but it was absent from the observed file listing. Check actual files before relying on that instruction.
- Package metadata still says `my-v0-project`, version `0.1.0`.
- README describes some capabilities as ready; treat those as intended features until code/integration behavior is verified.

## Stack and commands

- Next.js `^14.2.32` App Router, React 18, TypeScript 5.
- Tailwind CSS 3, Radix UI, Lucide; shared primitives in `components/ui/`.
- Supabase PostgreSQL + Storage. App access in `lib/supabase.ts` uses server-side REST; DB setup uses `pg` and `DATABASE_URL`.
- Zod for inquiry validation; Nodemailer and `@sendgrid/mail` dependencies. Inspect `lib/email.ts` to determine active provider/behavior.
- npm scripts: `dev`, `build`, `start`, `lint` (Next lint), `db:setup` (runs `scripts/setup-db.mjs` using `.env`).
- `sharp` was previously noted as an optional missing image-optimization dependency; recheck current package/deployment needs.

## Structure and routes

- `app/`: pages, API, root layout, metadata, sitemap and robots.
- `components/`: site sections, forms, catalog/project browsers and UI primitives.
- `lib/content.ts`: types and fallback categories/services/projects.
- `lib/supabase.ts`: Supabase data/storage access and fallback behavior.
- `lib/admin-auth.ts`: signed admin session helpers.
- `lib/email.ts`: transport and email templates; legacy quote language/code may remain.
- `supabase/schema.sql`: database schema.
- `scripts/setup-db.mjs`: schema application and initial seed.
- `scripts/sync-images.mjs`: inspect before running; may write to configured services.
- `public/assets/`, `public/images/`: image assets.
- Public routes in current listing: `/`, `/contact`, `/catalog`, `/catalog/[slug]`, `/projects`, `/projects/[slug]`, `/insights`, `/insights/[slug]`, `/terms`, plus generated `/robots.txt` and `/sitemap.xml`.
- Admin pages at `/admin`, `/admin/dashboard`; API under `/api/admin/` for login, logout, resource CRUD and upload. Public inquiry endpoint: `/api/contact`.
- Earlier notes say `/services` and `/portfolio` redirect to new routes; verify current route files before relying on that.

## Content model and business direction

Types in `lib/content.ts`:
- Category: name, slug, description, image, sort order.
- Service: category slug, excerpt/description, image, features, sort order, published flag.
- Project: category/service slugs, location, completion date, image/gallery/videos, featured/sort/published.
- Post: title/slug/excerpt/content/cover/publication date/order/published.
- Inquiry: contact details, service interest, message, preferred contact and status.

Fallback categories: Glass Facade Systems; ACP & Aluminium Cladding; Commercial Glass Work; Glass & Structural Railings; Roofing & Frameworks.

Fallback services: structural glazing, curtain wall, unitized glazing, ACP/aluminium cladding, commercial glass partitions, frameless glazing, glass railing, MS & SS framework. User has also explicitly named glass façade, ACP façade, partitions, glass railing, structural railing. Keep copy evidence-first and scoped to real commercial work.

Fallback project records: AJL Project (Bandra); Magic Square Malad; Amanora Mall (Pune); Income Tax Building (Mumbai); Tania Horizon (Thane); VVMC; MTDC Kharghar; NMMC Vashi; NMMC Airoli; TrueEarth (Vikhroli). Verify names, locations, dates, attribution and especially scope with owner records before presenting them as proven marketing evidence. Keep fallback behavior; align DB seed and types when editing.

## Inquiry and email behavior

- `app/api/contact/route.ts` validates name, optional company/email/location, phone, service interest, message, preferred contact (`phone`, `email`, `either`), required terms acceptance, and honeypot `website`.
- When configured, it stores an inquiry through `contentStore.adminCreate("inquiries", ...)`, sends team notification, returns 503 on notification failure if there is no DB fallback, and asynchronously sends customer confirmation when an email is provided.
- Keep this as the one public contact flow. Update old quote templates/copy rather than restoring quote workflows.
- Legacy code/docs include unapproved response-time / quote timeline promises (e.g. “within 24 hours”). Do not publish these unless owner verifies and requests them.
- Email is unverified live. Review stale quote language and escape user-supplied values in HTML templates.

## Supabase and admin

- Schema tables: `categories`, `services`, `projects`, `posts`, `inquiries`. Project arrays use JSONB. Inquiry status constraint: `new`, `responded`, `in_progress`, `closed`.
- `set_updated_at()` triggers update timestamps; RLS is enabled for all five tables. Schema comments state server-side service-role access and no anonymous write policies.
- Storage expects a bucket called `media`; README says public. Confirm the intended bucket policy and current upload behavior before changing access.
- `lib/admin-auth.ts` uses HMAC-SHA256 signed `rgs_admin_session` cookie, 8-hour expiry, timing-safe signature/password comparisons. Depends on `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
- Admin surface exists but live behavior/security was not verified. Review authorization on every endpoint and upload constraints before deployment.
- `scripts/setup-db.mjs` requires `DATABASE_URL`, applies `supabase/schema.sql`, and seeds if category count is zero. It mutates the target database.
- Server configuration references `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, SMTP variables, and `NEXT_PUBLIC_SITE_URL`. Never put service credentials in client code.

## SEO and known technical issues

- `app/layout.tsx` has global metadata/structured data; verify exact current content. `app/robots.ts` disallows `/admin` and `/api/`; `app/sitemap.ts` dynamically includes catalog, projects, insights and contact.
- Site URL handling currently selects the first trimmed part before `||`. Always use one valid URL. A previous `TypeError: Invalid URL` came from a value like `https://www.roopglass.com || http://localhost:3000`.
- `next/font/google` previously failed with EACCES when Google Fonts was unavailable. Avoid build-time remote font fetches in restricted environments; prefer local/system fonts.
- Structured data does not verify claims. Keep it accurate and consistent with visible content.
- A previous build printed “Compiled successfully” but no final exit code was captured. Rerun fully before saying build passed.
- Large delete/add patches previously failed when targeting the same file together; use focused updates or separate operations.

## Follow-up areas

1. Review current diffs before implementation.
2. Align README and email templates with the single Contact Us direction; quote leftovers were observed.
3. Decide whether to restore/create `.env.example`; never copy real credentials there.
4. Verify redirect routes and current admin/API protections in files.
5. Review HTML escaping, upload validation/limits, and Storage access.
6. Verify email, Supabase, admin, deployment and business facts in a safe configured environment.
7. Capture full build exit status if a build is run.

## Starter instruction for Claude

You are continuing work on the Roop Glass Solutions website in this repository. Inspect the current working tree and relevant files first, preserving all existing changes. Treat code and explicit owner instructions as authoritative and this document as orientation only. Keep one public Contact Us inquiry form. Keep business claims verified; do not invent ratings, response promises, years, project scopes, locations, or credentials. Keep Supabase service-role credentials server-only. Summarize the concrete files and changes after implementation, and report only validation that actually completed, including the final build exit status if run. Do not run database setup or other mutating integration scripts without checking their configured target first.
