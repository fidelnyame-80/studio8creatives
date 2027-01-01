# studio8creatives

Flagship multi-page creative studio site for **studio8creatives** (Accra, Ghana), built with Next.js 16 (App Router), React 19, Tailwind CSS v4, **GSAP** (`ScrollTrigger` + `Flip`), and **Lenis** smooth scrolling.

## Palette & Typography
- Obsidian `#0A0A0A` / Warm Bone `#ECE7DC` / Signal Red `#E11D13`
- **Barlow Condensed** (`600, 700, 800`) + **Instrument Serif** (`400`, normal/italic) + **Satoshi** body + **Geist Mono** (indices/specs only)

## Motion Architecture (`lib/gsap.ts`)
- `SmoothScroll.jsx`: Lenis smooth scroll synced with `ScrollTrigger.update` and `gsap.ticker.lagSmoothing(0)`.
- `Preloader.jsx`: Session-aware obsidian + hairline wipe (`sessionStorage` key `s8_intro_seen`).
- `Navbar.jsx`: Hide on fast down-scroll, reveal on up-scroll, surface shift past 80px, magnetic WhatsApp hover, animated underline wipes.
- `Hero.jsx`: Masked staggered mount reveal + scroll-scrubbed parallax/depth scale + bottom progress cue fading past 120px.
- `TechLogoStrip.jsx`: Scrubbed manifesto word highlight + `scaleX` hairline draws + GSAP count-up stats.
- `Services.jsx`: Staggered entrance, expanding `scaleX` dividers, floating cursor-following editorial preview image on desktop.
- `Portfolio.jsx` & `WorkGallery.jsx`: `GSAP Flip` category filter reflow, scroll-linked image scale, slide-over case-study drawer.
- `Process.jsx`: Scrubbed horizontal progress track + sequential `scaleX` hairline connectors.
- `About.jsx`: Scroll-linked portrait parallax + staggered copy reveal.
- `ContactCTA.jsx`: Subtle scroll-scrubbed parallax/skew on the signal-red poster band.

## Asset & Config Swap Points
- **Logo & favicon:** Drop final logo in `public/images/`, set `images.logo` in `constants/images.js` and `icons.icon` in `app/layout.tsx`.
- **Calendly URL:** Set `site.calendlyUrl` in `constants/site.js`.
- **Case-study photography & copy:** Update `constants/projects.js` and `previewImage` fields in `constants/services.js`.
