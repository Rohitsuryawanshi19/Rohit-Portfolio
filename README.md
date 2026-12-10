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
│   ├── resume.pdf             # Downloadable resume
│   ├── robots.txt             # Search crawler rules & sitemap pointer
│   ├── rohit-photo.jpg        # Profile photo
│   └── sitemap.xml            # Site URL index
├── scripts/
│   └── generate-og.mjs        # Generates public/og-image.png and public/apple-touch-icon.png
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── ArchitectureDiagram.tsx
│   │   │   ├── BrandLogo.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   └── SectionHeading.tsx
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Leadership.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── Navbar.tsx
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
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   └── pages/
│       ├── Home.tsx
│       ├── NotFound.tsx
│       └── ProjectDetail.tsx
├── App.tsx
├── index.html
├── index.tsx
├── styles.css
├── vercel.json                # SPA rewrite and static asset cache headers
└── vite.config.ts
```

## Content Kahan Edit Karna Hai (Where to Edit Content)

- **Site URL & SEO Metadata:** Update `SITE_URL` and `SITE_META` in `src/config/site.ts` (and keep `public/robots.txt` & `public/sitemap.xml` in sync if you switch to a custom domain).
- **Portfolio Content (`src/data/`):** Edit `profile.ts`, `skills.ts`, `experience.ts`, `education.ts`, `leadership.ts`, `certifications.ts`, and `projects.ts` inside `src/data/`.
- **Project Screenshots (`public/projects/`):** Replace or update any `<slug>.webp` (recommended `1280x720` WebP) in `public/projects/` (for example, when adding a new TraffIQ capture) and list gallery items in `src/data/projects.ts`.
- **Contact Form (`VITE_FORM_ENDPOINT`):** Copy `.env.example` to `.env.local` for local testing and add `VITE_FORM_ENDPOINT` (Formspree endpoint URL or Web3Forms access key) in Vercel Project Settings -> Environment Variables.
- **OG Card & Icons:** Edit `public/favicon.svg` or `scripts/generate-og.mjs`, then run `npm run generate:og`.

## License

[MIT](./LICENSE) © Rohit Suryawanshi
