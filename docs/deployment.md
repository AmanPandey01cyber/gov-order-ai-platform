# GOV-ORDER AI: Production Deployment Guide

This document details the multi-cloud production deployment procedure for **GOV-ORDER AI** (AI-Powered Multilingual Government Order Publishing Platform).

---

## 1. Architecture Overview

```
                      ┌────────────────────────────────────────┐
                      │              Cloudflare DNS            │
                      │  (WAF, DDoS Protection, SSL Offloading)│
                      └──────────────────┬─────────────────────┘
                                         │
                   ┌─────────────────────┴─────────────────────┐
                   ▼                                           ▼
      ┌─────────────────────────┐                 ┌─────────────────────────┐
      │   Next.js Web Frontend  │                 │ Python FastAPI Service  │
      │   (Vercel / Cloud Run)  │                 │    (Docker Container)   │
      │   App Router + NextAuth │                 │ OCR, Translate, RAG     │
      └────────────┬────────────┘                 └────────────┬────────────┘
                   │                                           │
                   └─────────────────────┬─────────────────────┘
                                         ▼
                      ┌────────────────────────────────────────┐
                      │    Managed PostgreSQL 16 + pgvector    │
                      │       Prisma ORM (22 Models)           │
                      └────────────────────────────────────────┘
```

---

## 2. Full-Stack Cloud Deployment (Recommended)

GitHub stores the source code; it does not run this dynamic application. Deploy the Next.js app to Vercel, the FastAPI service to a Docker-capable host, and use managed PostgreSQL with `pgvector`.

### Step 1: Create the database

Create a PostgreSQL 16 database. Keep both connection strings:

- `DATABASE_URL`: application/runtime connection string.
- `DIRECT_URL`: direct (non-pooled) database connection string used by Prisma.

The current Prisma schema stores embeddings as text; a `pgvector` extension is not required for this deployment.

Apply the Prisma schema once from the repository root with these variables configured in your local shell:

```bash
npm run prisma:push
```

Only run `npm run prisma:seed` for a demo environment. The seed accounts and passwords in the README are public defaults and must not be used in production.

### Step 2: Deploy the AI service

Deploy `apps/ai-service` as a Docker service on Railway, Render, Cloud Run, or another container host. Set its build context to `apps/ai-service`; the included Dockerfile listens on the host-provided `PORT` (default `8000`). Configure:

- `SECRET_KEY`: a long, random private API key.
- `GEMINI_API_KEY` and/or `OPENAI_API_KEY` if using those providers.

Keep the health-check path as `/api/v1/health`. The health route is public; OCR, translation, summarization, chatbot, and embedding endpoints require the `x-api-key` header.

Generate a key locally with Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use the same generated value for the AI service's `SECRET_KEY` and the web app's `AI_SERVICE_API_KEY`.

### Step 3: Deploy the web app to Vercel

1. Import the existing GitHub repository, [`AmanPandey01cyber/gov-order-ai`](https://github.com/AmanPandey01cyber/gov-order-ai), into [Vercel](https://vercel.com).
2. Set the project root to the repository root and select the Next.js framework preset. The root `vercel.json` contains the monorepo build and output settings.
3. Add these environment variables for Production (and Preview if previews should work):

   ```env
   NODE_ENV=production
   DATABASE_URL=<managed PostgreSQL runtime connection string>
   DIRECT_URL=<managed PostgreSQL direct connection string>
   NEXTAUTH_URL=https://<your-vercel-domain>
   NEXTAUTH_SECRET=<different long random secret>
   AI_SERVICE_URL=https://<your-ai-service-domain>
   AI_SERVICE_API_KEY=<same value as the AI service SECRET_KEY>
   ```

4. Deploy. Vercel will build the shared workspace and Next.js app; subsequent pushes to `main` deploy automatically through the GitHub integration.
5. After deployment, verify sign-in, a database-backed page, and one AI endpoint. Keep database and service secrets out of GitHub and the browser.

GitHub Pages is not suitable for this project: it cannot run Next.js route handlers, authentication, Prisma, or the Python API. The old Pages workflow has been removed to avoid trying to publish a non-static build.

---

## 3. Complete On-Premise Docker Compose

For private governmental cloud hosting (NIC / National Data Centre / MeghRaj):

```bash
# 1. Clone repository
git clone https://github.com/AmanPandey01cyber/gov-order-ai.git
cd gov-order-ai

# 2. Configure credentials (replace all development defaults)
cp .env.example .env
nano .env

# 3. Start full stack
docker compose up -d --build

# 4. Apply the database schema
docker compose exec web npm run prisma:push

# 5. Verify service status
docker compose ps
curl http://localhost:8000/api/v1/health
curl http://localhost:3000/api/analytics
```

---

## 4. Production Checklist & Security Hardening

- [x] **SSL/TLS Encryption**: Enforce HTTPS with HSTS (`max-age=63072000; includeSubDomains; preload`).
- [x] **Clickjacking Protection**: `X-Frame-Options: DENY` applied to all routes.
- [x] **MIME Sniffing Prevention**: `X-Content-Type-Options: nosniff`.
- [x] **Cryptographic Gazette Verification**: Client-side Web Crypto SHA-256 matching registered database hashes.
- [x] **Role-Based Server Guards**: 5-tier access control enforced at Edge Middleware and Route Handlers.
- [x] **Zero Hallucination RAG**: Citation-backed answer synthesis quoting verified Gazette Order numbers.
