# SAI CHARAN — THE SERIES

A cinematic, streaming-inspired freelancing & technical portfolio for **Sai Charan Boddeti**: Full-Stack Developer, AI Applications Engineer & Video Editor.
Every section is an episode, every project is an Original, and the whole site plays like a series.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed as-is to Vercel, Netlify, GitHub Pages or any static host.

## Updating the content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).** Every component reads from it as the single source of truth.

| To change… | Edit |
| --- | --- |
| Name, intro, email, LinkedIn, GitHub, Fiverr, Upwork | `profile` |
| Development projects | `projects` (appears in Originals, Project Modal, and Resume Sheet) |
| Video Editing projects | `videoProjects` (appears in Video Editing Portfolio and Video Modal) |
| Services breakdown | `services` |
| Achievements & LeetCode milestone | `achievements` |
| Certifications | `certifications` |
| Skills and categories | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Video Editing Portfolio carousel | `videoProjects` |
| ▶ Play Intro highlight reel | `introSlides` |
| Viewer profiles (Client / Recruiter / Developer / Creator) | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |

**Photo:** run `npm run images` to regenerate the WebP portraits and social share image in `public/assets/`.

## What's inside

```
src/
  data/portfolio.ts        ← single source of truth for all personal content
  App.tsx                  ← stages: opening → profile select → home; overlays
  components/
    OpeningSequence        ← black → studio card → SAI CHARAN → THE SERIES → portrait → ▶ PLAY
    ProfileSelector        ← "Who's watching?" (Client / Recruiter / Developer / Creator)
    Navbar                 ← hide-on-scroll nav, profile switcher, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    PlayIntro              ← ▶ Play Intro: zoom into portrait → highlight reel (pause, ← →, tap zones)
    ContinueWatching       ← cards with real "watched" progress bars
    About                  ← The Pilot: Software Development & Video Editing services
    Seasons / EpisodeCard  ← My Journey as seasons and episodes
    Originals / ProjectCard← pinned horizontal sequence on desktop, swipe rail on touch
    ProjectModal           ← full-screen project overlay with a shared-element transition
    VideoPortfolio         ← Dedicated Video Editing Portfolio carousel (Short-form & Long-form)
    VideoModal             ← Video preview modal for video editing samples
    Skills                 ← skill genres; each card shows where the skill appears
    Achievements           ← LeetCode 630+ milestone + certification rail (GUVI, AICTE & Edunet)
    ResumeViewer/ResumeModal ← designed resume sheet, PDF viewer, download
    FinalCTA               ← TO BE CONTINUED… + client/employer inquiry links
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll + scroll lock, media queries, watch progress
scripts/build-images.mjs   ← portrait/share-image pipeline (sharp)
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.
