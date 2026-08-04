# Keu Ekjon Progressive Web App (PWA) Diagnostics & Platform Guide

**Version:** 1.0.0  
**Application:** Keu Ekjon (কেউ একজন)  
**Manifest Endpoint:** `/manifest.webmanifest`  
**Service Worker:** `/sw.js`

---

## 1. Browser Installation Behavior Matrix

| Browser | OS Platform | Install Event (`beforeinstallprompt`) | User Action / Flow | Known Limitations |
| --- | --- | --- | --- | --- |
| **Google Chrome** | Android / Desktop | ✅ Supported | Displays native top banner & explicit "Install App" button | Full native standalone display |
| **Brave Browser** | Android / Desktop | ⚠️ Conditional | Displays "Add to Home Screen" shortcut prompt due to Brave shield PWA heuristics | Creates standalone web app shortcut |
| **Microsoft Edge** | Windows / Android | ✅ Supported | Displays "Install Keu Ekjon" app icon in address bar | Full standalone app window |
| **Samsung Internet** | Android | ✅ Supported | Displays downward arrow install icon in navigation bar | Native Android PWA wrapper |
| **Apple Safari** | iOS / iPadOS | ❌ Not Supported by Web standard | User must open Share menu (`⎋`) and select *"Add to Home Screen"* | Apple restricts automated install prompts; custom iOS banner displayed |

---

## 2. Technical PWA Architecture

1. **Manifest Configuration (`app/manifest.ts`):**
   - Scope: `/`
   - Start URL: `/`
   - Display Mode: `standalone`
   - Theme Color: `#020617` (Dark Midnight)
   - Maskable & Apple Touch Icons included.

2. **Service Worker Policy (`public/sw.js`):**
   - Caches static CSS, JS chunks, fonts, and the `/offline` fallback screen.
   - Strictly excludes `/api/*`, `/dashboard`, and `/message/*` from runtime storage to fulfill privacy promises.
