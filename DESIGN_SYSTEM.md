# Keu Ekjon Design System Specification

**Version:** 1.0.0  
**Application:** Keu Ekjon (কেউ একজন)  
**Theme:** Warm Nighttime Stationery & Letter Art Gallery  
**Target Platform:** Mobile-First Responsive PWA (360px, 390px, 412px, 430px, Desktop)

---

## 1. Design Philosophy

Keu Ekjon is designed around **intimacy, calm, and tactile stationery**. Every surface, transition, and micro-interaction must evoke the feeling of standing at a quiet wooden writing desk under warm lantern light at midnight.

```mermaid
graph TD
    Sub[Subject: The Writer] --> Paper[Ruled Cream Paper Surface]
    Paper --> Ink[Deep Ink Typography]
    Ink --> Seal[Wax Seal / Stamp Accent]
    Seal --> Post[Postbox Lookup & Gallery Wall]
    Post --> Reader[Recipient Inbox & Unfolding Ritual]
```

- **Not Chat, But Letters:** No fast bubbles, no typing indicators, no online dots, no vanity counters.
- **Stationery Primitives:** Paper textures, blue margin lines, wax seals, post office stamps, brass accents.
- **Calm Bengali Voice:** Emotional, poetic, respectful microcopy (`"মানুষের না বলা কথারা"`, `"ধীরে লিখুন"`).

---

## 2. Color Language & Token System

```css
:root {
  /* Nighttime Environment Canvas */
  --color-night: #0a0a12;          /* Deepest Midnight Background */
  --color-night-soft: #12111c;     /* Surface Elevate / Subsurface */
  --color-night-card: #191726;     /* Card Container Surface */
  --color-night-glass: rgba(25, 23, 38, 0.78); /* Glassmorphism Overlay */

  /* Stationery & Paper System */
  --color-paper: #fffaf0;          /* Warm Parchment Cream */
  --color-paper-deep: #f4ead5;     /* Aged Paper Accent */
  --color-paper-line: rgba(97, 124, 151, 0.18); /* Ruled Line Tint */
  --color-paper-margin: rgba(187, 82, 82, 0.25);  /* Red Margin Line */

  /* Ink & Typography */
  --color-ink-primary: #2f271f;    /* Dark Sepia Writing Ink */
  --color-ink-muted: #74675a;      /* Muted Ink Notes */
  --color-text-bright: #f8f1e7;    /* Bright Header Text */
  --color-text-muted: #aba1ad;     /* Secondary Muted Copy */
  --color-text-dim: #736b77;       /* Microcopy / Captions */

  /* Emotional & Regal Accents */
  --color-plum-primary: #7c3f68;   /* Deep Midnight Plum */
  --color-plum-light: #b76f9b;     /* Soft Rose Plum */
  --color-gold-accent: #c69b59;    /* Vintage Brass & Stamp Gold */
  --color-gold-bright: #e5c99e;    /* Highlight Gold */
  --color-seal-red: #9e3636;       /* Wax Seal Red */
}
```

---

## 3. Typography Hierarchy & Font Rules

- **Serif Font (Letter Bodies & Headings):** `Georgia, "Noto Serif Bengali", serif`
- **Sans-Serif Font (UI Controls & Inputs):** `Inter, "Noto Sans Bengali", system-ui, sans-serif`

| Scale Token | Class Name | Size / Height | Usage |
| --- | --- | --- | --- |
| **Hero Display** | `.display-title` | `clamp(2rem, 8vw, 4rem)` / `1.12` | Main page title headers |
| **Section Title** | `.font-serif text-2xl` | `1.5rem` / `1.3` | Section headings, Card headers |
| **Letter Body** | `.paper-text` | `1.1rem` / `2.25rem` (40px line) | Letter content on paper surface |
| **Eyebrow** | `.eyebrow` | `0.72rem` / `1.0` / Uppercase | Category tags, sub-headings |
| **Control Text** | `.button-text` | `0.88rem` / `1.0` / Bold | Primary buttons, chips, tabs |

---

## 4. Custom Iconography System (SVG Vector Definitions)

Replaces raw Unicode placeholders (`✉`, `✎`, `♡`, `♢`) with crisp, bespoke vector iconography:

```text
IconSet:
├── icon-envelope.svg      # Navigation: Wall / Postbox
├── icon-quill.svg         # Navigation: Compose / Write
├── icon-desk.svg          # Navigation: Account / Personal Desk
├── icon-notification.svg  # Navigation: News / Notifications Drawer
├── icon-wax-seal.svg      # Decorative: Category / Vibe Stamp
├── icon-heart-stamp.svg   # Reaction: Silent Appreciation Stamp
├── icon-lock.svg          # Privacy: Anonymous Guarantee Badge
└── icon-search-postbox.svg# Search: Address Lookup
```

---

## 5. Spacing, Safe Areas & Viewport Boundaries

- **Root Page Wrapper:** `.app-page`
  - Top Padding: `calc(5rem + env(safe-area-inset-top))`
  - Bottom Padding: `calc(6rem + env(safe-area-inset-bottom))`
  - Side Gutters: `1rem` (mobile) to `1.5rem` (tablet/desktop)
- **Mobile Container Limits:**
  - Standard Container: `max-width: min(72rem, calc(100vw - 2rem))`
  - Narrow Reading Container: `max-width: min(42rem, calc(100vw - 2rem))`
  - Bottom Navigation Bar: `fixed bottom-[max(0.65rem, env(safe-area-inset-bottom))]`

---

## 6. Motion, Micro-Interactions & Haptics

- **Page Entry:** `.page-transition` (Subtle 300ms fade & 6px upward slide)
- **Button Press:** Touch scale (`scale(0.97)` on `:active`) with subtle haptic vibration (`navigator.vibrate(10)`)
- **Letter Unfolding:** 400ms smooth 3D unfold perspective effect when opening a letter modal
- **Reduced Motion:** Automatic disabling of non-essential transitions when `@media (prefers-reduced-motion: reduce)` matches.

---

## 7. Component Contracts

1. **`AppShell`**: Wraps every view with ambient stars, top header, bottom bar, and safe-area padding.
2. **`LetterPaper`**: The core ruled parchment container for writing and reading.
3. **`LetterModal`**: The intimate overlay for unfolding complete letters.
4. **`AuthCard`**: Unified surface for sign-up, login, and password reset flows.
5. **`GalleryLetterCard`**: Exhibition card for public wall letters with wax seal tag and heart stamp reaction.
