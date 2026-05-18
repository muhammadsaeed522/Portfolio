# Muhammad Saeed — Cinematic 3D Portfolio

A premium, recruiter-ready developer portfolio built as an immersive futuristic WebGL experience.

## Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **UI:** React, TypeScript, Tailwind CSS
- **3D:** Three.js, React Three Fiber, Drei, Postprocessing
- **Animation:** GSAP, Framer Motion, Lenis Smooth Scroll

## Features

- Cinematic loading screen with progress animation
- Fullscreen 3D hero with mouse parallax & bloom effects
- Glassmorphism UI with neon accents
- 3D orbiting skills visualization
- Cinematic project cards with 3D hover physics
- Animated experience timeline
- Futuristic contact form
- Mobile-optimized 3D fallbacks
- Lazy-loaded WebGL components

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push this repository to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Framework preset: **Next.js**
4. Deploy — no extra configuration required

## Project Structure

```
src/
├── app/              # Next.js app router
├── components/
│   ├── 3d/           # Three.js scenes
│   ├── animations/   # GSAP & motion utilities
│   ├── layout/       # Navbar, footer, loader
│   ├── sections/     # Page sections
│   └── ui/           # Reusable UI primitives
├── data/             # Content & configuration
├── hooks/            # Custom React hooks
├── lib/              # Constants & utilities
├── styles/           # Design tokens
└── utils/            # Helpers
```

## Performance

- Dynamic imports for all WebGL scenes
- Reduced particle counts on mobile
- Post-processing disabled on small screens
- Optimized DPR scaling per device

## Author

**Muhammad Saeed**  
Electrical Engineer · Full Stack Developer · IoT Engineer

- Email: saeedjahangir522@gmail.com
- Phone: +92 302 1875681
- Location: Lahore, Pakistan
