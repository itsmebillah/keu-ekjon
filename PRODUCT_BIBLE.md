# Keu Ekjon Product Bible

**Version:** 1.0.0  
**Application:** Keu Ekjon (কেউ একজন)  
**Vision:** The premier Bengali Anonymous Letter Platform & Digital Letter Art Gallery

---

## 1. Product Mandate & Core Identity

Keu Ekjon is **not** a messaging app, social network, or quick Q&A site. It is a **digital sanctuary for the words that are hardest to say aloud**.

```text
[Generic Anonymous App]              [Keu Ekjon Letter Platform]
• Instant text bubbles               • Ruled parchment letters
• Neon colors & chaotic feeds        • Quiet midnight navy, plum & gold
• Public vanity like counters        • Selective recipient wall publishing
• Deanonymization threats            • Absolute privacy & bearer secrecy
• Noisy notifications                • Quiet, opt-in new-letter announcements
```

---

## 2. Non-Negotiable Product Principles

1. **Privacy Above All:** Sender identity is never captured or displayed. Private inbox letters remain strictly private unless the recipient explicitly chooses to publish them to the public wall.
2. **Tactile Letter Experience:** Every message is presented on ruled parchment stationery with blue lines and a red margin line, evoking physical paper.
3. **Calm Bengali Microcopy:** All application text uses respectful, poetic, and soothing Bengali copy (`"মানুষের না বলা কথারা"`, `"ধীরে লিখুন"`, `"আপনার কথাটি নিরাপদে আছে"`).
4. **No Vanity Metrics:** Public letters show silent appreciation stamps (`♡`) rather than competitive social media scoreboards.
5. **Mobile-First Native Excellence:** Safe-area awareness (`env(safe-area-inset-*)`), 44px minimum touch targets, zero horizontal scrolling across 360px–430px viewports, and supported-device haptics.

---

## 3. Journey Specifications

### Journey A: Public Wall Discovery & Address Lookup (`/wall`)
- Visitors view a curated **Letter Art Gallery** of published letters.
- Visitors can search for a recipient's personal letter desk (`@username`) via the address finder.

### Journey B: Writing & Sending a Letter (`/compose` & `/u/[username]`)
- Senders compose a letter on ruled cream paper.
- Senders select an atmospheric vibe stamp (e.g., `🌙 না বলা কথা`, `💗 মনের কথা`, `✨ রাতের ভাবনা`).
- On submission, the sender receives a unique private bearer link (`/message/[token]`) and clear privacy reassurance.

### Journey C: Personal Letter Desk & Inbox (`/dashboard`)
- Authenticated recipients manage their profile badge, bio, and shareable link.
- Recipients view received letters in their personal postbox.
- Recipients can unfold & read letters, mark them as read, or gift them to the public wall.

### Journey D: Private Bearer Letter Link (`/message/[token]`)
- Anyone with a valid letter token can open and read the rendered stationery letter.

---

## 4. Quality & Architectural Commitments

- Zero hacky patches or quick UI fixes.
- Unified CSS variable tokens in `globals.css`.
- 100% type safety, zero ESLint warnings, and zero Turbopack build errors.
- Every release fully documented in `CHANGELOG.md`, `ROADMAP.md`, and `DECISIONS.md`.
