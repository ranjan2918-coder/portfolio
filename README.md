# Ranjan S. — Editorial Engineering Portfolio

Personal developer portfolio for **Ranjan S.**, an AI & Machine Learning Engineering student, Full-Stack Developer, and Edge IoT enthusiast at Sri Eshwar College of Engineering, Coimbatore.

Designed in a **Modern Editorial Engineering** aesthetic (`#101114` deep charcoal canvas, `#16171C` elevated surfaces, `#F1EFE9` warm off-white typography, `#92939A` muted grey metadata, and `#C86A4A` terracotta accents), pairing a borderless studio portrait cutout with an interactive **Flowing Volumetric Aurora & Studio Light** backdrop.

---

## Tech Stack

- **Framework:** [Next.js 16.4.6](https://nextjs.org/) (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI & Language:** React `19.3.0`, TypeScript `5`
- **Styling:** Tailwind CSS `4` (`@tailwindcss/turbopack`)
- **Motion & Icons:** Framer Motion `14.1.0`, Lucide React `1.55.0`
- **Typography:** `Playfair Display` (headings), `Inter` (body), `JetBrains Mono` (technical metadata & code) via `next/font/google`

---

## Sections & Features

- **Navigation (`Navbar.tsx`):** Fixed editorial bar (`Ranjan S.` wordmark, `Home`, `Skills`, `Projects`, `Credentials`, `Contact`, `Let's Talk`) with scroll-linked progress bar, active section indicator (`IntersectionObserver` + `layoutId`), and accessible mobile drawer.
- **Hero (`Hero.tsx`):** Asymmetric two-column layout featuring the two-line masked headline (`Building Ideas Into Intelligent Systems.`), roles, education summary, primary CTAs (`View Projects`, `Download Resume`), direct `GitHub` / `LinkedIn` links, and a background-removed cutout portrait (`public/ranjan-cutout.png`) with cursor/scroll depth parallax and dual-tone studio lighting.
- **Interactive Aurora Canvas (`AmbientBackground.tsx` & `CursorGlow.tsx`):** Dual-canvas GPU-blurred terracotta/slate aurora ribbons and cursor-reactive silk caustic highlights, with tab-visibility pausing and `prefers-reduced-motion` support.
- **Technical Skills (`Skills.tsx`):** Core capability overview cards (`AI & Machine Learning`, `Edge AI & IoT Systems`, `Full-Stack Engineering`) and a categorized engineering stack matrix (`A–F`).
- **Featured Projects & Case Studies (`Ventures.tsx`):** Interactive project showcase with full **Case Study modals** covering architecture, technical scope, workflows, challenges, and source repositories for **C-TRACK**, **Scheme Sathi**, and **VoiceForJustice-AI**.
- **Credentials (`CredentialsSection.tsx`):** Interactive **Competitions** showcase, **Certifications** master-detail inspector, **Education** timeline, and **Coding Profiles** (`LeetCode`, `CodeChef`, `HackerRank`, `GitHub`).
- **Contact & Footer (`ContactFooter.tsx`):** Copy-to-clipboard email (`ranjansadha2918@gmail.com`), location & availability status, client-validated contact form powered by FormSubmit, and back-to-top navigation.
- **Responsive & Accessible:** Adapted across phone, tablet, laptop, and desktop viewports with keyboard navigation (`Escape` modal/drawer dismissal), `focus-visible` outlines, `scroll-margin-top` anchor offsets, and `prefers-reduced-motion` fallbacks.

---

## Project Structure

```text
├── public/
│   ├── ranjan-cutout.png        # Borderless transparent hero portrait cutout
│   ├── ranjan-portrait.jpg      # Original portrait photograph
│   ├── Ranjan_S_Resume.pdf      # Downloadable PDF resume (converted from DOCX)
│   ├── Ranjan_S_Resume.docx     # Source DOCX resume
│   └── resume.pdf               # Resume PDF copy
├── src/
│   ├── app/
│   │   ├── globals.css          # Editorial color tokens, @layer base styles, utilities
│   │   ├── layout.tsx           # Root metadata, viewport, fonts, skip-to-content link
│   │   └── page.tsx             # Main single-page composition
│   ├── components/
│   │   ├── AmbientBackground.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── CredentialsSection.tsx
│   │   ├── CursorGlow.tsx
│   │   ├── Hero.tsx
│   │   ├── Magnetic.tsx
│   │   ├── Navbar.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── Skills.tsx
│   │   ├── SpotlightCard.tsx
│   │   └── Ventures.tsx
│   ├── data/
│   │   └── portfolio.ts         # Structured portfolio content, links, and case studies
│   └── lib/
│       └── motion.ts            # Reusable Framer Motion variants and spring presets
├── next.config.ts
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

---

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server (port `5000` recommended, or default `3000`):

```bash
npm run dev -- --port 5000
```

Build and start the optimized production server:

```bash
npm run build
npm run start -- --port 5000
```

Run typechecking and linting:

```bash
npx tsc --noEmit && npm run lint
```

Open [http://localhost:5000](http://localhost:5000) in your browser to view the portfolio.

---

## Links

- **GitHub:** [github.com/ranjan2918-coder](https://github.com/ranjan2918-coder)
- **LinkedIn:** [linkedin.com/in/ranjan-s-639a72394](https://www.linkedin.com/in/ranjan-s-639a72394)
- **Email:** [ranjansadha2918@gmail.com](mailto:ranjansadha2918@gmail.com)
