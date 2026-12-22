export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl: string;
  status: 'Full-time' | 'Intern';
  period: string;
  highlights: string[];
  certificatePath?: string;
  current?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  metric: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
}

export const VTAG_COMPANY = {
  name: 'VTAG Software Solutions LLP',
  url: 'https://vtagsoftware.com/',
  logoPath: './company logo.png',
};

export const PROFILE = {
  eyebrow: 'SOFTWARE ENGINEER · HYDERABAD, INDIA',
  name: 'Pranav Santosh Rao',
  initials: 'PSR',
  role: 'Full Stack & AI Engineer',
  headline: 'Building software that solves real engineering problems.',
  location: 'Hyderabad, Telangana, India',
  email: 'pranavsantoshrao@gmail.com',
  phone: '8096384933',
  github: 'https://github.com/PRANAV200415',
  linkedin: 'https://www.linkedin.com/in/pranav-santosh-rao-27825a444',
  resumePath: './resume.pdf',
  photoPath: './profile.jpg',
  bio: 'I design and ship multi-tenant enterprise web applications, reliable backend systems, and citation-grounded AI/RAG pipelines—taking products from database schema and API architecture through Dockerized CI/CD and AWS production hosting.',
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Technical Lead – AI',
    company: VTAG_COMPANY.name,
    companyUrl: VTAG_COMPANY.url,
    status: 'Full-time',
    period: 'Jul 2026 – Present',
    current: true,
    highlights: [
      'Lead architecture and full-stack delivery of multi-tenant enterprise web platforms, backend microservices, and AI/RAG workflows.',
      'Built the Operational Intelligence Agent and legal data web scraping pipelines for the enterprise GST litigation & advisory RAG platform.',
      'Standardized Docker containerization, GitHub Actions CI/CD, and AWS cloud deployments across engineering teams.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: VTAG_COMPANY.name,
    companyUrl: VTAG_COMPANY.url,
    status: 'Intern',
    period: 'Dec 2025 – Jun 2026',
    certificatePath: './certificates/intenship certificate .pdf',
    highlights: [
      'Developed REST and GraphQL endpoints, Prisma/PostgreSQL schema migrations, and reusable frontend UI modules.',
      'Supported containerized staging verification and cloud deployment workflows across the SDLC.',
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech CSE – AIML',
  institution: 'Malla Reddy University',
  period: '2022–2026',
  metric: 'CGPA: 8.73',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'full-stack',
    category: 'Full Stack',
    skills: ['TypeScript', 'JavaScript', 'React.js', 'Next.js', 'Angular 16', 'PrimeNG', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    category: 'Backend',
    skills: ['Node.js', 'NestJS', 'Fastify', 'Python', 'FastAPI', 'Flask', 'Java', 'Spring Data JPA', 'PostgreSQL', 'MySQL', 'Prisma ORM', 'Redis'],
  },
  {
    id: 'ai-rag',
    category: 'AI / RAG',
    skills: ['Hybrid Dense/Sparse Retrieval', 'Qdrant', 'Sentence-BERT', 'FAISS', 'Cohere Embeddings', 'Reranking', 'Ollama', 'AWS Textract OCR'],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud / DevOps',
    skills: ['AWS (EC2, ECR, S3, RDS, IAM, SSM, Route 53, Amplify)', 'Docker', 'Docker Compose', 'GitHub Actions', 'Caddy'],
  },
  {
    id: 'enterprise',
    category: 'Enterprise',
    skills: ['Multi-Tenant RBAC', 'JWT & OAuth', 'SSE Streaming', 'Audit Trails', 'Razorpay & MSG91 Webhooks', 'Legal Data Scraping'],
  },
];
