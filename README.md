# International & Multi-Field Expo Ghazipur 2026

Production-ready Next.js website for the International & Multi-Field Expo Ghazipur 2026.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** + **shadcn/ui**
- **React Hook Form** + **Zod**
- **Framer Motion** (fade animations only)
- **Clerk** (admin authentication)
- **Neon PostgreSQL** + **Prisma ORM**
- **Resend** (contact / exhibitor emails)

## Features

- Public pages: Home, About, Industries, Stall Pricing, Become Exhibitor, Gallery, FAQ, Contact
- Sticky navbar + mobile drawer
- Exhibitor registration & contact forms with validation, toasts, loading states
- Admin dashboard (Clerk-protected) for exhibitors, messages, gallery, FAQ
- SEO: Metadata API, sitemap, robots.txt
- Accessibility: semantic HTML, skip link, ARIA labels, keyboard-friendly controls

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `ADMIN_EMAIL` | Only this email can access `/admin` (comma-separated for more) |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_FROM_EMAIL` | Verified sender (Resend) |
| `CONTACT_TO_EMAIL` | Inbox for form notifications (must be your Resend account email in test mode) |
| `NEXT_PUBLIC_APP_URL` | Site URL (e.g. `https://your-domain.com`) |

### 3. Database setup

```bash
# Create tables
npx prisma migrate dev --name init

# Optional: seed default FAQ + gallery
npm run db:seed
```

If you prefer without migration history:

```bash
npx prisma db push
npm run db:seed
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin: [http://localhost:3000/admin](http://localhost:3000/admin) (sign in via Clerk).

## Clerk (admin only)

1. Create a Clerk application.
2. Enable Email / password.
3. **Disable public sign-up** (Restrictions → enable Allowlist).
4. Set `ADMIN_EMAIL` in `.env` to the only allowed admin email(s), comma-separated.
5. Create that user in Clerk Dashboard (Users → Create user) with a strong password.
6. Set sign-in URL to `/sign-in` and after-sign-in URL to `/admin`.
7. In Clerk Dashboard → **Configure → Restrictions**, turn **Sign-up** off (or use an allowlist with only `ADMIN_EMAIL`).

Public visitors never need to sign in. Only `/admin` and `/api/admin/*` are protected, and only emails listed in `ADMIN_EMAIL` can enter.

## Resend

1. Create a Resend account and API key.
2. Verify your sending domain (or use `onboarding@resend.dev` for testing).
3. Set `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`.
4. **Test mode note:** with `onboarding@resend.dev`, Resend only delivers to your Resend account email. Verify a domain before sending to other inboxes.

## Project structure

```text
src/
  app/
    (public)/          # Marketing pages
    admin/             # Admin dashboard
    api/               # Contact, exhibitors, admin APIs
    sign-in/           # Clerk admin sign-in
  components/
    admin/             # Admin UI
    forms/             # Contact + exhibitor forms
    gallery/           # Grid + lightbox
    layout/            # Navbar, footer
    sections/          # Page sections
    shared/            # Container, FadeIn, logo
    ui/                # shadcn/ui primitives
  lib/                 # Prisma, Resend, Zod, constants
prisma/
  schema.prisma
  seed.ts
  migrations/
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Generate Prisma client + production build |
| `npm run start` | Start production server |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed FAQ and gallery defaults |
| `npm run db:studio` | Open Prisma Studio |

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_APP_URL` to your production domain.
5. Deploy.

### Database on Neon + Vercel

1. Create a Neon project and copy the connection string into `DATABASE_URL`.
2. From your machine (or CI), run:

```bash
npx prisma migrate deploy
npm run db:seed
```

3. Redeploy on Vercel so the app picks up the migrated schema.

### Clerk production

- Switch Clerk to production keys.
- Add your Vercel domain to Clerk allowed origins / redirect URLs.
- Keep sign-up closed for public users.

### Resend production

- Verify your domain in Resend.
- Update `CONTACT_FROM_EMAIL` to a verified address.

## Brochure

Replace `public/brochure.pdf` with your final brochure PDF. The hero “Download Brochure” button already links to `/brochure.pdf`.

## Design notes

- White background, dark green primary (`#0B6B39`)
- No gradients, glassmorphism, or heavy animation
- Fade-on-scroll + simple hover states only
- Mobile-first layout with generous spacing

## License

Private project for Expo Ghazipur 2026 organisers.
