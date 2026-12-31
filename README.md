# CAMPFIRE — Official Landing Page

The introductory ("Who We Are") landing page for **CAMPFIRE** — an offline-first outdoor companion for Egypt & MENA, launching in South Sinai. It brings together zero-signal wilderness safety, verified local guides, and an escrow-protected outdoor gear marketplace.

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Icons:** [lucide-react](https://lucide.dev/)
- **Forms:** [Web3Forms](https://web3forms.com/)

## Local Setup

```bash
npm install
npm run dev
```

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

To run linting checks:

```bash
npm run lint
```

## Configuration

All brand links, contact details, and the Web3Forms public access key live in [`src/config/site.ts`](src/config/site.ts). All landing page copy lives in [`src/data/content.ts`](src/data/content.ts).

## Deployment (Vercel)

This project is ready for zero-config deployment on Vercel:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Production URL:** `https://campfire-eg.vercel.app`
- **Social Preview Image:** Included at `public/og-image.png` (`1200×630`) and wired into `index.html`.
