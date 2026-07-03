import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of projects I have built.",
};

type Project = {
  title: string;
  subtitle: string;
  overview: string;
  highlights: { heading: string; body: string }[];
  stack: string[];
  href?: string;
  linkLabel?: string;
};

const projects: Project[] = [
  {
    title: "IoT Building Management Platform — Rubidex",
    subtitle:
      "Multi-tenant platform managing 10,000+ connected devices across 1,000+ buildings",
    overview:
      "As a backend engineer at Rubidex, I drive the evolution of a multi-tenant IoT Building Management System that monitors and controls 10,000+ connected devices across 1,000+ buildings, contributing 1,300+ production commits to a microservices architecture built on NestJS, PostgreSQL, InfluxDB, Redis, and Kubernetes. My work spans the full backend surface: real-time device telemetry over MQTT, distributed job processing with BullMQ, live multi-user synchronization via WebSockets, and the cloud infrastructure that keeps it all running. Because this is a commercial platform, the code is private — but the architecture decisions below show how I approach systems at this scale.",
    highlights: [
      {
        heading: "Work Order & Commissioning Engine",
        body: "Architected an end-to-end engine with a 9-stage state machine, event-driven approval chains, and a UTC-normalized cron recurrence scheduler. Batched dataset processing in chunks of 50 via Promise.all to keep memory flat under load.",
      },
      {
        heading: "Real-Time IoT Evaluation",
        body: "Built a live evaluation engine that validates IoT sensor thresholds against configurable checklist conditions. Added Redis caching for latest-telemetry state, eliminating database round-trips entirely during large-scale evaluations.",
      },
      {
        heading: "Distributed Real-Time Sync",
        body: "Designed a Socket.io gateway with organization-scoped rooms for multi-user synchronization, using server-to-client ACKs to support optimistic UI rollbacks. Replaced legacy reservation schedulers with BullMQ, eliminating double-transaction risk under peak concurrency.",
      },
      {
        heading: "Security & Infrastructure",
        body: "Designed a 2FA-gated delete-token guard for destructive database operations. Implemented automated nightly PostgreSQL and InfluxDB backup pipelines with Velero + Kopia, deployed via Helm on Kubernetes.",
      },
    ],
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "InfluxDB",
      "Redis",
      "BullMQ",
      "MQTT",
      "Socket.io",
      "Next.js",
      "Kubernetes",
      "Helm",
      "GCP",
    ],
  },
  {
    title: "Logistics & Transportation Management Platform — OTIF",
    subtitle:
      "Multi-carrier quoting, AI document processing, and e-commerce fulfillment for the Mexican logistics market",
    overview:
      "At OTIF I built the core backend systems of a marketplace-style Transportation Management System (TMS) connecting shippers with 50+ carrier companies across Mexico. Over 2.5 years I owned systems end to end: a high-concurrency quoting engine aggregating REST and legacy XML carrier APIs in parallel, an AI-powered document pipeline processing ~500 legal documents daily on GCP Vertex AI, and a white-label fulfillment platform integrated with Shopify. The common thread across all of it: taking slow, manual logistics operations and turning them into automated, real-time systems.",
    highlights: [
      {
        heading: "AI Document Processing Pipeline",
        body: "Architected an asynchronous carrier-onboarding pipeline using GCP Vertex AI and BullMQ to process ~500 complex legal documents daily (incorporation acts, government permits). Designed zero-shot, layout-aware prompts that isolate official stamps and signatures and validate extracted text against form entries, returning structured JSON in under 2 seconds. Built a human-in-the-loop exception framework that auto-routes low-confidence cases (~1% anomaly rate) to executive dashboards with full AI context preserved.",
      },
      {
        heading: "High-Concurrency Quoting Engine",
        body: "Engineered a parallelized aggregator querying 50+ global (REST) and legacy domestic (XML) carrier APIs simultaneously. Implemented a 30-second aggregation timeout with circuit-breaker behavior to isolate slow third-party endpoints and deliver available quotes immediately instead of blocking on the slowest carrier.",
      },
      {
        heading: "Stateless Architecture & Anti-Scraping",
        body: "Reduced database load by embedding volatile quote-matrix data into signed, stateless JWT payloads — eliminating write bloat from unfulfilled quote requests. Post-payment, payloads are decoded to generate PDF shipping guides, with third-party tracking identifiers masked behind an inter-mapping layer to prevent endpoint scraping.",
      },
      {
        heading: "E-Commerce Fulfillment Automation",
        body: "Designed a white-label inventory system using Shopify webhooks for real-time multi-warehouse stock sync. Automated end-to-end fulfillment: least-cost carrier routing on order detection, instant label generation, and async push notifications to client SPAs and mobile apps.",
      },
      {
        heading: "Marketplace Pricing Algorithm",
        body: "Built a statistical filtering algorithm that computes optimized freight-lane rates (e.g., CDMX → Monterrey) by trimming top- and bottom-end pricing outliers, serving clean, competitive market averages to the marketplace.",
      },
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "BullMQ",
      "GCP Vertex AI",
      "JWT",
      "Shopify Webhooks",
      "REST/XML integrations",
    ],
  },
  {
    title: "Real-Time Multiplayer Board Game — Poleana",
    subtitle:
      "Co-founder & full-stack engineer · 2025 – Present · Live at poleanamx.com",
    overview:
      "Poleana is a real-time multiplayer board game I co-founded, built from scratch, and operate in production. I lead engineering end to end — architecture, backend, frontend, algorithms, and infrastructure — and I'm responsible for 83% of all lifetime commits (~590 of 710). It's the project that best shows how I ship a complete product on my own.",
    highlights: [
      {
        heading: "Architecture & Monorepo Design",
        body: "Architected a full-stack TypeScript monorepo (Turborepo) connecting a NestJS WebSocket gateway with a Next.js frontend, sharing domain models and validation logic via a private internal package.",
      },
      {
        heading: "Dual-Database State Engine",
        body: "Designed a hybrid storage engine utilizing Firestore for low-latency live game-state synchronization across 4 concurrent players and PostgreSQL for durable transactional persistence.",
      },
      {
        heading: "Infrastructure Optimization",
        body: "Eliminated Redis/RabbitMQ infrastructure overhead by engineering a custom PostgreSQL-backed job queue using FOR UPDATE SKIP LOCKED for safe concurrent workers, alongside an UNLOGGED table for high-throughput rate limiting at zero additional cost.",
      },
      {
        heading: "Algorithmic Engineering & AI",
        body: "Implemented a tree-based path validation algorithm to enforce movement capture rules across a 112-position board. Built an autonomous AI bot system using a points-based scoring matrix to guide strategic decision-making with configurable difficulty levels.",
      },
      {
        heading: "End-to-End Product Ownership",
        body: "Delivered the entire frontend experience featuring real-time board rendering, transport-layer resolved i18n (EN/ES), full SEO optimization (canonical tags, OpenGraph), and anonymous player sessions to eliminate signup friction.",
      },
    ],
    stack: [
      "TypeScript",
      "Turborepo",
      "NestJS",
      "Next.js",
      "WebSockets",
      "Firestore",
      "PostgreSQL",
    ],
    href: "https://poleanamx.com",
    linkLabel: "Play at poleanamx.com",
  },
];

export default function Projects() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Projects
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A selection of things I&apos;ve built. Each one taught me something
          new.
        </p>
      </div>

      <ul className="flex flex-col gap-8">
        {projects.map((project) => (
          <li
            key={project.title}
            className="flex flex-col gap-6 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800 sm:p-8"
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl">
                {project.title}
              </h2>
              <p className="font-medium text-zinc-500 dark:text-zinc-400">
                {project.subtitle}
              </p>
            </div>

            <p className="leading-7 text-zinc-600 dark:text-zinc-400">
              {project.overview}
            </p>

            {project.highlights.length > 0 && (
              <div className="flex flex-col gap-5">
                {project.highlights.map((highlight) => (
                  <div key={highlight.heading} className="flex flex-col gap-1">
                    <h3 className="font-medium text-zinc-950 dark:text-zinc-50">
                      {highlight.heading}
                    </h3>
                    <p className="leading-7 text-zinc-600 dark:text-zinc-400">
                      {highlight.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start font-medium text-zinc-950 underline decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-zinc-50"
              >
                {project.linkLabel ?? "View project"}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
