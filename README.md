# Keu Ekjon

Keu Ekjon is a mobile-first anonymous messaging application. Visitors can find a user, send a private anonymous message, and browse messages that recipients have chosen to publish. Registered users manage their public profile and inbox from the dashboard.

## Local setup

Create `.env.local` with these public Supabase project values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The Supabase schema and Row Level Security policies are currently managed outside this repository. Deployments must define `users`, `messages`, `message_reactions`, and `reactions` with policies matching the flows documented in `PROJECT_AUDIT.md`.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

Open [http://localhost:3000](http://localhost:3000). See `PROJECT_PRODUCT.md` for the product source of truth and `PROJECT_AUDIT.md` for architecture, operational risks, and prioritized follow-up work.
