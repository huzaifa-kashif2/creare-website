# Creare

Corporate consulting website built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- Next.js `15`
- React `19`
- TypeScript
- Tailwind CSS `4`
- Framer Motion
- Nodemailer (contact form email API)

## Project Structure

- `app/` - App Router pages and API routes
- `app/solutions/` - solution-specific landing pages
- `app/industries/` - industry-specific pages
- `app/api/mail/route.ts` - contact/email endpoint
- `components/` - reusable UI sections
- `public/` - static assets (icons, images, video, etc.)

## Main Routes

- `/` - home
- `/about`
- `/service`
- `/capabilities`
- `/careers`
- `/contact-us`
- `/insights-blogs`
- `/blog-detail`
- `/solutions/*`
- `/industries/*`

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Available Scripts

- `npm run dev` - start local dev server with Turbopack
- `npm run build` - create production build
- `npm run export` - export static site (configured via `next.config.ts`)
- `npm run start` - run production server (`server.js` expected)
- `npm run lint` - run Next.js lint checks

## Build Configuration Notes

- `next.config.ts` uses `output: "export"` for static export.
- Images are configured with `unoptimized: true`.
- TypeScript build errors are currently ignored in `next.config.ts`.

## Email API Notes

The contact API route is implemented in `app/api/mail/route.ts` using Nodemailer.

For security, do not keep SMTP credentials in source code. Move credentials to environment variables, for example:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `MAIL_TO`

## Deployment

This app can be deployed as:

- static export (`npm run build && npm run export`), or
- a Node-hosted Next.js app (if using a custom `server.js` runtime flow).
