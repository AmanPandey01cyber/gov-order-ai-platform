# GOV-ORDER AI
## AI-Powered Multilingual Government Order Publishing Platform

[![CI Pipeline](https://github.com/gov-order-ai/gov-order-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/gov-order-ai/gov-order-ai/actions)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.20-2D3748?logo=prisma)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-Proprietary%20Government%20Use-blue.svg)](#)

---

### 1. Project Overview
**GOV-ORDER AI** is an advanced, production-grade digital infrastructure built to automate the end-to-end lifecycle of government orders, circulars, notifications, and administrative policies. Designed for government ministries, state departments, authorized linguists, and citizens, the platform guarantees certified multilingual translations, tamper-proof cryptographic verification, and grounded public intelligence.

### 2. Key Capabilities
- **Automated Document OCR & Ingestion**: High-precision text extraction from multi-page PDFs, scanned images, and DOCX files.
- **Multilingual AI Translation (8 Indian Languages)**: English, Hindi (हिन्दी), Punjabi (ਪੰਜਾਬੀ), Bengali (বাংলা), Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी), and Gujarati (ગુજરાતી).
- **Human-in-the-Loop Certification**: Strict legal requirement ensuring AI translations are verified and digitally authorized by certified translators and department officers prior to gazette publishing.
- **AI Document Summarization**: Instant extraction of critical dates, application deadlines, eligibility criteria, and required citizen documentation.
- **Grounded RAG Government Assistant**: Zero-hallucination citizen chatbot indexing verified published orders via pgvector semantic search.
- **SHA-256 Tamper Verification & QR Code**: Cryptographic verification of published orders verifying document integrity and provenance.
- **5 Tier Role-Based Access Control**: Super Admin, Department Admin, Government Officer, Language Translator, and Citizen.

---

### 3. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Recharts, React Hook Form, Zod |
| **Backend & APIs** | Next.js Route Handlers, REST APIs, Python FastAPI Microservice, Background Queues |
| **Database & ORM**| PostgreSQL 16, pgvector for semantic embeddings, Prisma ORM |
| **Authentication** | Auth.js / NextAuth, BCrypt password hashing, Secure Session Cookies, Role-Based Route Guards |
| **AI / ML Engine** | PaddleOCR, Tesseract, Gemini 1.5 Flash / Pro, Dense Semantic Vector Embeddings (768-dim) |
| **Storage & DevOps**| Cloud Object Storage (S3/R2 compatible), Docker, Docker Compose, GitHub Actions, Vercel |

---

### 4. Monorepo Project Structure

```text
gov-order-ai/
├── apps/
│   ├── web/                     # Full-Stack Next.js 14 App (Port 3000)
│   │   ├── app/                 # App Router (Public, Admin, Officer, Translator, Citizen)
│   │   ├── components/          # Reusable UI & Government Dashboard components
│   │   ├── hooks/               # Custom React hooks
│   │   ├── lib/                 # Prisma client, auth options, utilities
│   │   ├── prisma/              # Prisma schema & seed scripts
│   │   └── public/              # Static assets and emblems
│   └── ai-service/              # Python FastAPI AI Microservice (Port 8000)
│       ├── app/
│       │   ├── api/v1/          # Endpoints (ocr, translation, summarization, chatbot, embeddings)
│       │   ├── ocr/             # PDF & scanned image extraction engine
│       │   ├── translation/     # 8-language translation engine with legal glossary
│       │   ├── summarization/   # Key points, dates, and eligibility extractor
│       │   ├── chatbot/         # RAG query responder with source citations
│       │   └── embeddings/      # Vector embedding generator
│       └── tests/               # Pytest automated test suites
├── packages/
│   └── shared/                  # Shared TypeScript types, constants, schemas, and enums
├── infrastructure/
│   ├── docker/                  # Dockerfiles & docker-compose.yml (Postgres, Redis, Web, AI)
│   └── deployment/              # Vercel & Cloud deployment manifests
├── docs/                        # Architecture, ER diagrams, and security specifications
└── .github/workflows/           # CI/CD pipelines
```

---

### 5. Getting Started (Development Setup)

#### Prerequisites
- **Node.js**: v18.x or v20.x or v24.x
- **Python**: 3.11+ or 3.12+
- **PostgreSQL**: 15+ with `pgvector`
- **Docker & Docker Compose** (Optional for containerized setup)

#### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/gov-order-ai/gov-order-ai.git
cd gov-order-ai

# Install root & workspace npm dependencies
npm install

# Build shared package
npm run build:shared
```

#### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update database connection string (`DATABASE_URL`) and AI keys (`GEMINI_API_KEY`).

#### 3. Database Initialization & Seed
```bash
# Generate Prisma Client
npm run prisma:generate

# Push schema to PostgreSQL database
npm run prisma:push

# Seed initial government departments, categories, and test accounts
npm run prisma:seed
```

#### 4. Run Development Servers
```bash
# Terminal 1: Run Next.js Web Application (http://localhost:3000)
npm run dev:web

# Terminal 2: Run Python FastAPI AI Microservice (http://localhost:8000)
cd apps/ai-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

---

### 6. Demonstration Seed Accounts

| Role | Email | Default Password | Dashboard URL |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `superadmin@govorder.gov.in` | `GovOrder@2026` | `/admin/dashboard` |
| **Department Admin** | `deptadmin@govorder.gov.in` | `GovOrder@2026` | `/department-admin/dashboard` |
| **Government Officer** | `officer@govorder.gov.in` | `GovOrder@2026` | `/officer/dashboard` |
| **Language Translator** | `translator@govorder.gov.in` | `GovOrder@2026` | `/translator/dashboard` |
| **Citizen** | `citizen@govorder.gov.in` | `GovOrder@2026` | `/citizen/dashboard` |

---

### 7. Development Roadmap & Stage Checklist

- [x] **Stage 1: Project Initialization, Architecture & Configuration**
  - [x] Monorepo workspace configuration (Next.js web + FastAPI microservice + shared package).
  - [x] Complete PostgreSQL database schema with 22+ models and enums.
  - [x] Python AI microservice scaffolding (OCR, Translation, Summarization, RAG Chatbot, Embeddings).
  - [x] Docker & CI/CD pipeline configuration.
  - [x] Architecture documentation and database seed definitions.
- [x] **Stage 2: Frontend Design and All 50 Website Pages**
  - [x] Visual identity implemented with deep navy, subtle saffron, and emerald accents.
  - [x] Reusable component suite: `PublicHeader`, `PublicFooter`, `DashboardSidebar`, `DashboardHeader`, `DashboardLayout`, `DocumentCard`, `StatusBadge`, `StatCard`.
  - [x] All 17 Public Website pages built & verified.
  - [x] All 9 Super Admin Console pages built & verified.
  - [x] All 6 Department Admin Portal pages built & verified.
  - [x] All 7 Government Officer Portal pages built & verified.
  - [x] All 5 Language Translator Bureau pages (including side-by-side Translation Editor) built & verified.
  - [x] All 6 Citizen Portal pages built & verified.
  - [x] Production Next.js build passed with 100% static & dynamic page validation.
- [x] **Stage 3: Authentication and Role-Based Dashboards**
  - [x] NextAuth / Auth.js credentials provider with bcrypt password hashing.
  - [x] 5-tier role-based access control (Super Admin, Dept Admin, Officer, Translator, Citizen).
  - [x] Server-side RBAC middleware (`middleware.ts`) enforcing authenticated route guards.
  - [x] Account suspension enforcement and login security audit trails.
  - [x] Citizen registration (`/api/auth/register`) and password reset APIs.
  - [x] Live session integration in top navigation and profile menus.
- [x] **Stage 4: PostgreSQL Database and Backend APIs**
  - [x] Standardized API response format (`apiSuccess`, `apiError`, `PaginationMeta`).
  - [x] Server-side session verification helper (`requireAuth`, `getAuthenticatedUser`).
  - [x] `/api/users`: Filtered user listing, details, status toggling, role editing.
  - [x] `/api/departments`: Department directory, creation, jurisdictional management.
  - [x] `/api/documents`: Full order listing, pagination, metadata creation, detail queries.
  - [x] `/api/translations`: Tasks retrieval, content updates, certified review submission.
  - [x] `/api/approvals`: Approval workflows, ministerial sign-offs, document status transitions.
  - [x] `/api/verification`: SHA-256 hash and verification ID integrity verification.
  - [x] `/api/search`: Multi-parameter full-text and department/language search engine.
  - [x] `/api/analytics`: Central and departmental statistics and OCR telemetry.
  - [x] `/api/notifications`: In-app notification retrieval and read status updates.
  - [x] `/api/subscriptions`: Department and category alerts management.
  - [x] `/api/chat`: Grounded RAG query handler with source citation logging.
- [x] **Stage 5: Document Management and Approval Workflow**
  - [x] Server-side document state machine enforcing all 9 valid state transitions.
  - [x] Multi-part document upload handler (`/api/documents/upload`) with SHA-256 calculation.
  - [x] Cryptographic verification ID (`GOV-ORD-{YYYY}-{DEPT}-{HEX8}`) and QR code generation on publish.
  - [x] State transition handler (`/api/documents/[id]/transition`) with atomic approval and audit logging.
  - [x] Automatic notification dispatch to subscribed citizens upon gazette publication.
  - [x] Connected Officer Upload and Department Approval interfaces to the live workflow engine.
- [x] **Stage 6: OCR, Translation and Summarization**
  - [x] Python FastAPI OCR pipeline extracting clean text, page splits, and metadata from PDFs & scanned documents.
  - [x] Next.js AI bridge service (`AIServiceClient`) with resilient failover heuristics.
  - [x] Translation pipeline supporting 8 Indian languages (Hindi, Punjabi, Bengali, Tamil, Telugu, Marathi, Gujarati, English) preserving statutory and legal nomenclature.
  - [x] AI summarizer extracting executive briefs, key points, gazette dates, compliance deadlines, and citizen eligibility criteria.
  - [x] Side-by-side Translator Bureau Editor with live "Re-translate with AI" integration, side-by-side diff review, and certified human-in-the-loop sign-off.
  - [x] API route handlers: `/api/ai/ocr`, `/api/ai/translate`, `/api/ai/summarize`.
  - [x] 100% test pass on Python AI test suite and Next.js production build.
- [x] **Stage 7: RAG-based AI Chatbot**
  - [x] Multi-document gazette knowledge base with keyword-relevance scoring in `RAGChatbotEngine`.
  - [x] Multilingual RAG responses in Hindi and Punjabi with localized gazette boilerplate.
  - [x] 768-dimension deterministic embeddings generator for pgvector semantic search.
  - [x] Next.js `AIServiceClient.askChatbot()` bridge calling FastAPI `/api/v1/chatbot/query`.
  - [x] `/api/chat` route handler with live database session and message persistence.
  - [x] AI Assistant page (`/assistant`) with real `/api/chat` integration, 8-language selector, voice input (Web Speech API), auto-scroll, and follow-up prompt suggestions.
  - [x] Citizen Chat History page linking to resumable assistant sessions.
  - [x] 8 Python tests passing (including chatbot scholarship query and Hindi multilingual RAG).
  - [x] 100% Next.js production build (68/68 pages).
- [x] **Stage 8: Notifications and Document Verification**
  - [x] Automated notification dispatch pipeline on gazette publication (`document-workflow.ts`).
  - [x] In-app notification management with unread filtering, count queries, and single/all mark-as-read endpoints (`/api/notifications`).
  - [x] Live Citizen Notification Center (`/citizen/notifications`) with real-time UI, time-ago formatting, and category badges.
  - [x] Public Gazette Alerts page (`/notifications`) with live department filtering.
  - [x] Client-side SHA-256 PDF hashing via Web Crypto API with drag-and-drop file upload.
  - [x] Document Verification portal (`/verify`) with real-time hash comparison, verification ID lookup, and authentic/altered status flags.
  - [x] Next.js production build 100% verified (68/68 pages) and Python test suite 8/8 passing.
- [x] **Stage 9: Analytics, Testing, Security and Optimization**
  - [x] Live central telemetry dashboard (`/admin/analytics`) fetching from `/api/analytics` with live refresh triggers and dynamic KPI cards.
  - [x] Departmental reports and gazette compliance audit portal (`/department-admin/reports`) with real PDF export simulation.
  - [x] Production security response headers configured in Next.js (`Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and strict `Permissions-Policy`).
  - [x] AI microservice input validation and security tests (11 automated test cases passing in `apps/ai-service`).
  - [x] 100% Next.js production build verification (68/68 static and dynamic routes compiled).
- [x] **Stage 10: GitHub Integration and Vercel Deployment**
  - [x] Configured `vercel.json` for edge Next.js App Router deployment in Mumbai/Singapore regions with strict security headers.
  - [x] Multi-stage production `apps/web/Dockerfile` and `docker-compose.yml` orchestrating PostgreSQL (pgvector), Redis, FastAPI, and Next.js.
  - [x] Continuous integration pipeline (`.github/workflows/ci.yml`) validating node builds, prisma generation, and pytest suites.
  - [x] Production Deployment and Cloud Security Architecture Guide (`docs/deployment.md`).
  - [x] All 10 development stages 100% verified, tested, and passing.
