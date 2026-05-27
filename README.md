# Erasmus+ High School Experience

An interactive web portal for the Erasmus+ programme aimed at secondary-school students, designed with a high-impact "WOW" feel to engage Generation Z visitors.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-build-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow)

## Overview

A single-page React application that presents the Erasmus+ programme to high-school students, their teachers and their families. It combines a 3D globe of European destinations, a grant calculator, a multi-step application form and a gamified "digital passport" of achievements. Designed mobile-first with a Bento UI layout, light/dark mode and accessible navigation.

## Tech Stack

**Frontend**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS 3.4 (utility-first styling)
- Three.js + React Three Fiber (interactive 3D globe)
- Framer Motion + GSAP (animations)
- Zustand (state management)
- React Router v6 (SPA navigation)
- React Hook Form + Zod (form validation)
- Lucide React (icons)

## Features

- **Bento UI** layout with interactive cards and dark/light mode
- **3D interactive globe** of European destinations (Three.js)
- **Grant calculator** that updates in real time based on country and duration
- **Digital passport** with badges and XP — gamified onboarding
- **ErasmusAI chat widget** to answer student questions
- Dedicated sections for students, teachers and families
- Multi-step application form with validation
- PWA-ready with offline support
- WCAG 2.1 AA accessibility (skip links, focus rings, alt text)
- Internationalisation scaffolding for ES / EN / FR

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
git clone https://github.com/SantiCode17/erasmuspage.git
cd erasmuspage
npm install
```

### Usage

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server on `localhost:5173` |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/
│   ├── bento/          # Bento UI cards
│   ├── chat/           # ErasmusAI chat widget
│   ├── hero/           # Hero section + 3D globe
│   ├── layout/         # Header, Footer, Layout
│   ├── sections/       # Reusable page sections
│   └── ui/             # Base UI primitives
├── pages/              # Application pages
├── store/              # Zustand stores
├── styles/             # Global CSS and design tokens
└── types/              # TypeScript types
```

### Design tokens

| Token | Hex |
| --- | --- |
| EU Blue | `#003399` |
| EU Gold | `#FFCC00` |
| Neon Pink | `#FF006E` |
| Neon Green | `#39FF14` |
| Neon Cyan | `#00D9FF` |

Typography: Space Grotesk (headings) · Inter (body).

## Acknowledgements

- [European Commission — Erasmus+](https://erasmus-plus.ec.europa.eu/)
- [SEPIE](https://www.sepie.es/) — Spanish Service for the Internationalisation of Education
- All the students who shared their experience reports

## License

Released under the [MIT License](LICENSE).

## Author

**Santiago Sánchez March** — [GitHub](https://github.com/SantiCode17) · [LinkedIn](https://www.linkedin.com/in/santiago-s%C3%A1nchez-march/)

---

<p align="center">
  <strong>Co-funded by the European Union</strong><br>
  <em>Views and opinions expressed are those of the author only and do not necessarily reflect those of the European Union.</em>
</p>
