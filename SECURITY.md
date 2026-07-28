# Security Policy

## Product Boundary

Keu Ekjon handles anonymous messages, authenticated inboxes, public profiles, and bearer-token message links. Database Row Level Security is part of the security boundary and must be reviewed with the application code.

Before a production deployment, verify that:

- anonymous users can read only public profile fields and published messages;
- only a recipient can read private inbox messages, mark them read, or publish them;
- only an authenticated owner can update a profile;
- message submission, search, reactions, and push endpoints are rate limited;
- normalized usernames, auth identities, message tokens, and reaction pairs are unique;
- service-role and VAPID private keys remain server-only.

See [PROJECT_AUDIT.md](PROJECT_AUDIT.md) for the current risk register.

## Secrets

Use [`.env.example`](.env.example) as the configuration contract. Never commit populated environment files, Supabase service-role keys, VAPID private keys, database exports, private messages, or user email lists.

## Reporting

Do not publish exploit details or private-message data in a GitHub issue. Report suspected vulnerabilities privately to [itsmbillah@gmail.com](mailto:itsmbillah@gmail.com), including affected routes, reproduction steps, and impact.

