# Changelog

All notable product releases are documented here.

## [Unreleased]

### Planned

- Versioned Supabase schema and RLS foundation.
- Automated mobile and accessibility test suite.

## [0.4.0] — 2026-07-20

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
