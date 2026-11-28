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

## 2. Option A: Vercel + Cloud Container (Recommended)

### Step 1: Deploy Web Frontend to Vercel
1. Import repository into [Vercel](https://vercel.com).
2. Configure **Root Directory** as repository root.
3. The included `vercel.json` automatically configures:
   - Build Command: `npm run build:shared && npm run build:web`
   - Output Directory: `apps/web/.next`
   - Region: `bom1` (Mumbai, India) or `sin1` (Singapore)
4. Add Environment Variables:
   ```env
   NODE_ENV=production
   DATABASE_URL=postgresql://user:password@host:5432/gov_order_ai?sslmode=require
   NEXTAUTH_URL=https://gov-order.yourdomain.gov.in
   NEXTAUTH_SECRET=YOUR_32_CHAR_SECRET_STRING_RANDOM_KEY
   AI_SERVICE_URL=https://ai-service.yourdomain.gov.in
   AI_SERVICE_API_KEY=YOUR_SECURE_INTERNAL_MICROSERVICE_KEY
   ```

### Step 2: Deploy Python FastAPI AI Microservice (GCP Cloud Run / AWS ECS / Railway)
1. Build container image:
   ```bash
   docker build -t gov-order-ai-service:latest -f apps/ai-service/Dockerfile apps/ai-service
   ```
2. Run container with environment configuration:
   ```bash
   docker run -d -p 8000:8000 \
     -e PORT=8000 \
     -e ENVIRONMENT=production \
     -e AI_SERVICE_API_KEY=YOUR_SECURE_INTERNAL_MICROSERVICE_KEY \
     gov-order-ai-service:latest
   ```
3. Set up HTTPS routing and healthcheck target: `/api/v1/health`.

---

## 3. Option B: Complete On-Premise Docker Compose

For private governmental cloud hosting (NIC / National Data Centre / MeghRaj):

```bash
# 1. Clone repository
git clone https://github.com/gov-order-ai/gov-order-ai.git
cd gov-order-ai

# 2. Configure production credentials
cp .env.example .env
nano .env

# 3. Start full stack (Postgres + Redis + FastAPI + Next.js)
docker compose up -d --build

# 4. Run database migrations & seeding
docker compose exec web npm run prisma:push
docker compose exec web npm run prisma:seed

# 5. Verify system status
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
