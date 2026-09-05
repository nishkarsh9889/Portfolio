// ─────────────────────────────────────────────────────────────────────────
// Single source of content for the portfolio.
// Edit copy here — components never hardcode text.
// PLACEHOLDERS to fill in: contact.email, contact.github, contact.linkedin,
// and drop a real /public/resume.pdf.
// ─────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Nishkarsh Singh",
  role: "Java Backend Developer",
  location: "India",
} as const;

export const hero = {
  greeting: "Hi, I'm",
  name: "Nishkarsh Singh",
  role: "Java Backend Developer",
  tagline:
    "I build scalable, event-driven backend systems with Spring Boot, Kafka, and PostgreSQL.",
  description:
    "Backend engineer focused on distributed systems that stay fast and reliable under load — microservices, event-driven pipelines, and clean REST APIs built for real enterprise scale.",
} as const;

export const about = {
  paragraphs: [
    "I'm a Java backend developer who likes turning messy, real-world requirements into clean, scalable systems.",
    "My core is Java and Spring Boot, plus the distributed-systems toolkit around it — microservices, Kafka-driven event pipelines, PostgreSQL, and well-designed REST APIs. I care most about the parts users never see: throughput, fault tolerance, and code that's still easy to reason about a year later.",
    "Right now I'm building production backend services for a multi-tenant SaaS ERP platform with Spring Boot, Spring Cloud, Apache Kafka, PostgreSQL, and AWS S3 across a distributed architecture.",
  ],
  focusAreas: [
    "Microservices Architecture",
    "Distributed Systems",
    "Event-Driven Architecture",
    "Backend Scalability",
    "System Design",
    "Enterprise Backend Engineering",
  ],
  careerGoal:
    "To grow into a backend engineer who designs distributed systems that scale cleanly — and the enterprise software that runs on top of them.",
} as const;

export const marqueeTech = [
  "Java 21",
  "Spring Boot 3.5",
  "Spring Cloud Gateway",
  "Microservices",
  "Apache Kafka",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "OpenFeign",
  "REST APIs",
  "AWS S3",
  "Firebase",
  "Flyway",
  "Spring Security",
  "Docker",
  "Swagger/OpenAPI",
  "Event-Driven",
] as const;

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  desc: string;
  /** Optional non-numeric headline — renders as text instead of a count-up. */
  display?: string;
};

export const stats: Stat[] = [
  {
    value: 0,
    suffix: "",
    display: "Multi-Tenant",
    label: "SaaS architecture",
    desc: "Tenant-isolated, secure, and built to scale per customer.",
  },
  {
    value: 0,
    suffix: "",
    display: "Event-Driven",
    label: "Kafka messaging",
    desc: "Producer-consumer pipelines that are asynchronous and decoupled.",
  },
  {
    value: 0,
    suffix: "",
    display: "Multi-Channel",
    label: "Notification delivery",
    desc: "Email, SMS, WhatsApp & push — from one service.",
  },
  {
    value: 0,
    suffix: "",
    display: "Cloud-Native",
    label: "AWS-backed storage",
    desc: "S3 storage, presigned access, and versioned files.",
  },
];

export type Project = {
  index: string;
  title: string;
  tag: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  architecture: string[];
  learnings: string[];
  responsibilities?: string[];
  contributions?: string[];
  /** Which schematic to render, and the node labels it should show. */
  diagram: "fanout" | "storage" | "mesh";
  nodes?: string[];
  /** Fan-out diagram only: center hub label + incoming source label. */
  hub?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Identity & Access Service",
    tag: "Authentication & RBAC Service",
    description:
      "A centralized identity service issuing short-lived JWTs across multiple login flows, with role-based access control resolved on every request.",
    problem:
      "Enterprise SaaS needs auth that's fast, revocable, and consistent across every microservice — not each service rolling its own login and permission checks. This service centralizes password, OTP, and magic-link login behind one identity boundary, with RBAC resolving permissions per request.",
    features: [
      "Password, OTP & magic-link login flows",
      "Short-lived JWT access tokens, RS256-signed",
      "Refresh-token rotation — a reused refresh token stops working immediately",
      "RBAC — role, authority & user-role mapping resolution",
      "External-token exchange at the API Gateway via a Redis token cache",
      "Idempotency keys blocking duplicate submissions",
    ],
    stack: [
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Redis",
      "PostgreSQL",
      "Spring Cloud Gateway",
    ],
    architecture: [
      "Stateless auth via RS256-signed JWTs",
      "Gateway-level token exchange, cached in Redis",
      "RBAC resolved from role + authority + mapping tables",
      "Idempotency-key guard on write endpoints",
    ],
    contributions: [
      "Multi-tenant DB routing library — resolves the tenant from a JWT claim, loads that tenant's PostgreSQL & S3 credentials from HashiCorp Vault, and routes every query to the correct tenant schema. Adopted by 8 microservices.",
    ],
    learnings: [
      "Token lifecycle design — signing, rotation, revocation",
      "RBAC modeling for multi-tenant permission checks",
      "Securing service-to-service calls at the gateway",
      "Building infra other services depend on, not just features",
    ],
    diagram: "mesh",
    hub: "Identity Service",
    nodes: ["JWT · RS256", "RBAC", "OTP Login", "Token Exchange"],
  },
  {
    index: "02",
    title: "Notification Service",
    tag: "Multi-Channel Notification Microservice",
    description:
      "A centralized, event-driven service that delivers SMTP email, DLT-compliant SMS, WhatsApp Cloud API, and Firebase push through a single, configurable pipeline.",
    problem:
      "Every team was wiring up its own notifications. I consolidated them into one asynchronous microservice, so any service can trigger any channel through a consistent, reliable interface — with templates, retries, and fallbacks handled centrally.",
    features: [
      "SMTP email, DLT-compliant SMS, WhatsApp Cloud API & Firebase push from one API",
      "Asynchronous processing over Kafka",
      "Reusable template management",
      "Dynamic placeholder resolution",
      "Automatic retries & channel fallback",
      "S3-backed attachment storage",
      "Per-tenant configurable workflows",
    ],
    stack: [
      "Spring Boot",
      "Apache Kafka",
      "PostgreSQL",
      "Redis",
      "AWS S3",
      "Firebase",
    ],
    architecture: [
      "Event-driven, producer–consumer design",
      "Senders fully decoupled from delivery",
      "High-throughput, non-blocking handling",
      "Graceful retry & failure handling",
    ],
    contributions: [
      "Exception-handling library — standardizes REST error responses & HTTP status mapping. Adopted by 16 microservices.",
    ],
    learnings: [
      "Distributed communication patterns",
      "Orchestrating Kafka event flows",
      "Designing for asynchronous workloads",
      "Scaling stateless microservices",
    ],
    diagram: "fanout",
    nodes: ["Email", "SMS", "WhatsApp", "Push"],
  },
  {
    index: "03",
    title: "Content & Document Management Service",
    tag: "Multi-Tenant Document Management System",
    description:
      "A secure, multi-tenant document service handling upload, retrieval, versioning, and presigned delivery of tenant files, exposed over REST and gRPC.",
    problem:
      "Enterprise SaaS needs document storage that's isolated per tenant, encrypted, and auditable. This service hides all of that — versioning, presigned access, encryption, and tenant isolation — behind one clean API other microservices call over gRPC.",
    features: [
      "Secure, validated uploads",
      "Per-tenant access isolation",
      "AES-256 encryption at rest",
      "Time-limited presigned URLs",
      "Immutable file versioning",
      "gRPC APIs consumed by other microservices",
      "Soft deletion & recovery",
    ],
    stack: ["Spring Boot", "PostgreSQL", "AWS S3", "gRPC", "Flyway"],
    architecture: [
      "Tenant-isolated storage model",
      "Storage abstraction over S3",
      "Metadata & audit tracking in PostgreSQL",
      "Immutable version history",
    ],
    contributions: [
      "Field-level encryption library — encrypts annotated fields at rest through JPA converters, with no change to service code.",
      "Elasticsearch indexing library on the outbox pattern — a scheduled poller indexes each write recorded in the same transaction, so a search-cluster outage never loses writes.",
    ],
    learnings: [
      "Designing scalable storage systems",
      "Tenant isolation strategies",
      "Storage size & cost optimization",
      "Versioning & secure delivery",
    ],
    diagram: "storage",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Java Backend Developer",
    company: "Technum Opus Private Limited",
    period: "June 2025 – Present",
    summary:
      "Building distributed backend services end to end for a multi-tenant SaaS ERP platform.",
    points: [
      "Develop backend services and REST APIs with Spring Boot & Spring Cloud.",
      "Integrate Apache Kafka for asynchronous, event-driven service communication.",
      "Implement API Gateway routing and centralized configuration across microservices.",
      "Build secure, multi-tenant modules with PostgreSQL and AWS S3.",
      "Add logging and observability for production-level debugging.",
    ],
    stack: [
      "Spring Boot",
      "Spring Cloud Gateway",
      "Apache Kafka",
      "PostgreSQL",
      "Redis",
      "OpenFeign",
    ],
  },
];

export const nav = [
  { id: "home", label: "Home", num: "01" },
  { id: "about", label: "About", num: "02" },
  { id: "work", label: "Work", num: "03" },
  { id: "experience", label: "Experience", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
] as const;

export const contact = {
  headline: "Let's build something scalable.",
  blurb:
    "Open to backend engineering roles and collaborations on distributed systems. Reach out — I'd love to talk shop.",
  // ── EDIT THESE ──────────────────────────────────────────────
  email: "singhnishkarsh9889@gmail.com",
  github: "https://github.com/nishkarsh9889",
  linkedin: "https://www.linkedin.com/in/nishkarsh-singhh/",
  resume: "/resume.pdf",
  // ────────────────────────────────────────────────────────────
} as const;
