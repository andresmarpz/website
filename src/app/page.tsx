import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import BlogList from "~/components/blog/blog-list";
import { A_PATH, M_PATH } from "~/components/signature-paths";
import Anchor from "~/components/ui/anchor";

const title = "Andrés Martínez · Software engineer";
const description =
  "I’m a software engineer in Uruguay. I build developer tools at Vizit and work on desktop apps and tools for coding agents.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "https://andrs.me" },
};

const projects = [
  [
    "sandcastle",
    "https://sandcastle.run",
    "Desktop workspaces for coding agents with Git worktrees and built-in terminals.",
  ],
  [
    "sidetab",
    "https://github.com/andresmarpz/sidetab",
    "Use an Android tablet as a second Mac display over Wi-Fi or USB.",
  ],
  [
    "luma",
    "https://github.com/andresmarpz/luma",
    "Live color grading and exposure controls for the Insta360 Link 2C on macOS.",
  ],
  [
    "greyscreen",
    "https://greyscreen.app",
    "Records League of Legends matches so you can replay each death and clip highlights.",
  ],
];

const row = "grid gap-3 md:grid-cols-[8rem_1fr] md:gap-6";

export default function Home() {
  return (
    <main className="mb-16 space-y-12 px-1 text-neutral-400 leading-6 sm:px-0">
      <header className="flex items-center justify-between md:grid md:grid-cols-[8rem_1fr] md:gap-6">
        <Link
          href="/craft/signature"
          aria-label="View my animated signature"
          className="order-last w-16 text-stone-300 transition-colors hover:text-stone-100 md:order-first"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 360 180"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={A_PATH} />
            <path d={M_PATH} />
          </svg>
        </Link>
        <div>
          <h1 className="font-medium text-lg text-stone-100 tracking-tight">
            Andrés Martínez
          </h1>
          <p className="text-[13px]">software engineer · uruguay</p>
        </div>
      </header>
      <section className={row}>
        <h2 className="text-neutral-100">now</h2>
        <div className="space-y-4 text-pretty">
          <p>
            I’m a senior software engineer at{" "}
            <Anchor href="https://www.vizit.com">Vizit</Anchor>. I built our
            public API, developer docs and integrations pages.
          </p>
          <p>
            I’m building a toolkit for the coding agents I use every day. They
            check my open pull requests and update my knowledge base as the code
            changes.
          </p>
        </div>
      </section>
      <section className={row}>
        <h2 className="text-neutral-100">before</h2>
        <div className="space-y-4 text-pretty">
          <p>
            At <Anchor href="https://qubika.com">Qubika</Anchor>, I led the
            build and launch of Income Lab’s Realtime AI Scribe. It turns live
            Zoom meetings into structured financial data for advisors.
          </p>
          <p>
            I started programming at 13. I wrote Minecraft server plugins in
            Java and sold game modes on forums.
          </p>
        </div>
      </section>
      <section className={row}>
        <h2 className="text-neutral-100 md:pt-4">projects</h2>
        <div>
          <ul className="divide-y divide-neutral-800 border-neutral-800 border-y">
            {projects.map(([name, href, summary]) => (
              <li key={name}>
                <a
                  href={href}
                  className="group grid gap-1 py-4 text-pretty sm:grid-cols-[8rem_1fr] sm:gap-4"
                >
                  <span className="flex items-center gap-1 self-start text-stone-300 transition-colors group-hover:text-stone-100">
                    {name}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={14}
                      className="text-neutral-400 group-hover:text-stone-100"
                    />
                  </span>
                  <span className="text-[13px] leading-5 transition-colors group-hover:text-neutral-300">
                    {summary}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px]">
            <Anchor href="https://json.andrs.me">JSON formatter</Anchor> ·{" "}
            <Anchor href="https://sc.andrs.me">salary calculator</Anchor>
          </p>
        </div>
      </section>
      <section className={row}>
        <h2 className="text-neutral-100">
          <Link
            className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            href="/blog"
          >
            writing <span aria-hidden="true">→</span>
          </Link>
        </h2>
        <div className="-my-2">
          <BlogList length={3} />
        </div>
      </section>
      <section className={row}>
        <h2 className="text-neutral-100">contact</h2>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <span className="w-full sm:w-auto">
            <Anchor href="mailto:hello@andrs.me">hello@andrs.me</Anchor>
          </span>
          <Anchor href="https://github.com/andresmarpz">GitHub</Anchor>
          <Anchor href="https://linkedin.com/in/andresmarpz">LinkedIn</Anchor>
          <Anchor href="https://x.com/andresmarpz">X</Anchor>
          <Anchor href="/cv">résumé</Anchor>
        </div>
      </section>
    </main>
  );
}
