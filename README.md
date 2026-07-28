# Keu Ekjon

Mobile-first anonymous messaging with private inboxes, deliberate publishing, and a calm Bengali experience.

![Keu Ekjon social preview](assets/social-preview/keu-ekjon-social-preview.png)

[![Version](https://img.shields.io/badge/version-0.4.0-0f766e?style=flat-square)](CHANGELOG.md)
[![Status](https://img.shields.io/badge/status-active-15803d?style=flat-square)](ROADMAP.md)
[![Framework](https://img.shields.io/badge/framework-Next.js%2016-111827?style=flat-square)](#technology-stack)
[![Language](https://img.shields.io/badge/language-TypeScript-2563eb?style=flat-square)](#technology-stack)

[Live Application](https://keu-ekjon.vercel.app) | [Product Vision](PROJECT_PRODUCT.md) | [Repository Audit](PROJECT_AUDIT.md) | [Roadmap](ROADMAP.md) | [Security](SECURITY.md)

## Overview

Keu Ekjon lets visitors find a person and send them a private anonymous message. Registered users manage a public identity and private inbox, then choose which messages become visible on the public wall. The product uses Bengali copy, letter-inspired surfaces, restrained motion, and mobile navigation to make the experience personal without making privacy promises the code cannot support.

The Next.js application implements the public, authentication, compose, inbox, profile, reaction, PWA, and push-notification foundations. Supabase provides authentication and data access. Core schema and policy guarantees remain environment-managed; the checked-in notification migration does not yet make the complete database reproducible.

## Implemented Features

- Public wall with message discovery and user search
- Anonymous message composition by username or email lookup
- Recipient dashboard with profile editing and private inbox
- Recipient-controlled publishing to the public wall
- Token-based private message route and message reactions
- Sign-up, login, password recovery, reset, and synchronized auth navigation
- Bengali-first responsive design with safe areas and mobile bottom navigation
- Loading, empty, missing, offline, and error recovery states
- PWA manifest, service worker, offline screen, install guidance, and haptics
- Push-subscription and notification-center foundations with privacy-minimal payloads
- Server-side validation and bounded search/message inputs

## Screenshot

<p align="center">
  <img src="assets/screenshots/keu-ekjon-mobile.png" alt="Keu Ekjon public wall empty state on mobile" width="390">
</p>

The capture shows the public wall with no published letters. Private inbox content is intentionally excluded from repository assets.

## Architecture

```mermaid
flowchart LR
    Visitor[Visitor] --> Next[Next.js App Router]
    Member[Authenticated member] --> Next
    Next --> Routes[Validated API routes]
    Next --> Auth[Supabase Auth]
    Routes --> DB[(Supabase Postgres + RLS)]
    DB --> Inbox[Private inbox]
    DB --> Wall[Published wall]
    Routes --> Push[Web Push delivery]
    Push --> Worker[Service worker]
```

The browser uses the public Supabase key, while service-role and VAPID private keys are restricted to server routes. Database policies are therefore mandatory application controls, not optional deployment configuration.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Application | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4, custom letter and mobile UI system |
| Data and auth | Supabase Auth and PostgreSQL |
| Notifications | Web Push, VAPID, service worker |
| Feedback | React Hot Toast, haptics, network-state UI |
| Delivery | Vercel |

## Repository Structure

```text
app/                  Routes, layouts, boundaries, metadata, and API handlers
components/           Animation, layout, notification, PWA, and UI primitives
lib/                  Supabase clients, domain types, push, and haptics
public/               Service worker and static delivery assets
supabase/migrations/  Versioned notification schema and policies
assets/               Curated screenshots and social-preview artwork
```

## Local Development

```powershell
git clone https://github.com/itsmebillah/keu-ekjon.git
Set-Location keu-ekjon
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Configuration

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser-safe | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe | Public key governed by RLS |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Browser-safe | Push subscription public key |
| `VAPID_PRIVATE_KEY` | Server-only | Push signature key |
| `VAPID_CONTACT_EMAIL` | Server-only | VAPID operator contact |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only | Restricted administrative operations |

Apply versioned migrations before enabling their corresponding UI. The full `users`, `messages`, and reaction schema plus RLS policies must match the contracts in [PROJECT_AUDIT.md](PROJECT_AUDIT.md).

## Verification

```powershell
npm run lint
npm run typecheck
npm run build
```

Automated unit, API, browser, and accessibility tests are not yet present. Adding Playwright mobile flows and RLS integration tests is a current roadmap priority.

## Known Limitations

- Core database schema and RLS policies are not fully versioned in the repository.
- Message submission, search, and reaction paths still need production-grade abuse controls and rate limits.
- Reaction counts require an atomic database operation for concurrency safety.
- The token message route is a bearer-secret design until recipient authorization is implemented.
- Wall and inbox queries need pagination for larger datasets.
- Observability and automated test coverage are missing.

## Roadmap

Delivery phases, technical debt, and current priorities are tracked in [ROADMAP.md](ROADMAP.md). Completed changes are recorded in [CHANGELOG.md](CHANGELOG.md), and durable product decisions in [DECISIONS.md](DECISIONS.md).

## Contributing and Security

Read [PROJECT_PRODUCT.md](PROJECT_PRODUCT.md), [PROJECT_AUDIT.md](PROJECT_AUDIT.md), and [SECURITY.md](SECURITY.md) before changing message visibility, identity, token, reaction, or push behavior. Use synthetic messages and accounts in all public fixtures and screenshots.

## License

No open-source license is currently declared. The source is publicly visible, but reuse rights are not granted until a license is added by the repository owner.

---

**Md. Masum Billah** | Data Analyst, Automation Developer, and Business Intelligence Specialist

[Portfolio](https://itsmebillah.github.io/) | [GitHub](https://github.com/itsmebillah) | [Email](mailto:itsmbillah@gmail.com) | [Live Demo](https://keu-ekjon.vercel.app) | [Documentation](PROJECT_AUDIT.md) | [Related: Company Hub](https://github.com/itsmebillah/company-hub)
