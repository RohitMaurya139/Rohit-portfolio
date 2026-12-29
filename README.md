# Rohit Maurya — Portfolio

Personal developer portfolio for **Rohit Maurya** (Full-Stack Developer | Agentic AI Engineer), built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and Lucide React.

## Features

- Editorial Apple-minimal + Linear-precise design with CSS-variable light and dark modes (system detection + persisted toggle)
- Asymmetric hero featuring supplied studio photography (`public/images/profile/rohit.jpeg`)
- Nine repository-audited projects across varied showcase layouts, category/technology filters, and dedicated technical case study routes (`/projects/[slug]`)
- Interactive Technical Ecosystem linking verified skills to projects (no fake percentages)
- Interactive 8-stage AI Engineering Journey separating production, project, and exploring stages
- Work experience timeline, education, and achievements matched to `public/resume/Rohit-Maurya-Resume.pdf`
- Live GitHub REST API dashboard (`/api/github`) for `@RohitMaurya139` with 30-minute caching and graceful rate-limit handling
- **Rohit's AI Assistant** floating chat widget backed by a provider-independent streaming API (`/api/chat`) supporting Google Gemini and Groq with automatic fallback and strict grounding
- Validated contact form (`/api/contact`) using Zod, honeypot protection, rate limiting, and Resend email delivery
- SEO essentials: Open Graph metadata, Twitter cards, `sitemap.xml`, `robots.txt`, canonical URLs, and security headers

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`.

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel deployment steps and environment variable configuration.
