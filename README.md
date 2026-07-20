# Keu Ekjon

Keu Ekjon is a mobile-first anonymous messaging application. Visitors can find a user, send a private anonymous message, and browse messages that recipients have chosen to publish. Registered users manage their public profile and inbox from the dashboard.

## Local setup

Create `.env.local` with these public Supabase project values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_CONTACT_EMAIL=
SUPABASE_SERVICE_ROLE_KEY=
```

The Supabase schema and Row Level Security policies are currently managed outside this repository. Deployments must define `users`, `messages`, `message_reactions`, and `reactions` with policies matching the flows documented in `PROJECT_AUDIT.md`.

Apply migrations from `supabase/migrations` before enabling their corresponding UI. Push navigation remains hidden until every push credential is configured, preventing a partial production experience.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

Project documentation:

- `PROJECT_PRODUCT.md` — product vision, journeys, rules, and experience standards.
- `PROJECT_AUDIT.md` — architecture, health, risks, and verification.
- `ROADMAP.md` — delivery phases, sprint, debt, and backlog.
- `DECISIONS.md` — durable product and engineering decisions.
- `CHANGELOG.md` — release history.
