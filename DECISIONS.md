# Keu Ekjon Product and Engineering Decisions

Important decisions are append-only. Superseded decisions remain for context and link to their replacement.

## D-001 — Product decisions are letter-first

Date: 2026-07-20

Decision: Evaluate every feature and implementation by whether it improves the emotional act of writing or receiving a private letter. Technical possibility alone is not a reason to build.

Reasoning: Keu Ekjon’s differentiation is emotional safety and human warmth, not feature breadth. This prevents drift toward a generic social/chat product.

## D-002 — Bengali mobile users are the primary audience

Date: 2026-07-20

Decision: Design at 360px, 390px, 412px, and 430px first, with Bengali copy and wrapping treated as first-class constraints. Desktop enhances density but does not change journeys.

Reasoning: Product usage and language shape layout, input, typography, navigation, performance, and accessibility.

## D-003 — Anonymous messages are private by default

Date: 2026-07-20

Decision: Only recipients may deliberately publish received letters. Sender identity is not displayed. Offline caches exclude API responses, inboxes, and bearer-token messages.

Reasoning: Privacy is a foundational product promise. Convenience must not create unexpected persistence or disclosure.

## D-004 — One restrained visual system

Date: 2026-07-20

Decision: Use a quiet midnight environment, warm cream paper, muted plum/gold accents, serif letter typography, restrained glass around utility UI, and slow/static natural atmosphere. Reuse shared shell, stationery, modal, form, state, and navigation primitives.

Reasoning: Independent Tailwind compositions caused drift and a generic dashboard feel. Shared primitives make emotional consistency maintainable.

## D-005 — The composer is the emotional center

Date: 2026-07-20

Decision: Both compose surfaces use ruled premium-paper editing, generous line height, a letter salutation prompt, calm privacy reassurance, visible length guidance, and one clear delivery action.

Reasoning: The writing moment is the product’s core value and deserves the strongest hierarchy and least distraction.

## D-006 — Mobile navigation uses a stable bottom app bar

Date: 2026-07-20

Decision: Provide three primary mobile destinations—wall, write, and account/inbox—in a safe-area-aware bottom bar; retain a compact branded top bar and desktop navigation.

Reasoning: These destinations map to core journeys and remain reachable by thumb without imitating chat tabs or adding feature noise.

## D-007 — Prefer CSS atmosphere over continuous JavaScript animation

Date: 2026-07-20

Decision: Remove Framer Motion from ambient backgrounds and use restrained static gradients plus lightweight deterministic stars.

Reasoning: The emotional mood remains while bundle size, hydration work, battery/GPU use, and low-end phone risk decrease.

## D-008 — PWA offline behavior is privacy-aware, not data-complete

Date: 2026-07-20

Decision: Cache the offline page and static assets only. Do not cache APIs, token letters, inbox data, or anonymous message submissions. Do not queue offline sends yet.

Reasoning: Native-like behavior does not justify storing sensitive words unexpectedly. Offline sending requires an explicit encryption, consent, conflict, and delivery design.

## D-009 — Use Next.js native PWA conventions

Date: 2026-07-20

Decision: Use App Router manifest/icon routes, standalone display, Apple web-app metadata, shortcuts, secure service-worker headers, and a small first-party worker rather than a webpack-dependent PWA plugin.

Reasoning: This follows the bundled Next.js 16 guidance, keeps Turbopack builds intact, and avoids unnecessary dependencies.

## D-010 — Database authorization must be reproducible

Date: 2026-07-20

Decision: Treat missing migrations/RLS as the highest production risk. Client-side ownership checks are UX only and never substitutes for Postgres policies.

Reasoning: Anonymous/public/authenticated access coexist in the same data model. Only tested database authorization can uphold privacy.

## D-011 — Do not present invalid responsive screenshots as evidence

Date: 2026-07-20

Decision: Document responsive screen behavior in this release rather than commit screenshots produced by Windows headless Chromium, whose minimum layout viewport remained roughly 500px while the bitmap was cropped smaller.

Reasoning: Evidence must be truthful. Automated device emulation will be added with Playwright; current code uses explicit viewport containment and passed static overflow/control audits.

## D-012 — Notifications are quiet, opt-in, and privacy-minimal

Date: 2026-07-20

Decision: Notifications announce only that a new letter exists. They never contain letter text or sender information. Permission follows a clear user action, subscriptions belong to authenticated users under RLS, and navigation remains hidden until production infrastructure is configured.

Reasoning: Re-engagement must not leak sensitive content, surprise users, or expose a half-configured feature.

## D-013 — Native feel comes from behavior, not imitation

Date: 2026-07-20

Decision: Use fast restrained route transitions, supported-device haptics, safe-area navigation, premium feedback, honest offline states, and resilient startup behavior. Do not copy platform chrome or add ornamental motion.

Reasoning: A flagship consumer app feels coherent and responsive. Platform mimicry ages poorly and can reduce accessibility.

## D-014 — One server boundary owns anonymous delivery

Date: 2026-07-20

Decision: Both the recipient-profile writer and general composer submit through `/api/messages/send`. Notification dispatch and future rate limits attach to that boundary.

Reasoning: Duplicate direct database writes caused behavior drift and made security, validation, and notification guarantees difficult to maintain.

## D-015 — Versioned database schema and atomic operations

Date: 2026-08-05

Decision: Maintain versioned base schema migrations in `supabase/migrations/202608050001_base_schema.sql` with explicit PostgreSQL RLS policies, sliding-window rate limiting on public API boundaries, and atomic RPC functions for state mutations like reactions.

Reasoning: Authorization and data integrity must be reproducible from source control and protected against concurrent write loss or unthrottled API abuse.

## D-016 — Unified Product & Design Architecture

Date: 2026-08-05

Decision: Enforce a single cohesive design system (`DESIGN_SYSTEM.md`) and product mandate (`PRODUCT_BIBLE.md`) across all screens before executing visual rebuilds. Replace text placeholders with vector SVG stationery icons and establish tactile paper/gallery surfaces across all routes.

Reasoning: Isolating screen designs creates visual fragmentation. Designing the full product architecture holistically ensures consistent emotional resonance and mobile excellence.


