import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to get in touch with me.",
};

const contactLinks = [
  {
    label: "Email",
    value: "alanuadalupe1665@gmail.com",
    href: "mailto:alanuadalupe1665@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/Alan966",
    href: "https://github.com/Alan966",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/alanguadalupe1",
    href: "https://www.linkedin.com/in/alanguadalupe1/",
  },
  {
    label: "Chess.com",
    value: "chess.com/member/alanguadalupe",
    href: "https://www.chess.com/member/alanguadalupe",
  },
  {
    label: "Goodreads",
    value: "goodreads.com/alan-jair",
    href: "https://www.goodreads.com/user/show/180066254-alan-jair",
  },
];

export default function Contact() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Contact
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Want to work together, or just say hi? The fastest way to reach me is
          by email — I&apos;m also around on these platforms.
        </p>
      </div>

      <ul className="flex flex-col gap-4">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-zinc-200 p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <span className="font-medium text-zinc-950 dark:text-zinc-50">
                {link.label}
              </span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {link.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
