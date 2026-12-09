# Arif Ali Portfolio

A Next.js App Router portfolio for Arif Ali. The profile image is served from
`public/arif-ali.jpeg`, and the downloadable resume is `public/resume.pdf`. The
site uses Next.js, React, and TypeScript.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate

```bash
npm run lint
npm run build
```

## Deploy to Vercel

Import this repository into Vercel and keep the project root as the **Root
Directory**. Vercel detects Next.js automatically; no custom build command or
environment variables are required. If you use a custom domain and want social
previews to use it, set `NEXT_PUBLIC_SITE_URL` to its absolute URL in Vercel.

The contact form opens the visitor's default email app. It does not store or
send messages on a server.
