<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=40&duration=3000&pause=1000&color=A855F7&center=true&vCenter=true&width=600&lines=Rohit+Suryavanshi;AI+Engineer+Portfolio" alt="Typing SVG" />
</p>

<p align="center">
  <a href="https://github.com/Rohitsuryawanshi19"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/rohit-suryawanshi-54147228a/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://x.com/Rohitttt_05"><img src="https://img.shields.io/badge/Twitter-000000?style=for-the-badge&logo=x&logoColor=white" alt="Twitter" /></a>
  <a href="mailto:rohitks1905@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-7.1-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-12.12-0055FF?style=flat-square&logo=framer&logoColor=white" />
</p>

---

## 🧠 About

A modern, high-performance personal portfolio website built for **Rohit Suryavanshi** — an AI Engineer and B.Tech Computer Science student at VIT Bhopal University. The portfolio showcases projects in Deep Learning, Computer Vision, and Generative AI with a premium glassmorphism design, fluid animations, and a fully responsive layout.

---

## ✨ Features

| Category | Highlights |
|---|---|
| 🎨 **Design** | Glassmorphism UI, dark/light theme toggle, custom cursor with spotlight effect, grain texture overlays |
| 🚀 **Animations** | Typewriter hero text, spring-physics cursor follower, scroll-triggered section reveals, floating profile photo with gradient glow ring |
| 📱 **Responsive** | Fully adaptive across desktop, tablet, and mobile with a collapsible hamburger menu |
| ⚡ **Performance** | Vite-powered HMR, optimized production builds with Rollup, lazy load animations |
| 📄 **Resume** | One-click PDF download for any device |
| 📬 **Contact Form** | Validated with `react-hook-form` + `zod` schema validation |
| 🔍 **SEO** | Open Graph / Twitter meta tags, JSON-LD structured data, semantic HTML |
| 🎭 **Loading Screen** | Cinematic boot sequence with progress bar and system diagnostics text |

---

## 🖥️ Sections

| # | Section | Description |
|---|---|---|
| 1 | **Hero** | Animated intro with typewriter titles, profile photo, resume download, and social links |
| 2 | **About** | Bio + 4 competency cards (Deep Learning, Problem Solving, AI, Computer Vision) |
| 3 | **Skills** | Categorized tech matrix — Languages, AI/ML, Web Dev, Tools |
| 4 | **Projects** | Showcased builds — Fake News Detector, VisionVogue, ISL-to-Speech Converter |
| 5 | **Experience** | Timeline of professional experience (AI Intern @ BharatSkillz) |
| 6 | **Education** | Interactive academic timeline (VIT Bhopal, HSC, SSC) |
| 7 | **Research** | Current focus areas and upcoming IEEE publications |
| 8 | **Certifications** | Professional certificates (Indiana Univ, TCS iQN, MathWorks, NPTEL) |
| 9 | **Contact** | Contact cards + message submission form |

---

## 🛠️ Tech Stack

### Core
| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | Component-based UI framework |
| [TypeScript 5.8](https://www.typescriptlang.org/) | Type-safe JavaScript |
| [Vite 7](https://vitejs.dev/) | Lightning-fast dev server & build tool |

### Styling & UI
| Technology | Purpose |
|---|---|
| [Tailwind CSS 3.4](https://tailwindcss.com/) | Utility-first CSS framework |
| [Radix UI](https://www.radix-ui.com/) | Accessible UI primitives |
| [Framer Motion 12](https://www.framer.com/motion/) | Production-ready animations |
| [Lucide React](https://lucide.dev/) | Beautiful open-source icons |

### Forms & Validation
| Technology | Purpose |
|---|---|
| [React Hook Form](https://react-hook-form.com/) | Performant form handling |
| [Zod](https://zod.dev/) | Schema-based validation |

### Utilities
| Technology | Purpose |
|---|---|
| [React Router 6](https://reactrouter.com/) | Client-side routing |
| [React Toastify](https://fkhadra.github.io/react-toastify/) | Toast notifications |
| [date-fns](https://date-fns.org/) | Date utility library |

---

## 📁 Project Structure

```
project_claude/
├── public/
│   ├── resume.pdf              # Downloadable resume
│   ├── rohit-photo.jpg         # Profile photo
│   └── robots.txt              # SEO robots file
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── GlassCard.tsx       # Reusable glassmorphism card
│   │   │   └── SectionHeading.tsx  # Reusable section header
│   │   ├── About.tsx           # About & competency cards
│   │   ├── Certifications.tsx  # Professional certificates
│   │   ├── Contact.tsx         # Contact form & info cards
│   │   ├── CustomCursor.tsx    # Spring-physics cursor + spotlight
│   │   ├── Education.tsx       # Academic timeline
│   │   ├── Experience.tsx      # Work experience timeline
│   │   ├── Footer.tsx          # Footer with social links
│   │   ├── Hero.tsx            # Hero banner with profile photo
│   │   ├── LoadingScreen.tsx   # Cinematic boot loader
│   │   ├── Navbar.tsx          # Responsive navigation bar
│   │   ├── Projects.tsx        # Project showcase cards
│   │   ├── Research.tsx        # Research interests
│   │   └── Skills.tsx          # Technical skills matrix
│   ├── context/
│   │   └── ThemeContext.tsx     # Dark/Light theme provider
│   └── pages/
│       ├── Home.tsx            # Main portfolio page
│       └── NotFound.tsx        # Custom 404 page
├── App.tsx                     # Root app with routing & theme
├── index.tsx                   # Entry point
├── index.html                  # HTML template with SEO meta
├── styles.css                  # Global styles & CSS variables
├── tailwind.config.cjs         # Tailwind configuration
├── vite.config.ts              # Vite build configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies & scripts
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/Rohitsuryawanshi19/Rohit-Portfolio.git

# Navigate to the project directory
cd Rohit-Portfolio

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## 🎨 Design Philosophy

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   🌑 Dark-First Glassmorphism                       │
│   ├── Frosted glass cards (backdrop-blur)            │
│   ├── Subtle white/10 borders                       │
│   └── Purple & blue ambient gradient blurs          │
│                                                     │
│   ✨ Micro-Animations                                │
│   ├── Spring-physics custom cursor                  │
│   ├── Scroll-triggered section reveals              │
│   ├── Typewriter effect on hero titles              │
│   └── Floating profile photo with glow ring         │
│                                                     │
│   🎯 Premium Typography                             │
│   ├── Inter — Primary sans-serif                    │
│   └── Space Mono — Code & accent text               │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 🌐 Deployment

This portfolio is optimized for deployment on any static hosting platform:

| Platform | Command |
|---|---|
| [Vercel](https://vercel.com/) | `vercel --prod` |
| [Netlify](https://www.netlify.com/) | `netlify deploy --prod` |
| [GitHub Pages](https://pages.github.com/) | Push `dist/` to `gh-pages` branch |

> **Tip:** Run `npm run build` first to generate the `dist/` folder.

---

## 📊 Performance

- ⚡ **Vite** — Sub-second HMR and optimized chunking
- 🎯 **Code Splitting** — Route-based lazy loading
- 🖼️ **Optimized Assets** — Compressed images and fonts
- 📱 **Mobile-First** — Responsive from 320px to 4K

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Built with ❤️ by <strong>Rohit Suryavanshi</strong> — Crafting intelligent systems, one line of code at a time.</sub>
</p>

<p align="center">
  <a href="#-about">
    <img src="https://img.shields.io/badge/⬆_Back_to_Top-A855F7?style=for-the-badge" alt="Back to Top" />
  </a>
</p>
