# Changelog

All notable product releases are documented here.

## [Unreleased]

### Planned

- Production user metrics & analytics monitoring.

## [0.7.0-rc1] — 2026-08-05

### Added

- **Web Audio Sound Engine (`lib/sound.ts`):** Synthesized zero-asset audio cues for paper unfolding, wax seal snap, button tap, and letter submission.
- **Scalable Theme Engine (`lib/themes.ts`):** Multi-theme token engine supporting Midnight, Rain, Romantic, Coffee, Nature, and Minimal themes.
- **Tactile Haptic Patterns (`lib/haptics.ts`):** Vibration feedback for envelope opening, letter delivery, silent heart stamp reactions, and errors.
- **Playwright E2E Test Suite (`playwright.config.ts` & `e2e/critical-flows.spec.ts`):** Automated mobile viewport and critical journey tests.
- **PWA Diagnostics & Browser Installation Guide (`docs/PWA_DIAGNOSTICS.md`):** Comprehensive browser install matrix for Chrome, Brave, Edge, Samsung Internet, and iOS Safari.

### Security & Integrity

- Full codebase audit: zero `console.log` statements, zero `TODO` markers, 100% strict TypeScript types, and zero ESLint warnings.


### Added

- Bespoke SVG vector icon system (`components/ui/Icons.tsx`) replacing all text/emoji icon placeholders across navigation, cards, and buttons.
- Complete design system specification (`DESIGN_SYSTEM.md`) and product mandate (`PRODUCT_BIBLE.md`).
- 3-destination fixed mobile bottom navigation (Home Gallery, Floating Compose Action, Personal Desk) with top app bar notification badge.
- Re-imagined Home Letter Art Gallery (`/wall`) with postbox search lookup, wax seal category tags, and silent heart stamp reactions.
- Intimate Envelope Unfolding Modal (`LetterModal.tsx`) with animated entry.
- Personal Letter Desk (`/dashboard`) with unread filter toggle, stationery avatar selector, and quick link share card.
- Platform-aware PWA installation prompt (`PwaManager.tsx`) supporting iOS Safari, Chrome, Brave, Edge, and Samsung Internet.


### Added

- Comprehensive base Supabase schema migration (`202608050001_base_schema.sql`) for `users`, `messages`, and `message_reactions` with strict Row Level Security (RLS) policies.
- Atomic PostgreSQL RPC function (`toggle_reaction`) for race-condition free message reaction toggles.
- Server-side sliding-window rate limiting utility (`lib/rate-limit.ts`) applied to `/api/messages/send` and `/api/users/search`.
- Strategic Product Audit and Master Evolution Plan (`implementation_plan.md`).

### Changed

- Updated Wall page reaction handler to invoke atomic RPC function with resilient fallback.
- Enforced 429 Too Many Requests response headers with localized Bengali retry guidance on anonymous message submission.


### Added

- Native-feeling route transitions, supported-device haptics, premium toast styling, and connection feedback.
- In-app notification center with read state and calm Bengali presentation.
- Versioned notification and push-subscription schema with per-user RLS and automatic new-letter notification trigger.
- Authenticated push subscription APIs, optional VAPID delivery, stale endpoint cleanup, and background subscription refresh.
- Service-worker push display and focused notification-click navigation.

### Changed

- Unified all anonymous letter delivery through one validated server endpoint.
- Reorganized the service worker around explicit public-static and private-route boundaries.
- Kept notification navigation hidden until database and production credentials are fully configured.

### Security

- Push payloads contain no letter text or sender identity.
- Dashboard, notification center, token letters, and API responses remain excluded from runtime caching.

## [0.3.0] — 2026-07-20

Production: `https://keu-ekjon.vercel.app`

### Changed

- Redesigned the complete application around a unified warm, premium, letter-first visual system.
- Rebuilt public wall, personal sender page, compose, token letter, dashboard, login, signup, recovery, offline, error, not-found, loading, empty, and modal experiences.
- Introduced a mobile safe-area bottom app bar and compact branded top navigation.
- Made ruled premium paper the central writing and reading surface.
- Reworked Bengali product copy to be calmer, clearer, and emotionally consistent.
- Replaced continuous Framer Motion ambience with lighter CSS atmosphere.

### Added

- Shared app shell, auth card, stationery, letter modal, empty-state, and loading-state primitives.
- PWA shortcuts for writing, inbox, and wall.
- Viewport containment rules that prevent min-content overflow across target phone widths.
- `ROADMAP.md`, `DECISIONS.md`, and `CHANGELOG.md` living documents.
- Successful Vercel production release of the cohesive mobile redesign.

### Removed

- Framer Motion runtime dependency after eliminating its final use.
- Independent per-page visual patterns that created inconsistent spacing and controls.

## [0.2.0] — 2026-07-20

### Added

- Production PWA foundation: manifest, generated maskable/Apple icons, install guidance, standalone metadata, secure worker headers, and privacy-aware offline fallback.
- Comprehensive `PROJECT_PRODUCT.md` specification.

## [0.1.0] — 2026-07-20

### Fixed

- Correct recipient identity mapping for composed messages.
- API validation, Supabase server/browser separation, typing, React lint errors, and key mobile/accessibility issues.

### Added

- Global error/not-found boundaries, explicit environment validation, repository audit, and production verification scripts.
