import { ArrowUpRight, FlaskConical } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About KotakBulat — Hoki's engineering lab, documentation hub, and digital product studio.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
        About the Studio
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
        Square structure. Round curiosity.
      </h1>
      <p className="mt-6 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
        <strong>KotakBulat</strong> is the central home for my software
        experiments, AI research prototypes, creator production workflows,
        parametric hardware blueprints, and digital starter kits. Instead of
        leaving projects buried inside scattered folders, every build gets clean
        documentation here and links straight to its GitHub repository.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {[
          {
            title: "AI & Local Vision",
            desc: "Visual speech recognition, reverse image & face clustering, and offline GPU transcription built with ONNX, PyTorch, MediaPipe, and faster-whisper.",
          },
          {
            title: "Creative Browser Studios",
            desc: "Zero-install Web Audio DAWs, Canvas NLE video editors, and interactive 3D anatomy & physics laboratories.",
          },
          {
            title: "Creator Tooling & Research",
            desc: "Offline meme indexing, automated yt-dlp pipelines, and VLM-backed analysis across 100+ YouTube videos.",
          },
          {
            title: "Quant & Parametric CAD",
            desc: "Browser-based strategy backtesters, Monte Carlo risk simulators, and code-first mechanical CAD in Python with build123d.",
          },
        ].map((area) => (
          <div
            key={area.title}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
          >
            <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
              {area.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              {area.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <a
          href={SITE.githubProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--bg)]"
        >
          <GithubIcon className="h-4 w-4" />
          GitHub ({SITE.githubHandle})
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href={SITE.labUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
        >
          <FlaskConical className="h-4 w-4 text-[var(--accent)]" />
          Interactive Lab
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
        >
          Browse Projects
        </Link>
      </div>
    </section>
  );
}
