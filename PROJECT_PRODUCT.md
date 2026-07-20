# Keu Ekjon Product Specification

Last updated: 2026-07-20

Current release: 0.4.0 native-interaction and notification architecture milestone.

## Product vision

Keu Ekjon (“কেউ একজন”) is a mobile-first anonymous letter experience for Bengali users. A person creates a personal page, shares its link, and receives heartfelt digital letters from anyone without revealing the sender or requiring the sender to create an account.

The product is not a chat application. It should feel like opening a quiet notebook and finding words someone could not say aloud: warm, human, personal, calm, and memorable. Technology should disappear behind the emotional act of writing and receiving a letter.

## Product goals

1. Let a recipient create and share a personal anonymous-letter page in minutes.
2. Let a sender write and deliver a letter with no account and minimal friction.
3. Protect sender anonymity and recipient privacy by default.
4. Make writing feel emotionally meaningful without ornamental excess.
5. Deliver an excellent experience on common Bengali-user smartphone widths.
6. Remain structurally ready for adjacent anonymous formats without rebuilding the messaging core.
7. Be installable and reliable as a lightweight Progressive Web App.

Non-goals for the current scope include real-time chat, sender identity discovery, follower graphs, public engagement feeds as the primary experience, and attention-maximizing mechanics.

## Target audience

Primary audience: Bengali-reading smartphone users who want to invite honest, affectionate, difficult, or reflective messages from friends, classmates, colleagues, partners, and social audiences.

The product should support Bengali-first content while accepting English and mixed Bengali/English writing naturally. Mobile data, older phones, intermittent connectivity, and varying levels of technical confidence are normal operating conditions.

## User personas

### The recipient

Creates an account and personal page, chooses a simple identity/avatar and bio, shares the link, receives letters, reads them privately, and may deliberately publish selected letters to the wall.

### The sender

Arrives through a shared link, wants to say something honestly, expects no signup, needs clear reassurance that their identity is not shown, writes a letter, selects its emotional tone, and receives unambiguous delivery confirmation.

### The visitor

Discovers public letters on the wall, searches for a known username, and may move into the sender journey. Public discovery is supportive, not the center of the product.

### The returning installed-app user

Launches Keu Ekjon from the home screen, expects app-like safe-area behavior, fast startup, clear offline feedback, and preserved privacy.

## Complete user journey

### Recipient journey

1. Discover Keu Ekjon and create an account with username, email, and password.
2. Reach the dashboard and personalize avatar and short public bio.
3. Copy the unique `/u/[username]` link.
4. Share the link privately or on social media.
5. Return to the dashboard to see incoming anonymous letters.
6. Open longer letters in the focused paper/notebook view.
7. Optionally publish a chosen letter to the public wall.
8. Return later through the installed PWA or browser.

### Sender journey

1. Open a recipient’s shared link.
2. Confirm the intended username and optional bio/avatar.
3. Choose an emotional category (“vibe”).
4. Write a private letter in a calm, paper-inspired editor.
5. Send without authentication or identity collection beyond unavoidable infrastructure logs.
6. See a clear success message and remain free to leave.

### Discovery journey

1. Open the public wall.
2. Read only recipient-approved public letters.
3. Search for a username.
4. Open that personal page and begin the sender journey.

### Recovery and offline journey

1. A registered user can request a password reset by email and choose a new password.
2. When navigation fails offline, the PWA shows a privacy-aware offline screen.
3. Private letters and API data are not cached by the service worker.

## Current feature list

- Supabase email/password signup and login.
- Password reset flow.
- Public user profile with username, avatar, and bio.
- Shareable personal anonymous-letter URL.
- Anonymous letter submission from a profile.
- Recipient/email composer with local draft persistence.
- Emotional “vibe” selection.
- Private recipient inbox with unread count.
- Full-letter paper/notebook modal.
- Recipient-controlled publication to a public wall.
- Public username search.
- Public reactions.
- Installable PWA manifest, generated icons, install guidance, safe areas, and privacy-aware offline fallback.
- Natural route transitions, premium feedback toasts, connectivity feedback, and supported-device haptics.
- In-app notification center and opt-in Web Push architecture; production activation requires its migration and secret configuration.

## Future roadmap

### Foundation

- Versioned Supabase migrations, RLS, generated database types, rate limits, moderation primitives, automated tests, and monitoring.
- Unified server-side message command used by every sending surface.
- Atomic reactions and message counters.

### Emotional formats

- Anonymous Confession.
- Anonymous Compliments.
- Anonymous Questions.
- Anonymous Feedback.
- Anonymous Secret Notes.
- Anonymous Appreciation.
- Anonymous Memory Sharing.
- Anonymous Crush Messages.

Each format should configure prompts, allowed response behavior, visual stationery, moderation rules, and discovery settings while reusing the same identity, delivery, inbox, privacy, and abuse-prevention foundation.

### Recipient expression

- Curated stationery themes.
- Optional recipient replies that preserve sender anonymity.
- Private collections or memory boxes.
- Controlled export/download of personal letters.

### Re-engagement

- Opt-in notifications for new letters after subscription storage and privacy rules exist.
- Thoughtful reminders, never engagement spam.

## Screen-by-screen explanation

### Public wall (`/`, `/wall`)

A quiet public gallery of letters recipients intentionally shared. It provides username search and a path into personal pages. It must not visually become a high-density social feed.

### Personal page (`/u/[username]`)

The core sender screen. Recipient identity appears first; stationery-like writing and emotional category controls follow. Sender anonymity must be explained close to the send action.

### Compose (`/compose`)

An alternate sender flow when the recipient is known by username/email. Drafts remain local to the device. Successful delivery presents a private token link under current behavior.

### Dashboard (`/dashboard`)

The recipient’s private home: profile customization, share-link action, unread count, letter cards, focused reading, and explicit publication controls.

### Private message (`/message/[token]`)

A focused letter-reading page accessible to anyone holding its bearer token. No sender identity is displayed.

### Authentication screens

Small, focused forms for login, signup, password reset request, and password update. They should never distract from the product’s emotional identity.

### Offline screen (`/offline`)

Explains loss of connection and explicitly states that private letters were not stored for offline reading.

## Business rules

- Sending from a personal page never requires an account.
- Sender identity is never displayed to the recipient in the current product.
- A letter is private by default.
- Only the recipient may intentionally publish their received letter.
- Public search returns usernames, not email addresses or private profile data.
- Usernames must be unique and stable enough for sharing; normalization and reserved-name rules belong in the database/domain layer.
- A message must have a valid recipient, category, and 10–2000 characters.
- Profile bios are limited to 160 characters in the current UI.
- A token message is a bearer-secret: possession currently grants reading access.
- Reactions require authentication in the current wall UI and should be unique per user/message.
- Deletion, reporting, blocking, retention, and legal/compliance policies are not yet implemented and are required before broad production growth.

## Anonymous messaging workflow

1. The sender opens a personal page or enters a recipient.
2. The system resolves only the recipient identity required for delivery.
3. The sender chooses a format/category and writes the letter.
4. Client validation helps immediately; server/database validation remains authoritative.
5. The message is inserted as private and linked to the recipient.
6. The recipient reads it through an authenticated inbox protected by RLS.
7. The recipient may publish it, changing public visibility without revealing a sender.

Anonymity means the product does not intentionally reveal or attach a sender identity to the recipient-facing letter. It does not promise network-level invisibility; hosting/database logs and abuse controls may process technical metadata under a future privacy policy.

## Database entities

Current inferred entities:

- `users`: auth user ID, unique username, email/private lookup field, public bio, avatar, and optional public UID.
- `messages`: ID, receiver ID/username, optional recipient input, message body, category/vibe, token, public/read flags, reaction count, and timestamps.
- `message_reactions`: message/user pairs for authenticated wall reactions.
- `reactions`: legacy token/emoji reactions; should be migrated or removed.

Planned entities:

- `message_types`: extensible format definitions and prompt/configuration metadata.
- `reports`, `blocks`, and moderation decisions.
- `push_subscriptions` for opt-in PWA notifications.
- `profile_links` or aliases if username changes become supported.
- `message_events` for privacy-safe delivery/read lifecycle auditing where legally appropriate.

All schema, constraints, indexes, triggers, and RLS policies must eventually be versioned in this repository.

## Product architecture

The system uses Next.js App Router for pages, server-rendered token letters, metadata routes, and JSON route handlers. React client components handle interactive forms and Supabase Auth state. Supabase provides authentication and Postgres. Tailwind supplies layout/design tokens, Framer Motion supplies restrained ambient motion, and a small service worker supplies install/offline behavior.

Future formats should be data/configuration-driven. A message should acquire a `type` and optional structured payload while retaining shared delivery, privacy, moderation, inbox, and publication behavior. Avoid separate databases or duplicated screen trees per format.

## UX philosophy

- Writing is the primary action; remove everything that competes with it.
- Reassure users with plain, honest privacy language.
- Prefer progressive disclosure over dense controls.
- Treat sending as a meaningful moment with calm feedback.
- Avoid streaks, noisy counts, infinite engagement loops, and chat metaphors.
- Use animation as atmosphere or feedback, never as delay.
- Keep public discovery secondary to personal sharing.

## UI design language

- Mood: nighttime calm, warm paper, quiet emotional intimacy.
- Surfaces: restrained glass around navigation/forms; warm paper for focused letters.
- Color: midnight slate foundation, limited purple/pink accents, cream stationery, high-contrast text.
- Shape: soft but consistent radii; avoid excessive pill controls.
- Typography: readable system/Bengali-first fonts, generous letter-reading line height, restrained headings.
- Texture: subtle notebook rules, paper warmth, distant stars/aurora; never visual noise.
- Motion: slow ambient movement, small press/transition feedback, full reduced-motion support.
- Icons: simple, recognizable, consistently sized, and always labeled when meaning is unclear.

### Redesigned area descriptions

- App shell: compact envelope wordmark above content, with a floating three-destination mobile bar that respects the bottom safe area.
- Wall: editorial introduction, quiet username search, and letter excerpts arranged as low-density keepsakes rather than social posts.
- Composer: the paper itself dominates the screen; category selection and recipient details support it without competing for attention.
- Personal page: recipient identity and anonymity reassurance lead directly into the same stationery experience.
- Inbox: personal profile tools become a calm side panel on large screens and a single stacked card on mobile; letters remain the visual focus.
- Full-letter view: a dim, focused backdrop surrounds cream ruled paper with warm ink and a handwritten-letter rhythm.
- Authentication: one small centered card uses human Bengali copy and avoids generic enterprise/dashboard language.
- Empty/loading/error/offline states: each explains what is happening in gentle language and uses the same restrained surfaces and letter imagery.

## Mobile-first principles

- Design and review at 360px, 390px, 412px, and 430px before desktop.
- Never introduce horizontal scrolling.
- Keep essential controls at least 44×44 CSS pixels.
- Respect top/bottom safe-area insets and standalone display mode.
- Keep input text at a readable size to avoid unwanted mobile zoom.
- Ensure dialogs fit the dynamic viewport and remain keyboard-scrollable.
- Place primary actions within comfortable thumb reach without covering content.
- Test Bengali wrapping, long usernames, browser keyboards, autofill, and orientation changes.
- Desktop layouts may add columns but should not change the underlying journey.

## Accessibility goals

- Target WCAG 2.2 AA for contrast, keyboard access, labels, focus, semantics, and target size.
- Keep the document language Bengali and mark language changes when needed.
- Support screen readers with meaningful names and live feedback.
- Never encode message category or state by color alone.
- Honor reduced-motion preferences.
- Preserve zoom and responsive reflow.
- Test with keyboard, VoiceOver/TalkBack, and automated axe checks.

## Performance goals

- Fast interactive writing on budget Android phones and moderate mobile networks.
- Avoid render-blocking third-party resources.
- Keep ambient animation DOM/GPU cost low.
- Paginate message collections before they become large.
- Keep PWA caches small and exclude personal/API data.
- Product targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile once real-user monitoring exists.

## PWA principles

- Maintain a valid manifest, 512px maskable-safe icon, Apple touch icon, standalone metadata, and theme/background colors.
- Register the service worker as progressive enhancement and serve it with secure no-cache headers.
- Cache only the offline page and static assets; never cache API responses, private token letters, or personal inbox data.
- Provide non-intrusive Chromium install UI and clear iOS Add to Home Screen guidance.
- Avoid offline message sending until an encrypted, consent-aware background synchronization design exists.
- Test installed behavior on Android Chromium and iOS Safari over HTTPS.

## Future feature ideas

- Recipient-selectable prompts such as “একটা স্মৃতি লিখুন” or “যা কখনও বলতে পারেননি”.
- Time-locked letters or a private year-end memory box.
- Beautiful letter export with explicit privacy controls.
- Recipient response without disclosing sender identity.
- Language-aware writing prompts and gentle draft assistance.
- Safety tools: blocked phrases, sender-side reconsideration prompts, reporting, and recipient controls.
- Optional ephemeral letters with transparent retention rules.

## Technical assumptions

- Supabase remains the initial auth/database platform.
- Vercel remains the likely deployment target and HTTPS is mandatory.
- Anonymous access is controlled primarily through Postgres RLS, which must be versioned and tested.
- The public Supabase anonymous key is safe to expose only when RLS is correct.
- Token links are unguessable bearer secrets, not authenticated authorization.
- Bengali content is Unicode and does not require transliteration.
- Current client-local drafts are device/browser scoped and should not contain secrets beyond what the user voluntarily types.
- New product formats will extend a shared message domain rather than fork the application.

## Documentation maintenance rule

Any change to user journeys, business rules, screens, data entities, privacy behavior, visual language, mobile behavior, accessibility targets, performance targets, or roadmap must update this document in the same logical commit.
