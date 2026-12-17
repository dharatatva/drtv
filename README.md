# Dharatatva — Mobile-First Ayurvedic Web App (Frozen Build v1)

Ancient handmade paper aesthetic (`#F4EDDF` parchment texture, deep herbal forest ink, antique brass accents) with zero heavy frameworks.

## Included Frozen Features
1. **Front Loader -> Orbit -> Merge & Blast -> Logo Glide**
   - `LOADING...` (left) + `000% -> 100%` counter (right)
   - 9 flagship products orbit around center logo -> merge -> radial blast
   - Logo smoothly FLIP-glides straight upward to Top-Center header slot
   - Plays once per session (`sessionStorage`), with **Skip** button & **Replay Intro** inside the top-left menu.
2. **Fixed Header + Top-Left Corner-Morph Menu**
   - Top-Left `4-dot` button morphs smoothly from the corner into a floating parchment panel (`14px` equal inset) with `Our Story`, `Track Order`, `FAQ`, `WhatsApp Support`, `Replay Intro`, and `EN / HI` toggle.
   - Top-Center brand logo & wordmark + Top-Right Bag icon with live count badge.
3. **Grid View (Default after blast)**
   - Bottom-to-top staggered entrance with **4 stacked 3D rotating category rings** (`Men`, `Women`, `Kids`, `Health` — **30 products total**).
   - Strict touch-axis locking (horizontal swipe rotates ring with inertia; vertical drag scrolls page cleanly) + `IntersectionObserver` battery guard.
   - Bottom dock shows **Left `Grid/List` toggle (Grid active)** + **Right 4-bar animated Sound Play/Pause** (center stays clean).
4. **List View (Full-screen Hero + Dwell/Buffer Video + Circular Slider)**
   - Bottom-to-top view transition.
   - Center highlighted circle triggers dwell (~0.95s) -> buffering spinner rim -> muted looping video (or built-in smooth animated botanical motion preview when `videoUrl` is blank).
   - Tap center circle = pause/stop & return main photo; tap hero screen = unified zoom-in Product Detail.
   - Bottom dock shows **Left `Grid/List` toggle (List active)** + **Center Category Pill** (upward popup for `All, Men, Women, Kids, Health`) + **Right 4-bar Sound toggle**.
5. **Product Detail View (Unified Zoom + Opposite-Side Title + Fade-to-Fill + Shrink/Expand Cart)**
   - Same GPU FLIP soft zoom-in transition from both Grid 3D cards & List hero.
   - 2-part product name slides in from opposite sides (left + right).
   - Scroll-linked fade-to-fill story paragraph, botanical chips, 2x2 specs, vertical gallery plates, Reviews, and FAQ accordions.
   - Quick pills (`Details`, `Reviews`, `FAQ`) above the floating cart card.
   - Floating cart card shrinks cleanly into a compact pill on scroll down and expands on scroll up.
   - Minimal Bag placeholder drawer ready for the upcoming Checkout phase.

## How to Replace Assets from Admin / Later
- **Logo, WhatsApp number, audio MP3, timings:** Edit `js/config.js` (`logoPath`, `ambientAudioUrl`, `whatsappNumber`).
- **Product cards, names, prices, videos, stories, FAQs:** Edit `js/data.js` (or replace `window.DT_PRODUCTS` with a Firestore fetch).
- **Real photos & short MP4 clips:** Drop `.webp` / `.mp4` files inside `assets/images/` or paste URLs into `image`, `gallery`, and `videoUrl` inside `js/data.js`.

## Quick Run & Deploy
- **Local test:** Unzip and double-click `index.html` (uses classic scripts, so it even works on `file://`).
- **Deploy on Vercel:** Push folder to GitHub -> Import repo in Vercel -> Deploy (zero build command needed).
- **Deploy on Firebase Hosting:** `firebase init hosting` (public dir = `.`) -> `firebase deploy`.
