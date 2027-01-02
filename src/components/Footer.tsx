import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { BrandMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-[var(--line)] bg-[var(--surface)]/90 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-[var(--ink)]"
            >
              <BrandMark />
              <span>{SITE.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              Public documentation hub for software experiments, AI vision
              research, creator workflows, parametric CAD, and digital kits.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 font-mono text-xs text-[var(--ink)] transition hover:border-[var(--ink)]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                {SITE.githubHandle}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Directory
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/projects" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  All Projects ({PROJECTS.length})
                </Link>
              </li>
              <li>
                <Link href="/content" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  Content &amp; Breakdowns
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  Digital Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Featured Repos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/projects/web-daw" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  SONIQ STUDIO
                </Link>
              </li>
              <li>
                <Link href="/projects/lip-reader" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  LipLens Studio
                </Link>
              </li>
              <li>
                <Link href="/projects/quant-backtester" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  QuantForge
                </Link>
              </li>
              <li>
                <Link href="/projects/human-anatomy-3d" className="text-[var(--ink)] hover:text-[var(--accent)]">
                  ANATOMA 3D
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Elsewhere
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  GitHub Repositories
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  Website Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">© 2026 KotakBulat · Built with Next.js &amp; Tailwind CSS.</p>
          <p className="font-mono">
            Source-linked index · Hosted on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
