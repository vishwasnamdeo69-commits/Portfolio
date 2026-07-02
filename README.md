# Vishwas Namdeo — Portfolio

A cinematic, AI-engineer portfolio inspired by the design language of [tensor26.in](https://tensor26.in/).

## Stack

- **Next.js 15** · App Router · TypeScript
- **TailwindCSS** · design tokens
- **Framer Motion** · GSAP-like cinematic motion
- **Lenis** · buttery smooth scroll
- **Lucide** · icons

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Structure

```
app/                 # Next.js app router (layout, page, globals)
components/
  effects/           # GridBackground, CursorGlow, NoiseOverlay, SmoothScroll, PixelField
  ui/                # Navbar, MagneticButton, Reveal, WordsReveal, ProjectCard, Marquee, Eyebrow
sections/            # Hero, About, Projects, Skills, Achievements, Experience, Contact
lib/                 # data, utils
```

## Design language

- Color: soft monochrome backgrounds (`#f6f6f6` / `#efefef`), ink primary `#111`, electric accents `#4f7cff` & `#836fff`.
- Grid: 72px responsive squares, fade-masked, with floating pixel clusters and radial accents.
- Motion: `cubic-bezier(0.22, 1, 0.36, 1)`, 800–1200ms reveals, 60–140ms stagger.
- Interactions: magnetic buttons, cursor-tracked spotlight, tilt-on-cursor cards, animated borders, glassmorphism navbar.
