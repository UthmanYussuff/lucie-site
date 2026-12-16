# Lucie landing page

Next.js (App Router) + TypeScript rebuild of getlucie.ai.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

- `app/layout.tsx` – fonts (Merriweather via `next/font`, SF Pro Display from the system with Inter as the web fallback) and the smooth-scroll setup.
- `app/globals.css` – all styles. Brand colours and easing are CSS variables at the top.
- `components/SmoothScroll.tsx` – Lenis inertial scrolling (the Calendly-style glide). Turned off for people who ask their OS for reduced motion.
- `components/Hero.tsx` – headline word reveal, sky that tucks into a card on scroll, rotating "Tell Lucie…" placeholder.
- `components/Features.tsx` – the pinned "What Lucie does for you" section. Edit the `FEATURES` array to change copy or reorder items.
- `components/Life.tsx` – "Your life remains yours": pinned section; page scroll slides the card row sideways. Each card has a looping mini animation.
- `components/Screens.tsx` – "One Lucie, every screen": the 49 s Lucie film (`public/film/`: mp4, poster, captions) with a play pill, and side bars that swell under the cursor.
- `components/Faq.tsx` – FAQ accordion, all closed by default, one open at a time.
- `components/Voices.tsx` – "From our users" testimonials. The quote is a placeholder from the mockup; replace with real quotes.
- `components/Trust.tsx` – security badges (`public/badges/`, cut from the design mockup; swap in official artwork).
- `components/SiteFooter.tsx` – dark footer with QR code (`public/qr.png`, currently points to getlucie.ai).
- `components/scenes/*` – one file per right-hand animation. Each has a `STEPS` array: how long (ms) each step holds before the next one starts. `kit.tsx` has the shared pieces (`At`, `Typewriter`, `CountUp`, `PressButton`, `Tick`).

## Still to wire up

- The App Store / Mac download links (`#get` placeholders in `Hero.tsx` and `Closing.tsx`).
- The ask box submit in `Hero.tsx`.
- Footer links in `SiteFooter.tsx`, and the QR code target.
- Names, amounts and companies in the scenes are sample content.
