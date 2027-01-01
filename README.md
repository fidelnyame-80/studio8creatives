# Studio8 Creatives

Multi-page portfolio and studio website for **Studio8 Creatives** (Accra, Ghana), built with Next.js 16 (App Router), React 19, and Tailwind CSS v4.

## Routes
- `/` — Studio overview, 4 core services, filterable selected work, process ledger, studio facts, and WhatsApp/Calendly inquiry CTA.
- `/work` — Filterable project archive with Grid and Index views.
- `/work/[slug]` — Individual case-study pages with deliverables and adjacent navigation.
- `/services` — Detailed scope and deliverables for Website Designing, Graphic Designing, UI/UX Designs, and Branding.
- `/about` — Studio profile, stats, working principles, and delivery process.
- `/contact` — Direct WhatsApp quick-start links and Calendly booking slot.

## Pending Configuration
- **Logo:** Drop the Studio8 Creatives logo into `public/images/` and set `images.logo` in `constants/images.js`.
- **Calendly:** Set `site.calendlyUrl` in `constants/site.js` to activate the direct Calendly link.
- **Case studies:** Replace sample client names, figures, and copy in `constants/projects.js` with final project details.

## Development

```bash
bun install
bun run dev
bun run lint
bun run build
```
