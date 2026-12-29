# Deployment Guide (Vercel)

This Next.js App Router portfolio deploys cleanly to Vercel on the free tier.

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git remote add origin https://github.com/RohitMaurya139/<repo-name>.git
git push -u origin main
```

## 2. Import into Vercel

1. Open [Vercel](https://vercel.com/new) and import the repository.
2. Framework Preset: **Next.js** (auto-detected).
3. Build command: `pnpm build` (default).
4. Install command: `pnpm install` (default).

## 3. Environment Variables

Add only the variables you want active (never prefix secret keys with `NEXT_PUBLIC_`):

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Production URL (e.g. `https://rohitmaurya.dev`) for canonical links, Open Graph, and sitemap |
| `GITHUB_TOKEN` | Optional | Fine-grained read-only public GitHub token to raise `/api/github` rate limit from 60 → 5,000 req/hr |
| `AI_PROVIDER_ORDER` | Optional | Comma-separated fallback order (default: `gemini,groq,nvidia`) |
| `GEMINI_API_KEY` | Optional | Enables Google Gemini for Rohit's AI Assistant |
| `GEMINI_MODEL` | Optional | Configurable Gemini model ID |
| `GEMINI_BASE_URL` | Optional | Default: `https://generativelanguage.googleapis.com/v1beta` |
| `GROQ_API_KEY` | Optional | Enables Groq as primary or fallback provider |
| `GROQ_MODEL` | Optional | Configurable Groq model ID (e.g. `openai/gpt-oss-20b`) |
| `GROQ_BASE_URL` | Optional | Default: `https://api.groq.com/openai/v1` |
| `NVIDIA_API_KEY` | Optional | Enables NVIDIA NIM as primary or fallback provider |
| `NVIDIA_MODEL` | Optional | Configurable NVIDIA API Catalog model ID |
| `NVIDIA_BASE_URL` | Optional | Default: `https://integrate.api.nvidia.com/v1` |
| `RESEND_API_KEY` | Optional | Enables contact form email delivery via Resend |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address (default: `Portfolio <onboarding@resend.dev>`) |
| `CONTACT_TO_EMAIL` | Optional | Recipient address (default: `rohit139maurya@gmail.com`) |

The portfolio remains fully functional even if AI or email environment variables are omitted. Unconfigured endpoints fail gracefully with clear fallback links to `rohit139maurya@gmail.com`.

## 4. Verify After Deploy

- Check `/` in both dark and light modes on desktop and mobile widths
- Confirm `/resume/Rohit-Maurya-Resume.pdf` downloads cleanly
- Visit `/projects/cortex-ai` and `/projects/smarthire`
- Confirm `/api/github` returns live repository JSON
- Confirm `/sitemap.xml` and `/robots.txt` load with your production URL
- Test the contact form and AI assistant after configuring API keys
