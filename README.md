# InvoTech Global Solution — Corporate IT Website (Next.js 15 + TypeScript)

This is a production-ready marketing & lead-generation website for **InvoTech Global Solution**, built with:

- **Next.js 15 (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- SEO-friendly structure
- Contact form API route
- Blog, services, products, and portfolio pages

## Quickstart

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

Health check (simple smoke test):

```bash
npm run health
```

## Tech Stack

- Next.js 15 (React 18)
- TypeScript
- Tailwind CSS
- Framer Motion
- Deployed easily to Vercel, Netlify, Render or any Node host

## Structure

- `app/` — App Router pages
- `components/` — Reusable UI components
- `data/` — Services, products, projects, blog posts, testimonials
- `styles/` — Global Tailwind styles
- `public/` — Static assets (logo, favicon, screenshots)
- `tests/` — Simple HTTP health check

---

## Environment Variables

Create `.env.local` from the template:

```bash
cp .env.example .env.local
```

Supported variables:

- `CONTACT_NOTIFY_EMAIL` — where contact form notifications should go (if you wire an email provider)
- `NEXT_PUBLIC_SITE_URL` — canonical site URL for SEO (e.g. `https://invotechglobal.com`)

The current implementation logs contact form submissions to the server console by default. Replace that part in `app/api/contact/route.ts` with your email/CRM integration.

---

## Deployment

1. Push this project to GitHub or GitLab.
2. On **Vercel**, click "Import Project" and select the repo.
3. Vercel will detect Next.js automatically and configure the build:

   - Build command: `npm run build`
   - Output: `.next`

4. Add environment variables in the Vercel dashboard.

Once deployed, run `npm run health` against your deployed URL (adjust the test script accordingly) to verify uptime and status.

---

## License

You are free to customize and use this project for commercial purposes under your own company, **InvoTech Global Solution**.
