export type ProjectCategory = 'AI & RAG' | 'Full Stack' | 'Backend & Ops';

export type InterviewMode = 'overview' | 'gst-project' | 'technical-skills' | 'elevator-pitch';

export const INTERVIEW_MODE_META: Record<
  InterviewMode,
  { label: string; headline: string; badge: string }
> = {
  overview: {
    label: 'Overview',
    headline:
      'Full Stack & AI Engineer shipping multi-tenant web apps, RAG/scraping pipelines, and Docker/AWS deployments.',
    badge: 'Executive Summary',
  },
  'gst-project': {
    label: 'GST Project',
    headline:
      'On the GST RAG platform at VTAG Software Solutions LLP, my scope was the Operational Intelligence Agent and legal data web scraping.',
    badge: 'Role Clarity',
  },
  'technical-skills': {
    label: 'Technical Skills',
    headline:
      'Hands-on across React, Next.js, Angular 16, FastAPI, NestJS, Fastify, PostgreSQL, Qdrant, FAISS, Redis, and GitHub Actions.',
    badge: 'Stack Proof',
  },
  'elevator-pitch': {
    label: 'Elevator Pitch',
    headline:
      'I bridge production full-stack engineering with grounded AI—turning complex compliance & operational workflows into reliable, deployable systems.',
    badge: '30-Sec Pitch',
  },
};

export interface InterviewCopy {
  tldr: string;
  scope: string;
  pitch: string;
  stackProof: string[];
}

export interface FlowNode {
  id: string;
  label: string;
  layer: 'UI' | 'API' | 'AI / Logic' | 'Data / Infra' | 'Output';
  tech: string;
  shortLine?: string;
  detail: string;
  payloadSample: string;
  protocolNext?: string;
}

export interface ArchitectureTier {
  tierName: string;
  tierBadge: string;
  nodes: FlowNode[];
}

export interface ProjectMeta {
  slug: string;
  title: string;
  shortTitle: string;
  tag: 'Confidential Enterprise' | 'Academic Project' | 'Academic / Backend';
  companyName?: string;
  companyUrl?: string;
  roleScopeBadge?: string;
  milestoneBadge?: string;
  contribution?: string;
  skillsShowcased: string[];
  timeframe: string;
  category: ProjectCategory;
  summary: string;
  problem: string;
  solution: string;
  flowPreview: string;
  techStack: string[];
  architectureHighlights: string[];
  flowNodes: FlowNode[];
  architectureTiers?: ArchitectureTier[];
  interviewCopy: InterviewCopy;
}

export function getTechBadgeStyle(tech: string): string {
  const t = tech.toLowerCase();
  if (
    t.includes('next.js') ||
    t.includes('react') ||
    t.includes('angular') ||
    t.includes('primeng') ||
    t.includes('tailwind') ||
    t.includes('typescript')
  ) {
    return 'bg-indigo-50 text-indigo-900 border-indigo-200';
  }
  if (
    t.includes('fastapi') ||
    t.includes('nestjs') ||
    t.includes('fastify') ||
    t.includes('flask') ||
    t.includes('graphql') ||
    t.includes('rest') ||
    t.includes('python') ||
    t.includes('java') ||
    t.includes('sse') ||
    t.includes('jwt') ||
    t.includes('rbac')
  ) {
    return 'bg-sky-50 text-sky-900 border-sky-200';
  }
  if (
    t.includes('postgres') ||
    t.includes('mysql') ||
    t.includes('redis') ||
    t.includes('qdrant') ||
    t.includes('faiss') ||
    t.includes('prisma') ||
    t.includes('jpa') ||
    t.includes('sql')
  ) {
    return 'bg-violet-50 text-violet-900 border-violet-200';
  }
  if (
    t.includes('cohere') ||
    t.includes('textract') ||
    t.includes('ollama') ||
    t.includes('embedding') ||
    t.includes('rerank') ||
    t.includes('rag')
  ) {
    return 'bg-emerald-50 text-emerald-900 border-emerald-200';
  }
  // Infra / Cloud / Integrations (Docker, AWS, S3, Razorpay, MSG91)
  return 'bg-slate-800 text-slate-100 border-slate-700';
}

export const PROJECTS: ProjectMeta[] = [
  {
    slug: 'gst-rag',
    title: 'Enterprise GST Litigation & Advisory RAG Platform',
    shortTitle: 'Enterprise GST Litigation & Advisory RAG',
    tag: 'Confidential Enterprise',
    companyName: 'VTAG Software Solutions LLP',
    companyUrl: 'https://vtagsoftware.com/',
    roleScopeBadge: 'My Scope: Operational Intelligence Agent & Legal Data Web Scraping',
    contribution:
      'Built the Operational Intelligence Agent workflows and web scraping / corpus ingestion pipelines for GST circulars, notifications, forms, and procedural references; integrated metadata-filtered retrieval and validation checks. (Advisory & Litigation agents are part of the broader enterprise platform, while my hands-on ownership was the Operational Agent, scraping/ingestion pipeline, and supporting API/UI integration.)',
    skillsShowcased: [
      'Web Scraping & OCR',
      'Metadata Indexing',
      'Agentic SOPs',
      'Grounding Checks',
      'SSE Streaming',
    ],
    timeframe: 'Confidential Enterprise Product',
    category: 'AI & RAG',
    summary:
      'Citation-grounded GST operational intelligence, scraped statutory corpus ingestion, and litigation workflow support.',
    problem:
      'Tax teams spend hours cross-referencing scattered CBIC circulars, notifications, and GST rules while risking missed limitation dates.',
    solution:
      'Built the web scraping & OCR corpus ingestion pipeline and the Operational Intelligence Agent over Next.js, FastAPI (SSE), Qdrant hybrid retrieval, Redis caching, PostgreSQL, and deterministic grounding validators.',
    flowPreview: 'UI → FastAPI → Scraper/OCR → Qdrant + PG → Agent',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'Redis',
      'Qdrant',
      'Cohere Embeddings',
      'AWS Textract OCR',
      'Docker',
    ],
    architectureHighlights: [
      'Automated CBIC web scraping & AWS Textract OCR ingestion normalizing circulars, notifications, and forms into Qdrant.',
      'Operational Intelligence Agent with deterministic citation & limitation grounding validators before DOCX export.',
    ],
    flowNodes: [
      {
        id: 'collect',
        label: 'Collect Rules',
        layer: 'Data / Infra',
        tech: 'CBIC Scraper & OCR',
        detail: 'Pulls circulars, PDFs, and forms into clean text.',
        payloadSample: 'GET https://cbic-gst.gov.in/circulars -> Circular 38/12/2018-GST indexed (18 chunks)',
      },
      {
        id: 'ask',
        label: 'Ask',
        layer: 'UI',
        tech: 'Next.js + FastAPI',
        detail: 'User picks a GST scenario; API checks access & streams updates.',
        payloadSample: 'POST /api/v1/operational/query {"topic": "job-work-itc04", "stream": true}',
      },
      {
        id: 'find-proof',
        label: 'Find Proof',
        layer: 'Data / Infra',
        tech: 'Qdrant + Redis + PostgreSQL',
        detail: 'Matches keywords/vectors, caches repeats, logs audit trail.',
        payloadSample: 'Qdrant vector retrieval | Redis cache | PostgreSQL audit ledger (mock demo walkthrough)',
      },
      {
        id: 'check-export',
        label: 'Check & Export',
        layer: 'AI / Logic',
        tech: 'Operational Agent + Validator',
        detail: 'Builds SOP steps, verifies citations/dates, exports DOCX.',
        payloadSample: '{"groundedCitations": 4, "hallucinations": 0} -> ITC04_Operational_SOP.docx (mock demo walkthrough)',
      },
    ],
    interviewCopy: {
      tldr: 'Citation-grounded GST workflow hub with preset SOP & notice demos.',
      scope: 'My scope: Operational Intelligence Agent & legal data web scraping.',
      pitch: 'Turns fragmented CBIC circulars and notices into verified, export-ready operational SOPs.',
      stackProof: ['Next.js', 'FastAPI', 'Qdrant', 'Redis', 'PostgreSQL'],
    },
  },
  {
    slug: 'nyayasetu',
    title: 'NyayaSetu – AI-Powered Indian Legal Assistant',
    shortTitle: 'NyayaSetu – Indian Legal Assistant',
    tag: 'Academic Project',
    milestoneBadge:
      'Accepted for oral presentation at EAMCON 2026 · Shinawatra University, Thailand (Jul 8–10, 2026)',
    skillsShowcased: [
      'Sentence-BERT Embeddings',
      'FAISS Vector Indexing',
      'MySQL Fact Resolution',
      'Local LLM (Ollama)',
      'Angular + Flask Stack',
    ],
    timeframe: 'Dec 2025 – Mar 2026',
    category: 'AI & RAG',
    summary:
      'Local-first Indian legal Q&A engine combining Sentence-BERT + FAISS vector retrieval, MySQL fact resolution, and Ollama LLM.',
    problem:
      'Students and researchers struggle to locate exact Constitutional provisions and statutory clauses without cloud LLM dependencies.',
    solution:
      'Engineered a privacy-preserving RAG pipeline using Angular, Flask, Sentence-BERT embeddings indexed in FAISS, MySQL statutory fact resolution, and local Ollama inference to return source-mapped legal answers.',
    flowPreview: 'Query → FAISS → MySQL Fact Resolver → Ollama',
    techStack: ['Angular', 'Flask', 'Python', 'Sentence-BERT', 'FAISS', 'MySQL', 'Ollama'],
    architectureHighlights: [
      'Accepted for oral presentation at EAMCON 2026 (Shinawatra University, Thailand, Jul 8–10, 2026)',
      'Evaluated BM25 vs. FAISS retrieval: Accuracy@1 0.00 vs 0.40, Precision 0.62 vs 0.81, and Recall 0.55 vs 0.76',
      'Combines Sentence-BERT dense retrieval in FAISS with MySQL statutory fact resolution and local Ollama inference',
      'Source-mapped citations linking every answer claim to exact Article/Section numbers',
    ],
    flowNodes: [
      {
        id: 'query',
        label: 'Query Input',
        layer: 'UI',
        tech: 'Angular UI · Legal Topic Filter',
        shortLine: 'Scoped legal question input',
        detail: 'Accepts natural-language legal questions scoped by Constitution of India, BNS/IPC, or Contract Act.',
        payloadSample: '{ "query": "What remedies exist under Article 32?", "corpus": "constitution" }',
        protocolNext: 'HTTP POST',
      },
      {
        id: 'backend',
        label: 'Flask API',
        layer: 'API',
        tech: 'Python · Flask · Sentence-BERT',
        shortLine: 'Encodes query via Sentence-BERT',
        detail: 'Normalizes legal terminology, encodes the query with Sentence-BERT, and coordinates vector + MySQL fact lookup.',
        payloadSample: 'POST /ask -> Sentence-BERT query encoding',
        protocolNext: 'Cosine Search',
      },
      {
        id: 'faiss',
        label: 'FAISS + MySQL Fact Store',
        layer: 'Data / Infra',
        tech: 'FAISS Index + MySQL Resolution',
        shortLine: 'Dense retrieval & fact resolution',
        detail: 'Performs FAISS similarity search (Precision 0.81, Recall 0.76 vs BM25 0.62 / 0.55) paired with MySQL statutory fact resolution.',
        payloadSample: 'Top Match: Article 32(1)-(2) | MySQL Fact ID: ART_32_WRITS',
        protocolNext: 'Context Prompt',
      },
      {
        id: 'ollama',
        label: 'Ollama Local LLM',
        layer: 'AI / Logic',
        tech: 'Local Inference Runtime',
        shortLine: 'Private context-bound generation',
        detail: 'Generates concise, structured explanations strictly constrained to the retrieved FAISS & MySQL context.',
        payloadSample: 'ollama local inference -> grounded response (0 external LLM calls)',
        protocolNext: 'JSON + Citations',
      },
      {
        id: 'output',
        label: 'Source-Mapped Answer',
        layer: 'Output',
        tech: 'Structured JSON + Citations',
        shortLine: 'Answer + Article/Section cards',
        detail: 'Renders the answer alongside source cards showing Article/Section excerpts and similarity scores.',
        payloadSample: '{"citations": ["Art. 32(1)", "Art. 32(2)", "Art. 226"], "verified": true}',
      },
    ],
    interviewCopy: {
      tldr: 'Local-first legal Q&A engine returning source-mapped statutory passages.',
      scope: 'Academic RAG build focused on offline retrieval & grounding.',
      pitch: 'Demonstrates measurable retrieval gains (FAISS 0.81 precision vs BM25 0.62) without cloud LLM lock-in.',
      stackProof: ['Angular', 'Flask', 'Sentence-BERT', 'FAISS', 'MySQL', 'Ollama'],
    },
  },
  {
    slug: 'procurement',
    title: 'Enterprise Material Management & Procurement Platform',
    shortTitle: 'Enterprise Material Management Platform',
    tag: 'Confidential Enterprise',
    companyName: 'VTAG Software Solutions LLP',
    companyUrl: 'https://vtagsoftware.com/',
    skillsShowcased: [
      'Multi-Tenant RBAC State Machine',
      'Angular 16 + PrimeNG UI',
      'NestJS & Python Microservices',
      'Prisma Transactional Integrity',
      'GitHub Actions CI/CD Pipelines',
    ],
    timeframe: 'Company Project',
    category: 'Full Stack',
    summary:
      'End-to-end MR → PR → RFQ → PO procurement workflow with multi-tier RBAC approvals and SLA escalation rules.',
    problem:
      'Spreadsheet-based material requisitions caused approval bottlenecks, duplicate vendor RFQs, and missed SLA escalations.',
    solution:
      'Delivered a role-based procurement platform in Angular 16 + PrimeNG and NestJS/Python microservices backed by Prisma ORM and PostgreSQL.',
    flowPreview: 'Angular 16 → NestJS/Flask → PG',
    techStack: ['Angular 16', 'PrimeNG', 'TypeScript', 'NestJS', 'Python', 'Prisma ORM', 'PostgreSQL', 'RBAC', 'Docker'],
    architectureHighlights: [
      'Deterministic state machine enforcing MR → PR → RFQ → PO transitions and budget checks',
      'Role-based approval matrix (Site Engineer → Procurement Lead → Finance Controller)',
      'Automated SLA timer escalation and immutable stage transition logging',
    ],
    flowNodes: [
      {
        id: 'ui',
        label: 'Angular 16 UI',
        layer: 'UI',
        tech: 'Angular 16 · PrimeNG · RxJS',
        detail: 'Provides site requisition forms, vendor quote comparison matrices, and role-scoped approval queues.',
        payloadSample: 'Action: APPROVE_PR (Role: PROCUREMENT_LEAD, Budget: ₹4,85,000)',
        protocolNext: 'HTTPS / JWT',
      },
      {
        id: 'api',
        label: 'NestJS / Python APIs',
        layer: 'API',
        tech: 'NestJS · Python · JWT RBAC',
        detail: 'Validates state transitions, enforces threshold-based approval routing, and triggers escalation hooks.',
        payloadSample: 'PATCH /api/procurement/PR-2049/transition -> {"to": "RFQ_OPEN"}',
        protocolNext: 'Prisma Tx',
      },
      {
        id: 'orm',
        label: 'Prisma ORM',
        layer: 'Data / Infra',
        tech: 'Prisma Client · Transactions',
        detail: 'Executes atomic multi-table updates across requisitions, line items, and approval history.',
        payloadSample: 'prisma.$transaction([updateRequisition, createApprovalAudit])',
        protocolNext: 'SQL Commit',
      },
      {
        id: 'db',
        label: 'PostgreSQL',
        layer: 'Output',
        tech: 'Managed PostgreSQL',
        detail: 'Stores normalized procurement entities, vendor bids, PO ledgers, and SLA escalation timestamps.',
        payloadSample: 'COMMIT: PO-2026-1192 issued | Status: VENDOR_DISPATCHED',
      },
    ],
    interviewCopy: {
      tldr: 'End-to-end procurement tracking from request to order with role checks.',
      scope: 'Delivered multi-step approval UI & API flows under VTAG.',
      pitch: 'Eliminates manual procurement bottlenecks with deterministic RBAC stage transitions and SLA escalations.',
      stackProof: ['Angular 16', 'NestJS/Flask', 'PostgreSQL'],
    },
  },
  {
    slug: 'doc-vault',
    title: 'Enterprise Document Management Vault',
    shortTitle: 'Enterprise Document Management Vault',
    tag: 'Confidential Enterprise',
    companyName: 'VTAG Software Solutions LLP',
    companyUrl: 'https://vtagsoftware.com/',
    skillsShowcased: [
      'High-Throughput Fastify API',
      'Pre-Signed S3 Streaming',
      'Semantic Version Lineage',
      'Immutable Approval Locks',
      'Tenant Audit Trail',
    ],
    timeframe: 'Company Project',
    category: 'Full Stack',
    summary:
      'Version-controlled enterprise document vault with immutable review locks, S3 encrypted storage, and full audit trails.',
    problem:
      'Compliance teams lacked version lineage and approval locks, risking overwritten files and untracked edits during audits.',
    solution:
      'Built a high-throughput Fastify + React document vault with Prisma/PostgreSQL metadata, Amazon S3 object storage, semantic version bumping, and cryptographic audit logs.',
    flowPreview: 'React → Fastify → Prisma + S3',
    techStack: ['React.js', 'TypeScript', 'Fastify', 'Prisma ORM', 'PostgreSQL', 'Amazon S3', 'JWT', 'RBAC', 'Docker'],
    architectureHighlights: [
      'Pre-signed S3 upload/download flow keeping binary payloads off the API server',
      'Automatic semantic version bumping (v1.0 → v1.1) with diffable metadata history',
      'Approval lock toggle preventing mutations on signed-off compliance documents',
    ],
    flowNodes: [
      {
        id: 'ui',
        label: 'React UI',
        layer: 'UI',
        tech: 'React.js · Tailwind CSS',
        detail: 'Drag-and-drop versioned uploader, document lock controls, and chronological audit timeline.',
        payloadSample: 'Upload: compliance-sop-v1.1.pdf (2.4 MB) -> Pre-signed PUT',
        protocolNext: 'HTTPS / JWT',
      },
      {
        id: 'api',
        label: 'Fastify API',
        layer: 'API',
        tech: 'Node.js · Fastify · RBAC',
        detail: 'Issues scoped S3 pre-signed URLs, enforces lock state guards, and records actor IP/role on every mutation.',
        payloadSample: 'POST /api/vault/docs/doc_91/versions -> 201 Created (v1.1)',
        protocolNext: 'Prisma + S3 SDK',
      },
      {
        id: 'orm',
        label: 'Prisma ORM',
        layer: 'Data / Infra',
        tech: 'Prisma · PostgreSQL',
        detail: 'Maintains version pointers, lock flags, checksums, and append-only audit log rows.',
        payloadSample: 'AuditEvent: { action: "LOCK_ENABLED", actor: "compliance.lead@example", version: "v1.1" }',
        protocolNext: 'SSE-S3 Persist',
      },
      {
        id: 'storage',
        label: 'PostgreSQL + Amazon S3',
        layer: 'Output',
        tech: 'RDS PostgreSQL + S3 (Encrypted Metadata)',
        detail: 'Persists encrypted object versions in S3 alongside relational ACLs and immutable audit records.',
        payloadSample: 's3://enterprise-vault-demo/docs/doc_91/v1.1.pdf [SSE-S3]',
      },
    ],
    interviewCopy: {
      tldr: 'Versioned document repository with access locks and audit trails.',
      scope: 'Built document lifecycle & permissioned retrieval workflows.',
      pitch: 'Protects compliance records with pre-signed S3 uploads, version lineage, and immutable approval locks.',
      stackProof: ['React', 'Fastify', 'Prisma', 'S3'],
    },
  },
  {
    slug: 'real-estate',
    title: 'Enterprise Real Estate Subscription Platform',
    shortTitle: 'Enterprise Real Estate Platform',
    tag: 'Confidential Enterprise',
    companyName: 'VTAG Software Solutions LLP',
    companyUrl: 'https://vtagsoftware.com/',
    skillsShowcased: [
      'NestJS GraphQL & REST APIs',
      'Redis Entitlement Caching',
      'Idempotent Razorpay Webhooks',
      'MSG91 OTP & SMS Automation',
      'Next.js SSR Storefront',
    ],
    timeframe: 'Company Project',
    category: 'Full Stack',
    summary:
      'Multi-tenant property listing & subscription platform with Redis-cached tiers, spotlight boosts, and Razorpay/MSG91 webhooks.',
    problem:
      'Agencies needed tiered subscription entitlements, spotlight boosts, and idempotent payment/SMS webhook reconciliation.',
    solution:
      'Architected a Next.js + NestJS (GraphQL/REST) platform using Prisma, PostgreSQL, Redis entitlement caching, and idempotent Razorpay & MSG91 webhook processors.',
    flowPreview: 'Next.js → NestJS → PG + Redis',
    techStack: ['Next.js', 'NestJS', 'GraphQL', 'REST APIs', 'Prisma ORM', 'PostgreSQL', 'Redis', 'Razorpay', 'MSG91', 'AWS'],
    architectureHighlights: [
      'Dual GraphQL + REST APIs in NestJS for search feeds and webhook ingestion',
      'Redis-backed subscription entitlement cache and spotlight slot TTL management',
      'Idempotent Razorpay payment verification and MSG91 OTP/SMS delivery tracking',
    ],
    flowNodes: [
      {
        id: 'ui',
        label: 'Next.js UI',
        layer: 'UI',
        tech: 'Next.js · SSR · Tailwind CSS',
        detail: 'Displays agency subscription plans, spotlight listing toggles, and real-time billing status.',
        payloadSample: 'Mutation: upgradePlan(tier: "PRO_AGENCY", spotlightSlots: 5)',
        protocolNext: 'GraphQL / HTTPS',
      },
      {
        id: 'api',
        label: 'NestJS (GraphQL/REST)',
        layer: 'API',
        tech: 'NestJS · GraphQL · REST',
        detail: 'Resolves listing queries, computes tier quotas, and verifies HMAC signatures on incoming webhooks.',
        payloadSample: 'POST /webhooks/razorpay -> HMAC-SHA256 verified',
        protocolNext: 'Prisma + Redis',
      },
      {
        id: 'data',
        label: 'Prisma + PostgreSQL + Redis',
        layer: 'Data / Infra',
        tech: 'PostgreSQL · Redis Cache',
        detail: 'Stores subscription ledgers in PostgreSQL and caches active spotlight flags in Redis for fast feed ranking.',
        payloadSample: 'REDIS SETEX spotlight:prop_402 2592000 "ACTIVE"',
        protocolNext: 'Event Dispatch',
      },
      {
        id: 'webhooks',
        label: 'Razorpay / MSG91 Webhooks',
        layer: 'Output',
        tech: 'Payment & SMS Event Bus',
        detail: 'Confirms invoice settlement and dispatches automated WhatsApp/SMS alerts via MSG91.',
        payloadSample: 'MSG91 Event: SMS_DELIVERED (Template: PLAN_ACTIVATED)',
      },
    ],
    interviewCopy: {
      tldr: 'Multi-tenant property listings with subscription tiers and spotlighting.',
      scope: 'Implemented listing, tier, and backend state integrations.',
      pitch: 'Powers real-time agency subscriptions and spotlight boosts with Redis caching and idempotent webhooks.',
      stackProof: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis'],
    },
  },
  {
    slug: 'employee-api',
    title: 'Employee Management REST API',
    shortTitle: 'Employee Management REST API',
    tag: 'Academic / Backend',
    skillsShowcased: [
      'Layered Spring Boot Architecture',
      'DTO & Jakarta Validation',
      'Spring Data JPA ORM',
      'Global Exception Contracts',
      'Docker Compose Packaging',
    ],
    timeframe: 'Backend Project',
    category: 'Backend & Ops',
    summary:
      'Clean layered Java Spring Data JPA + PostgreSQL REST service with DTO validation, exception handling, and Docker Compose.',
    problem:
      'Needed a containerized CRUD backend with strict layered separation, Jakarta validation, and predictable error contracts.',
    solution:
      'Implemented a Controller → Service → Repository (Spring Data JPA) architecture backed by PostgreSQL and packaged with Docker & Docker Compose for one-command local startup.',
    flowPreview: 'Controller → Service → JPA → PG',
    techStack: ['Java', 'Spring Data JPA', 'PostgreSQL', 'REST APIs', 'Docker', 'Docker Compose', 'SQL'],
    architectureHighlights: [
      'Strict Controller → Service → Repository layering with DTO mapping',
      'Global exception handler returning RFC-style structured validation errors',
      'Fully containerized with Docker & Docker Compose (zero cloud lock-in)',
    ],
    flowNodes: [
      {
        id: 'client',
        label: 'Client Request',
        layer: 'UI',
        tech: 'HTTP / JSON Payload',
        detail: 'Sends typed REST requests (GET, POST, PUT, DELETE) to /api/v1/employees.',
        payloadSample: 'POST /api/v1/employees\n{"name": "Ananya Verma", "department": "AI", "salary": 1450000}',
        protocolNext: 'HTTP JSON',
      },
      {
        id: 'controller',
        label: 'Controller',
        layer: 'API',
        tech: 'REST Controller · Validation',
        detail: 'Deserializes JSON, enforces field constraints (@NotBlank, @Email, @Positive), and maps HTTP status codes.',
        payloadSample: '201 Created | 400 Bad Request (Validation Error)',
        protocolNext: 'DTO Call',
      },
      {
        id: 'service',
        label: 'Service Layer',
        layer: 'AI / Logic',
        tech: 'Business Rules · Transactions',
        detail: 'Enforces unique email invariants, salary bounds, and @Transactional boundaries.',
        payloadSample: 'EmployeeService.createEmployee() -> uniqueness check passed',
        protocolNext: 'JPA Repository',
      },
      {
        id: 'repo',
        label: 'Repository (Spring Data JPA)',
        layer: 'Data / Infra',
        tech: 'Spring Data JPA · Hibernate',
        detail: 'Translates domain operations into parameterized SQL queries without boilerplate.',
        payloadSample: 'Hibernate: insert into employees (department, email, name, salary) values (?, ?, ?, ?)',
        protocolNext: 'JDBC / TCP',
      },
      {
        id: 'pg',
        label: 'PostgreSQL (Docker)',
        layer: 'Output',
        tech: 'PostgreSQL 16 Container',
        detail: 'Persists relational employee records inside an isolated Docker Compose volume.',
        payloadSample: 'Container: emp-postgres-1 (healthy) · Row ID #104 committed',
      },
    ],
    interviewCopy: {
      tldr: 'Clean layered CRUD service with DTO validation and container setup.',
      scope: 'Backend & database fundamentals project (no AWS dependency).',
      pitch: 'Clean Controller-Service-Repository Java REST service with predictable validation contracts and Docker Compose.',
      stackProof: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'Docker'],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
