# Keu Ekjon Roadmap

Last updated: 2026-07-20

## Product Vision

Keu Ekjon is the warm, mobile-first place where Bengali users write and receive the words that are hardest to say aloud. It should feel like personal stationery, not messaging software. Privacy, emotional safety, simplicity, and human warmth guide every phase.

## Current Status

The anonymous-letter MVP is functional and has completed its first cohesive visual-system redesign. Public discovery, personal pages, anonymous writing, inbox reading, selective publishing, authentication, recovery, and an installable PWA shell are available. The code passes lint, strict TypeScript, and production builds.

Production confidence is still constrained by missing versioned Supabase migrations/RLS, automated tests, moderation, rate limiting, and observability.

## Completed

- Anonymous personal pages and shareable usernames.
- Anonymous letter writing without sender signup.
- Recipient inbox, unread state, and intentional wall publishing.
- Public wall, username search, and reactions.
- Authentication and password recovery.
- Unified warm nighttime/stationery visual system.
- Shared app shell, responsive navigation, paper, modal, auth, empty, loading, error, and offline primitives.
- Mobile-first layouts with viewport/safe-area containment.
- Installable PWA manifest, icons, shortcuts, service worker, and offline fallback.
- Native route transitions, supported-device haptics, premium toasts, and connection feedback.
- Notification center UI, versioned notification/subscription migration, push APIs, background registration, and service-worker delivery.
- One validated server boundary for both anonymous letter-writing surfaces.
- Reduced-motion behavior and baseline accessible form semantics.
- Product, audit, roadmap, decision, and release documentation.

## Current Sprint

Theme: Release Candidate & Production Deployment.

- [x] Versioned base Supabase schema and RLS for every table/action (`202608050001_base_schema.sql`).
- [x] Atomic PostgreSQL reaction RPC function (`toggle_reaction`).
- [x] Add rate limiting and basic abuse prevention to message submission & user search.
- [x] Redesign `/wall` into a curated Letter Art Gallery.
- [x] Replace text icon placeholders (`✉`, `✎`, `♡`, `♢`) with custom SVG stationery icons (`components/ui/Icons.tsx`).
- [x] Streamline mobile navigation into 3 primary destinations (Home, Floating Compose, Me) with top bar notification badge.
- [x] Build intimate envelope unfolding modal (`LetterModal.tsx`).
- [x] Transform `/dashboard` into a Personal Letter Desk with unread filter and share link box.
- [x] Web Audio API Synthesized Sound Engine (`lib/sound.ts`).
- [x] Scalable Theme Engine (`lib/themes.ts`).
- [x] Playwright E2E mobile and desktop test suite (`playwright.config.ts` & `e2e/critical-flows.spec.ts`).
- [x] PWA Diagnostics & Browser Installation Guide (`docs/PWA_DIAGNOSTICS.md`).

## MVP Checklist

- [x] Recipient account and personal page.
- [x] Shareable personal link.
- [x] Anonymous sender flow without signup.
- [x] Private recipient inbox.
- [x] Letter-focused writing and reading experience.
- [x] Recipient-controlled public sharing.
- [x] Mobile-first responsive system.
- [x] Installable PWA foundation.
- [ ] Versioned and verified database authorization.
- [ ] Abuse reporting, blocking, and rate limiting.
- [ ] Automated critical-journey tests.
- [ ] Privacy policy, terms, retention, and deletion flow.
- [ ] Production monitoring and alerting.

## Phase 1 — Trustworthy Anonymous Letters

- Versioned schema, RLS, constraints, and seed/test setup.
- Atomic reactions and consistent message command layer.
- Report, block, delete, and recipient safety controls.
- Rate limiting, content limits, and abuse telemetry.
- Account/profile lifecycle reliability, including confirmed-email profile creation.
- Mobile E2E, accessibility, and deployment test suite.

## Phase 2 — A Better Personal Letter Box

- Cursor pagination and refined loading/retry states.
- Private archive/collections and deliberate deletion.
- Tasteful stationery choices with strict performance budgets.
- Recipient-controlled exports.
- Optional opt-in new-letter push notifications.
- Privacy-safe product metrics and real-user Core Web Vitals.

## Phase 3 — Emotional Formats

- Shared configurable `message_type` domain.
- Anonymous Confession.
- Anonymous Compliments.
- Anonymous Questions.
- Anonymous Feedback.
- Anonymous Secret Notes.
- Each format reuses identity, privacy, safety, inbox, and publication infrastructure.

## Phase 4 — Memory and Appreciation

- Anonymous Appreciation.
- Anonymous Memory Sharing.
- Anonymous Crush Messages with stronger safety defaults.
- Prompt collections and recipient-selected invitations.
- Time-bound or private memory boxes with clear retention.

## Phase 5 — Thoughtful Connection

- Optional recipient responses without deanonymizing senders.
- Consent-aware notification and re-engagement system.
- Bengali writing assistance that preserves author voice.
- Mature moderation tooling and operational workflows.
- Internationalization only after the Bengali experience is excellent.

## Future Ideas

- “একটা স্মৃতি লিখুন” share campaigns.
- Year-end private memory box.
- Time-locked letters.
- Elegant letter export.
- Recipient-designed prompts.
- Ephemeral letters with transparent retention.
- Gentle sender reconsideration prompts for harmful language.

## Technical Debt

- Core-table migrations and RLS remain external; notification tables are now versioned.
- Reaction counts are client read/modify/write rather than atomic.
- Legacy `reactions` and current `message_reactions` models overlap.
- Database-generated TypeScript types are absent.
- Network retry/error states are incomplete on data-heavy screens.
- No automated screenshot, E2E, API, accessibility, or PWA tests.
- Two moderate PostCSS advisories remain nested in the latest stable Next.js package.

## Backlog

- Normalize/reserve usernames and support safe username changes.
- Add route-specific metadata and social share images.
- Add message pagination and virtualized long collections if needed.
- Add privacy-preserving error monitoring.
- Activate and device-test the implemented notification architecture after credentials and migration are available.
- Test real installed behavior on Android and iOS hardware.
- Evaluate a local Bengali reading font only if performance and licensing are acceptable.
- Add encrypted offline drafts only after a threat-model review.
