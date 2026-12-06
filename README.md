# Ekema Charles Sundi — Portfolio (`sundicode`)

Minimal Next.js + shadcn/ui portfolio featuring dark/light mode, spring-animated navigation, Cloudinary media uploads, and a dynamic backend admin panel.

## Getting Started

1. Copy `.env.example` to `.env.local` and configure your credentials:

```bash
cp .env.example .env.local
```

2. Set your environment variables in `.env.local`:
   - `ADMIN_PASSWORD`: Password for `/admin` (defaults to `sundicode-admin` locally if unset)
   - `AUTH_SECRET`: Random secret used to sign session cookies
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: Cloudinary credentials for image uploads (until configured, uploads fall back to `public/uploads/`)

3. Run the development server:

```bash
npm run dev
```

## Routes

- `/` — Public portfolio (seeded with CV data from `src/lib/seed-data.ts` into `data/portfolio.json`)
- `/admin` — Admin Studio for managing projects, Cloudinary images, experience, profile, skills, education, and languages
