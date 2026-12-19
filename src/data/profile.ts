export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  highlights: string[];
  current?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  metric: string;
}

export interface ProofLink {
  label: string;
  slug: string;
}

export interface SkillGroup {
  id: string;
  filterLabel: string;
  category: string;
  accent: 'indigo' | 'sky' | 'emerald' | 'amber';
  skills: string[];
  proofLinks: ProofLink[];
}

export interface SnapshotItem {
  label: string;
  value: string;
  companyName?: string;
  companyUrl?: string;
  accent: 'emerald' | 'indigo' | 'sky' | 'amber';
}

export const VTAG_COMPANY = {
  name: 'VTAG Software Solutions LLP',
  url: 'https://vtagsoftware.com/',
};

export const PROFILE = {
  eyebrow: 'AVAILABLE FOR FULL STACK & AI ENGINEERING ROLES',
  name: 'Pranav Santosh Rao',
  initials: 'PSR',
  role: 'Full Stack & AI Engineer',
  location: 'Hyderabad, Telangana, India',
  email: 'pranavsantoshrao@gmail.com',
  phone: '8096384933',
  linkedin: 'https://www.linkedin.com/in/pranav-santosh-rao-27825a444',
  resumePath: './resume.pdf',
  photoPath: './profile.jpg',
  bio: 'End-to-end engineer building multi-tenant web applications, RAG/LLM pipelines, microservices, Dockerized services, CI/CD workflows, and AWS cloud hosting. Experienced with AI-assisted coding workflows across React, Next.js, Angular, Node.js, NestJS, Fastify, Python, FastAPI, PostgreSQL, and vector search.',
  snapshot: [
    {
      label: 'Current Role',
      value: 'Technical Lead – AI · Jul 2026 – Present',
      companyName: VTAG_COMPANY.name,
      companyUrl: VTAG_COMPANY.url,
      accent: 'emerald',
    },
    {
      label: 'Prior Role',
      value: 'Web Developer Intern · Dec 2025 – Jun 2026',
      companyName: VTAG_COMPANY.name,
      companyUrl: VTAG_COMPANY.url,
      accent: 'indigo',
    },
    {
      label: 'Core Focus',
      value: 'Full-Stack Systems · RAG & Grounding · CI/CD & AWS',
      accent: 'sky',
    },
    {
      label: 'Demo Mode',
      value: 'Interactive Presets (Client-Side)',
      accent: 'amber',
    },
  ] as SnapshotItem[],
  spokenLanguages: ['English', 'Hindi', 'Telugu'],
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Technical Lead – AI',
    company: VTAG_COMPANY.name,
    companyUrl: VTAG_COMPANY.url,
    period: 'July 2026 – Present',
    current: true,
    highlights: [
      'Architected full-stack and AI/RAG platforms spanning frontend UIs, microservices, PostgreSQL/vector stores, GitHub Actions CI/CD, Docker, and AWS hosting.',
      'Delivered confidential enterprise RAG, procurement, document vault, and real estate subscription systems with role-based access and automated deployments.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: VTAG_COMPANY.name,
    companyUrl: VTAG_COMPANY.url,
    period: 'December 2025 – June 2026',
    highlights: [
      'Built REST/GraphQL endpoints, Prisma/PostgreSQL schema updates, UI components, and containerized staging checks across the SDLC.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech (CSE-AIML)',
    institution: 'Malla Reddy University',
    period: '2022–2026',
    metric: 'CGPA: 8.73',
  },
  {
    degree: 'Intermediate',
    institution: 'Sri Chaitanya Junior College',
    period: '2020–2022',
    metric: '89.2%',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-rag',
    filterLabel: 'AI & RAG',
    category: 'AI & RAG',
    accent: 'emerald',
    skills: [
      'Hybrid Dense/Sparse Retrieval',
      'Cohere Embeddings',
      'Reranking',
      'Ollama',
      'AWS Textract OCR',
      'Citation Grounding',
    ],
    proofLinks: [
      { label: 'Enterprise GST Litigation & Advisory RAG', slug: 'gst-rag' },
      { label: 'NyayaSetu – Indian Legal Assistant', slug: 'nyayasetu' },
    ],
  },
  {
    id: 'backend',
    filterLabel: 'Backend',
    category: 'Backend & APIs',
    accent: 'sky',
    skills: [
      'Node.js',
      'NestJS',
      'Fastify',
      'FastAPI',
      'Flask',
      'GraphQL / REST',
      'SSE · JWT · RBAC',
    ],
    proofLinks: [
      { label: 'Enterprise Material Management Platform', slug: 'procurement' },
      { label: 'Enterprise Document Management Vault', slug: 'doc-vault' },
      { label: 'Enterprise Real Estate Platform', slug: 'real-estate' },
      { label: 'Enterprise GST Litigation & Advisory RAG', slug: 'gst-rag' },
    ],
  },
  {
    id: 'frontend',
    filterLabel: 'Frontend',
    category: 'Frontend',
    accent: 'indigo',
    skills: ['React.js', 'Next.js', 'Angular 16', 'PrimeNG', 'Tailwind CSS', 'HTML5'],
    proofLinks: [
      { label: 'Enterprise GST Litigation & Advisory RAG', slug: 'gst-rag' },
      { label: 'Enterprise Material Management Platform', slug: 'procurement' },
      { label: 'Enterprise Document Management Vault', slug: 'doc-vault' },
      { label: 'Enterprise Real Estate Platform', slug: 'real-estate' },
    ],
  },
  {
    id: 'data',
    filterLabel: 'Data',
    category: 'Databases & Vector',
    accent: 'indigo',
    skills: ['PostgreSQL', 'Prisma ORM', 'Redis', 'Qdrant', 'FAISS', 'Spring Data JPA'],
    proofLinks: [
      { label: 'Enterprise GST Litigation & Advisory RAG', slug: 'gst-rag' },
      { label: 'NyayaSetu – Indian Legal Assistant', slug: 'nyayasetu' },
      { label: 'Enterprise Document Management Vault', slug: 'doc-vault' },
      { label: 'Employee Management REST API', slug: 'employee-api' },
    ],
  },
  {
    id: 'cloud',
    filterLabel: 'Cloud',
    category: 'Cloud, CI/CD & Docker',
    accent: 'amber',
    skills: [
      'AWS (EC2, ECR, S3, RDS, IAM, SSM, Route 53, Amplify)',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'Caddy',
    ],
    proofLinks: [
      { label: 'Enterprise Material Management Platform', slug: 'procurement' },
      { label: 'Enterprise Document Management Vault', slug: 'doc-vault' },
      { label: 'Enterprise Real Estate Platform', slug: 'real-estate' },
    ],
  },
  {
    id: 'languages',
    filterLabel: 'Languages',
    category: 'Languages',
    accent: 'indigo',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
    proofLinks: [
      { label: 'Enterprise GST Litigation & Advisory RAG', slug: 'gst-rag' },
      { label: 'NyayaSetu – Indian Legal Assistant', slug: 'nyayasetu' },
      { label: 'Employee Management REST API', slug: 'employee-api' },
    ],
  },
];
