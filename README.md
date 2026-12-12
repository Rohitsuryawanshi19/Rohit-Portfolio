# Rohit Suryawanshi — Portfolio

Personal portfolio of **Rohit Suryawanshi**, Full-Stack + AI/ML Engineer (B.Tech CSE, VIT, 2027).

**Live Site:** https://rohit-portfolio-sable.vercel.app/

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 7
- **Styling & UI:** Tailwind CSS 3, Radix UI Themes, Framer Motion, Lucide React
- **Routing & Notifications:** React Router v6, React Toastify
- **Forms & Validation:** React Hook Form, Zod
- **Asset Generation:** Sharp (`scripts/generate-og.mjs`)

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check, lint, and build for production
npx tsc --noEmit
npm run lint
npm run build

# Preview production build
npm run preview

# Regenerate OG image and Apple Touch Icon
npm run generate:og
```

## Project Structure

```text
.
├── public/
│   ├── projects/              # Project screenshots (<slug>.webp, 1280x720)
│   ├── apple-touch-icon.png   # Generated 180x180 touch icon
│   ├── favicon.svg            # Gradient 'R' monogram favicon
│   ├── og-image.png           # Generated 1200x630 Open Graph banner
│   ├── Rohit_Suryawanshi_Resume.pdf # Downloadable & embedded resume (/resume)
│   ├── robots.txt             # Search crawler rules & sitemap pointer
│   ├── rohit-photo-*.{avif,webp} # Optimized hero portrait variants
│   └── sitemap.xml            # Site URL index
├── scripts/
│   ├── generate-og.mjs        # Generates public/og-image.png and public/apple-touch-icon.png
│   └── optimize-images.mjs    # Generates responsive AVIF/WebP hero portraits
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── ArchitectureDiagram.tsx
│   │   │   ├── BrandLogo.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   └── VideoModal.tsx
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── CommandPalette.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Leadership.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── Navbar.tsx
│   │   ├── NowStrip.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── config/
│   │   └── site.ts            # Single source of truth for SITE_URL and metadata
│   ├── context/
│   │   ├── ThemeContext.tsx
│   │   └── useTheme.ts
│   ├── data/
│   │   ├── caseStudies.ts
│   │   ├── certifications.ts
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── leadership.ts
│   │   ├── now.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── lib/
│   │   ├── analytics.ts
│   │   └── tech.ts
│   └── pages/
│       ├── Home.tsx
│       ├── NotFound.tsx
│       ├── ProjectDetail.tsx
│       └── Resume.tsx
├── App.tsx
├── index.html
├── index.tsx
├── styles.css
├── vercel.json                # SPA rewrite, /resume.pdf redirect, and cache headers
└── vite.config.ts
```

## Content Kahan Edit Karna Hai (Where to Edit Content)

- **Site URL & SEO Metadata:** Update `SITE_URL` and `SITE_META` in `src/config/site.ts` (and keep `public/robots.txt` & `public/sitemap.xml` in sync if you switch to a custom domain).
- **Portfolio Content (`src/data/`):** Edit `profile.ts`, `now.ts`, `skills.ts`, `experience.ts`, `education.ts`, `leadership.ts`, `certifications.ts`, `projects.ts`, and `caseStudies.ts` inside `src/data/`.
- **Resume PDF (`public/Rohit_Suryawanshi_Resume.pdf`):** Replace this file to update both downloads and the `/resume` route viewer (`/resume.pdf` redirects to it via `vercel.json`).
- **Project Screenshots (`public/projects/`):** Replace or update any `<slug>.webp` (recommended `1280x720` WebP) in `public/projects/` (for example, when adding a new TraffIQ capture) and list gallery items in `src/data/projects.ts`.
- **Contact Form (`VITE_FORM_ENDPOINT`):** Copy `.env.example` to `.env.local` for local testing and add `VITE_FORM_ENDPOINT` (Formspree endpoint URL or Web3Forms access key) in Vercel Project Settings -> Environment Variables.
- **OG Card & Icons:** Edit `public/favicon.svg` or `scripts/generate-og.mjs`, then run `npm run generate:og`.

## License

[MIT](./LICENSE) © Rohit Suryawanshi
