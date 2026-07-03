import Link from "next/link";

const stack = [
  "TypeScript",
  "NestJS",
  "Next.js",
  "PostgreSQL",
  "Redis",
  "Kubernetes",
  "GCP",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col justify-center gap-10">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Hi, I&apos;m Alan
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
          Full-Stack Software Engineer
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          I specialize in real-time systems, event-driven architectures, and
          applied AI. I ship complete products: from an IoT platform managing
          10k+ devices, to production AI pipelines on Vertex AI, to{" "}
          <span className="font-medium text-zinc-950 dark:text-zinc-50">
            Poleana
          </span>{" "}
          — a real-time multiplayer game I built end to end and operate in
          production.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Core stack
        </p>
        <ul className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          href="/projects"
          className="flex h-12 items-center justify-center rounded-full bg-zinc-950 px-6 font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-300"
        >
          View my projects
        </Link>
        <Link
          href="/contact"
          className="flex h-12 items-center justify-center rounded-full border border-zinc-200 px-6 font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
