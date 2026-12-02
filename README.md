# TurboTune Auto Service and Spare Parts LLC

A production-ready, static frontend business website for **TurboTune Auto Service and Spare Parts LLC**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Typography:** `Space Grotesk` (headings) & `Manrope` (body) via `next/font/google`
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Run TypeScript, lint, and production build checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Centralized Content Configuration

All business content, temporary categories, contact details, and supported brands live in `src/data/`:

- **`src/data/company.ts`**:
  - `companyInfo`: Brand name, legal name, production `siteUrl`, `contact` (`phone`, `whatsapp`, `email`, `address`, `workingHours`, `googleMapsUrl`), and `socialLinks`.
  - `heroContent`: Hero eyebrow, headline, description, CTAs, and desktop/mobile image paths.
  - `aboutContent`: About section copy and workshop image path.
  - `whyChooseUsItems`: Four core service pillars.
  - `contactSectionContent`: Contact banner copy and background image.
- **`src/data/navigation.ts`**: Header/mobile navigation links.
- **`src/data/services.ts`**: Service category cards (`serviceCategories`).
- **`src/data/spareParts.ts`**: Spare parts category cards (`sparePartCategories`).
- **`src/data/brands.ts`**: Client-confirmed supported vehicle brands (`supportedBrands`).

> **Note:** Contact links (`Call Us`, `WhatsApp Us`, email, Google Maps) activate automatically as soon as valid values are populated in `src/data/company.ts`.

## Replacing Visual Assets

All images and brand logos are stored locally under `public/`:

- `public/logos/turbotune-wordmark.png` — Horizontal navbar wordmark
- `public/logos/turbotune-emblem.png` — Full TurboTune emblem (also copied to `src/app/icon.png` for the favicon)
- `public/images/hero/hero-desktop.jpg` — Desktop hero photograph (16:9)
- `public/images/hero/hero-mobile.jpg` — Mobile hero photograph (9:16)
- `public/images/about/workshop.jpg` — About section workshop photograph (4:3)
- `public/images/services/*.jpg` — Service category cards (3:4)
- `public/images/spare-parts/*.jpg` — Spare parts category cards (4:3 on `#F3F3F3` background)
- `public/images/contact/contact-banner.jpg` — Contact section dark studio photograph (16:9)
- `public/images/brands/` — Directory for client-confirmed vehicle make logos

## Deployment (Vercel)

This project is strictly frontend-only and ready for static/Vercel deployment:

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Leave the default Next.js build command (`npm run build`) and output settings.
4. Set `companyInfo.siteUrl` in `src/data/company.ts` to your verified production domain so canonical URLs, `sitemap.xml`, and `robots.txt` reference your live domain.
