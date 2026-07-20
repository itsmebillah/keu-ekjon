# Keu Ekjon Repository Audit

Audit date: 2026-07-20

Product vision, journeys, business rules, design language, and roadmap are maintained in `PROJECT_PRODUCT.md`.
Delivery sequencing is tracked in `ROADMAP.md`, durable choices in `DECISIONS.md`, and releases in `CHANGELOG.md`.

## Executive summary

Keu Ekjon is a mobile-first anonymous messaging application built with Next.js App Router, React, Tailwind CSS, and Supabase. The primary flows are public-wall discovery, authentication, public profile/message submission, a private link-based message view, and an authenticated inbox/profile dashboard.

The repository now passes lint, TypeScript, and a production build. This audit corrected the broken compose-to-inbox data mapping, separated browser and server Supabase clients, added boundary screens and input validation, resolved all lint failures, improved mobile sizing and accessibility, removed unused dependencies, and upgraded Next.js from 16.2.4 to 16.2.10.

The largest remaining production risk is external to the checked-in code: no database migrations or Row Level Security policies are versioned. Authorization, uniqueness, and data-integrity guarantees therefore cannot be verified or reproduced from this repository.

## Architecture and application flow

- Framework: Next.js 16 App Router with React 19 and strict TypeScript.
- Styling: Tailwind CSS 4 plus global glass/gradient primitives.
- Client state: local component state; Supabase Auth is the only shared external state.
- Data: Supabase Auth and Postgres, accessed with the public anonymous key.
- Animation: Framer Motion aurora and deterministic CSS-animated stars.
- Notifications: `react-hot-toast`.
- Deployment: Vercel metadata is present locally; `next build` is the deployment gate.

Routes:

- `/` and `/wall`: public message feed and user search.
- `/signup`, `/login`, `/forgot-password`, `/reset-password`: authentication lifecycle.
- `/u/[username]`: public profile and anonymous message form.
- `/compose`: recipient-based anonymous message composer with local draft persistence.
- `/message/[token]`: server-rendered token-link message.
- `/dashboard`: authenticated profile editor and received-message inbox.
- `/api/users/search`: bounded public username search.
- `/api/messages/send`: validated recipient lookup and message creation.
- `/api/messages/react`: legacy token/emoji reaction endpoint; not called by the current UI.

Expected database entities inferred from usage are `users`, `messages`, `message_reactions`, and `reactions`. Exact columns, indexes, constraints, triggers, and policies are absent from source control.

## Health assessment

| Area | Status | Notes |
| --- | --- | --- |
| Build | Healthy | Production build completes on Next.js 16.2.10. |
| Type safety | Healthy | Strict type check passes; application `any` usage removed. |
| Lint | Healthy | ESLint completes with zero warnings/errors. |
| Mobile UI | Cohesive | All screens now share viewport-bounded containers, safe areas, touch targets, typography, navigation, stationery, and state patterns. |
| Accessibility | Improved | Language, focus, reduced motion, labels, autocomplete, semantic links, and accessible names added. |
| Data layer | At risk | Schema/migrations/RLS absent; direct client mutations depend on external policies. |
| Error handling | Improved | Global error/not-found boundaries and operation feedback added. |
| Automated tests | Missing | No unit, integration, browser, or accessibility suite. |
| Observability | Missing | No structured logging, monitoring, analytics, or uptime checks. |
| PWA | Foundation complete | Manifest, generated icons, install guidance, secure worker headers, and privacy-aware offline fallback added. |
| Push notifications | Code complete, activation blocked | Migration, RLS, subscription API, delivery, worker, and center exist; required production credentials and applied migration are unavailable locally. |
| Visual system | Healthy | Shared shell, paper, forms, auth, cards, modal, loading, empty, and error patterns replace per-page duplication. |

## Bugs and issues fixed

- Fixed compose messages storing only `recipient` while the inbox queries `receiver_id`; the API now resolves email/username and stores receiver identity fields.
- Increased private message tokens from 10 to 16 Nano ID characters.
- Added server-side type, required-field, and length validation to message/reaction APIs.
- Removed unsafe PostgREST filter interpolation in recipient lookup.
- Sanitized and bounded user search and encoded client query parameters.
- Replaced a browser Supabase singleton used by server code with a stateless server client.
- Added explicit environment validation with actionable errors.
- Replaced all application `any` types with domain and Supabase types.
- Removed cascading state updates and missing dependencies from React effects.
- Made decorative stars deterministic, reducing hydration risk and animated DOM nodes.
- Added an auth-state subscription so navigation stays synchronized.
- Added global error and 404 experiences; missing tokens now use native not-found handling.
- Added a finite user-not-found state instead of endless loading.
- Replaced blocking dashboard alerts with toast feedback.
- Removed duplicate glass styles and consolidated surface tokens.
- Removed remote Google Fonts CSS from the critical path.
- Removed unused auth-helper, class utility, icon, email, and merge packages.
- Added a dedicated `typecheck` script and updated project documentation.
- Added a production PWA foundation without caching private messages or API responses.
- Added native route motion, haptics, network feedback, notification center, background subscription refresh, and privacy-minimal push architecture.
- Unified anonymous sends behind the validated API boundary.

## Mobile and UI findings addressed

- Header accounts for safe areas, has a compact mobile logo, 44px controls, and stable translucent background.
- Primary screens reserve header clearance and use mobile-first gutters.
- Fixed widths and invalid max-width utilities were replaced with bounded responsive widths.
- Cards/dialogs use smaller mobile radius and padding with larger breakpoint values.
- Dashboard usernames and links wrap without horizontal overflow.
- Notebook modal margins, typography, and padding scale down on narrow screens.
- Form inputs/buttons meet practical touch targets and expose browser autocomplete.
- Vibe/avatar selectors use explicit non-submit buttons and larger touch areas.
- Search, message, profile, and authentication inputs have accessible names.
- Global visible focus and reduced-motion behavior were added.
- `viewport-fit=cover`, device-width viewport, and a mobile theme color are declared.
- Root language is Bengali (`bn`) for assistive technology.
- Replaced generic gradient-heavy cards with a restrained midnight, plum, gold, and warm-paper identity.
- Rebuilt the composer and personal-page writer around the same ruled stationery surface.
- Added a stable safe-area-aware mobile bottom navigation for wall, writing, and account journeys.
- Added explicit `min-width: 0` and viewport-minus-gutter caps at root layout primitives to prevent Bengali min-content overflow.
- Unified loading, empty, missing, error, and offline copy around calm and honest recovery guidance.
- Responsive code was audited for 360px, 390px, 412px, and 430px constraints; automated true device emulation remains a roadmap item because the available Windows headless browser clamps layout viewport width.

## Performance and SEO

Completed:

- Reduced animated stars from 70 to 36 and removed post-mount random generation.
- Removed external font CSS from the critical path.
- Kept the token route server-rendered and used Next.js 16 metadata/viewport APIs.
- Added typed title/description and retained the application favicon.

Recommended:

- Add per-route metadata/Open Graph assets if public sharing/search acquisition becomes a goal.
- Add cursor pagination to wall/dashboard; both currently load all matching messages.
- Consider static CSS aurora animation instead of three continuous Framer Motion elements on low-end phones.
- Measure real-user Core Web Vitals before further optimization.

## Security, authorization, and data integrity

Required before production confidence:

1. Check in Supabase migrations and setup documentation.
2. Verify RLS permits anonymous reads only for public profile fields and public messages.
3. Verify only a receiver can read private inbox rows, set `is_read`, or publish a message.
4. Verify only an authenticated owner can update their profile row.
5. Add unique constraints for normalized username, auth user ID, token, and `(message_id, user_id)` reaction pairs.
6. Replace client read/modify/write reaction counts with a transaction/RPC; concurrent reactions can lose updates.
7. Add rate limits and abuse controls to message submission, search, and reactions.
8. Avoid public profile-email access. Anonymous email lookup currently relies on policy design that must reconcile lookup and privacy.
9. Move profile creation to an `auth.users` trigger or authenticated server workflow; email confirmation can leave auth/profile creation out of sync.
10. Decide whether `/message/[token]` is intentionally bearer-secret or recipient-authorized. Anyone with its token can currently read it.

After remediation, `npm audit --omit=dev` reports two moderate PostCSS advisories nested in the current latest stable Next.js 16.2.10. npm proposes a destructive downgrade to Next.js 9 when forced, so `npm audit fix --force` was intentionally rejected. Track the upstream Next.js release that updates nested PostCSS.

## Technical debt and remaining work

- Add Playwright mobile viewport coverage for every route and axe accessibility checks.
- Add API tests for validation, missing recipients, RLS denial, and malformed JSON.
- Add generated Supabase database types to both clients.
- Extract repeated auth card, field, button, message card, and modal primitives as the UI grows.
- Consolidate `/compose` API and direct `/u/[username]` insert behind one server boundary.
- Consolidate the unused legacy `reactions` API with `message_reactions`, or delete it after checking external consumers.
- Add loading skeletons and retry states for network failures on wall/dashboard/profile.
- Add error monitoring and privacy-conscious operational metrics.
- Add CI for lint, typecheck, build, tests, and dependency review.

## Verification performed

- `git fetch --prune`: completed; local `main` matched `origin/main` at audit start.
- `npm run lint`: passed with zero findings.
- `npm run typecheck`: passed.
- `npm run build`: passed; all 14 routes compiled/generated.
- `npm audit --omit=dev`: two moderate upstream nested PostCSS findings remain as documented.
- `git diff --check`: passed.
- Vercel production build: passed for the 18-route visual-system release; production alias is `https://keu-ekjon.vercel.app`.

## Next priorities

1. Version and review Supabase schema/RLS.
2. Add atomic reactions and endpoint rate limits.
3. Add end-to-end mobile/auth tests and CI gates.
4. Consolidate server mutations and generate database types.
5. Add observability and real-device performance measurements.
