import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, what I do, and the tools I work with.",
};

const skillGroups = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "AI Engineering",
    skills: ["GCP Vertex AI", "pgvector"],
  },
  {
    category: "Backend & Protocols",
    skills: [
      "Node.js",
      "NestJS",
      "Express",
      "REST APIs",
      "WebSockets (Socket.io)",
      "BullMQ",
      "MQTT",
      "Cron Jobs",
      "Microservices",
      "Event-driven Architecture",
    ],
  },
  {
    category: "Databases & Caching",
    skills: ["PostgreSQL", "InfluxDB", "Redis", "Firestore", "TypeORM"],
  },
  {
    category: "Cloud & Infrastructure",
    skills: [
      "Kubernetes",
      "Docker",
      "GCP (Cloud Run, Secret Manager, Cloud Storage)",
      "Helm",
      "Istio",
      "Velero",
      "Kopia",
      "Vercel",
    ],
  },
  {
    category: "Frontend & Tooling",
    skills: ["React", "Next.js", "Turborepo", "Tailwind CSS", "pnpm workspaces"],
  },
  {
    category: "Tools & Ecosystem",
    skills: [
      "Git",
      "Postman",
      "pgAdmin",
      "Linux / Bash",
      "GitHub Actions",
      "CI/CD",
      "reCAPTCHA",
      "SendGrid",
    ],
  },
];

export default function About() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          About me
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A little bit about who I am and what I do.
        </p>
      </div>

      <section className="flex flex-col gap-4 leading-8 text-zinc-600 dark:text-zinc-400">
        <p>
          I&apos;m Alan, a Full-Stack Software Engineer specializing in
          real-time systems, event-driven architectures, and applied AI.
        </p>
        <p>
          I ship complete products: from an IoT platform managing 10k+ devices,
          to production AI pipelines on Vertex AI, to Poleana — a real-time
          multiplayer game I built end to end and operate in production.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-medium text-zinc-950 dark:text-zinc-50">
          Beyond code
        </h2>
        <div className="flex flex-col gap-4 leading-8 text-zinc-600 dark:text-zinc-400">
          <p>
            My days are built on routine and discipline. The first thing I do
            every morning is hit the gym — getting the hardest part of the day
            done early makes everything after it feel easier. On Sunday
            mornings I switch it up and run 10k, and on Sunday evenings I meal
            prep healthy, protein-heavy dishes for the whole week.
          </p>
          <p>
            Over lunch I play blitz chess on{" "}
            <a
              href="https://www.chess.com/member/alanguadalupe"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-950 underline decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-zinc-50"
            >
              chess.com
            </a>{" "}
            — I&apos;m working on improving my rating, and the fast format
            trains me to think quickly under pressure. In the evenings I read
            for an hour; I keep a{" "}
            <a
              href="https://www.goodreads.com/user/show/180066254-alan-jair"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-950 underline decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-zinc-50"
            >
              reading list
            </a>{" "}
            for the year and I&apos;m 4 books in after 6 months. The rest of my downtime usually goes to videos about
            technology.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-medium text-zinc-950 dark:text-zinc-50">
          Skills &amp; tools
        </h2>
        <div className="flex flex-col gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
