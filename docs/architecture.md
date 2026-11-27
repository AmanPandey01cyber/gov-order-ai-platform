# System Architecture & Technical Specifications
## GOV-ORDER AI: AI-Powered Multilingual Government Order Publishing Platform

---

### 1. Executive Summary
**GOV-ORDER AI** is a centralized digital governance platform engineered for managing, translating, reviewing, verifying, and publishing official government orders, circulars, notifications, and policy directives. It bridges administrative departments and citizens across linguistic boundaries by combining automated optical character recognition (OCR), human-in-the-loop multi-language translation (8 Indian languages), cryptographic tamper verification, and a grounded Retrieval-Augmented Generation (RAG) assistant.

---

### 2. Microservice Monorepo Architecture

```mermaid
flowchart TD
    subgraph ClientLayer["Client & Citizen Layer"]
        Browser["Citizen Web / Officer Portal (Next.js 14 App Router)"]
        Mobile["Responsive Mobile Devices"]
    end

    subgraph EdgeLayer["Edge / API Gateway"]
        VercelGateway["Edge Network / Route Handlers / RBAC Middleware"]
    end

    subgraph AppLayer["Application Core"]
        NextServer["Next.js Route Handlers & Server Actions"]
        AuthModule["Auth.js / Role-Based Access Control (5 Roles)"]
        DocWorkflow["Document State Machine (9 States)"]
        VerifyEngine["SHA-256 Hash & QR Generator"]
    end

    subgraph AIServiceLayer["FastAPI AI Microservice (Port 8000)"]
        OCR["Document OCR (PaddleOCR / Tesseract / PyPDF)"]
        Translator["Multilingual Translation Engine (8 Indian Languages)"]
        Summarizer["Summarizer (Dates, Deadlines, Criteria)"]
        RAGChat["Grounded RAG Assistant (pgvector + Embeddings)"]
    end

    subgraph DataStorageLayer["Data & Persistence"]
        Postgres[("PostgreSQL Database (Prisma ORM)")]
        VectorStore[("pgvector Embedding Vectors")]
        ObjectStore[("Cloud Object Storage (S3 / R2)")]
        RedisQueue[("Redis Background Queue & PubSub")]
    end

    Browser --> VercelGateway
    Mobile --> VercelGateway
    VercelGateway --> NextServer
    NextServer --> AuthModule
    NextServer --> DocWorkflow
    NextServer --> VerifyEngine
    NextServer --> Postgres
    DocWorkflow --> RedisQueue
    RedisQueue --> AIServiceLayer
    NextServer <--> AIServiceLayer
    AIServiceLayer --> VectorStore
    AIServiceLayer --> Postgres
    NextServer --> ObjectStore
```

---

### 3. Role-Based Access Control (RBAC) Matrix

| Feature / Resource | Super Admin | Department Admin | Officer | Translator | Citizen |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Global System Configuration | ✅ | ❌ | ❌ | ❌ | ❌ |
| User & Department Management | ✅ | ❌ | ❌ | ❌ | ❌ |
| Department User Management | ❌ | ✅ | ❌ | ❌ | ❌ |
| Upload & Draft Orders | ✅ | ✅ | ✅ | ❌ | ❌ |
| Edit Translations & Glossaries | ❌ | ❌ | ❌ | ✅ | ❌ |
| Approve / Reject Documents | ✅ | ✅ | ❌ | ❌ | ❌ |
| Publish Official Gazette Order | ✅ | ✅ | ❌ | ❌ | ❌ |
| Browse Published Orders | ✅ | ✅ | ✅ | ✅ | ✅ |
| Verify Document Hash & QR | ✅ | ✅ | ✅ | ✅ | ✅ |
| Ask Grounded AI Assistant | ✅ | ✅ | ✅ | ✅ | ✅ |

---

### 4. Document State Machine Lifecycle

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Officer uploads / drafts
    DRAFT --> PENDING_REVIEW: Officer submits
    PENDING_REVIEW --> TRANSLATION_PENDING: Department Admin triggers translation
    PENDING_REVIEW --> PENDING_APPROVAL: Direct review approval
    PENDING_REVIEW --> REJECTED: Returned with remarks
    TRANSLATION_PENDING --> TRANSLATION_IN_PROGRESS: Assigned to Translator
    TRANSLATION_IN_PROGRESS --> PENDING_APPROVAL: Certified translation submitted
    TRANSLATION_IN_PROGRESS --> REJECTED: Translator flags illegibility
    PENDING_APPROVAL --> APPROVED: Department Head approves
    PENDING_APPROVAL --> REJECTED: Approval denied
    APPROVED --> PUBLISHED: Official gazette publishing + QR + SHA-256
    APPROVED --> ARCHIVED: Scheduled archival
    PUBLISHED --> ARCHIVED: Superseded by new order
    REJECTED --> DRAFT: Officer revises
```

---

### 5. Cryptographic Verification & Provenance

1. **Deterministic SHA-256 Digest**: When a document version transitions to `PUBLISHED`, the server computes the cryptographic SHA-256 digest of the finalized binary.
2. **Unique Verification ID**: Generated as `GOV-ORD-{YYYY}-{DEPARTMENT_CODE}-{HEX8}`.
3. **QR Code Embedding**: Encodes the canonical public verification URL (`https://govorder.gov.in/verify?id={verificationId}&hash={sha256}`).
4. **Authenticity Guarantee**:
   - Compares user-uploaded file hash against registered database hash.
   - Proves file integrity and non-tampering since official approval.
   - Pairs with authenticated digital officer approval record and audit log to ensure non-repudiation.

---

### 6. Supported Multilingual Indian Languages

1. **English (en)**: Source & administrative standard
2. **Hindi (hi)**: हिन्दी (Devanagari script)
3. **Punjabi (pa)**: ਪੰਜਾਬੀ (Gurmukhi script)
4. **Bengali (bn)**: বাংলা (Eastern Nagari script)
5. **Tamil (ta)**: தமிழ் (Tamil script)
6. **Telugu (te)**: తెలుగు (Telugu script)
7. **Marathi (mr)**: मराठी (Devanagari script)
8. **Gujarati (gu)**: ગુજરાતી (Gujarati script)
