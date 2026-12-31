import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CONTENTS } from "@/data/contents";

export const metadata: Metadata = {
  title: "Content",
  description:
    "Engineering breakdowns, architecture notes, and research insights from KotakBulat.",
};

export default function ContentPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Content &amp; Research Notes
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          Breakdowns &amp; Workflows
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
          Deep dives explaining how each system works, lessons from building
          local-first AI tools, and creator pacing research.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {CONTENTS.map((item) => (
          <Link
            key={item.slug}
            href={`/content/${item.slug}`}
            className="group flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 transition hover:border-[var(--ink)]/45"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
              <span className="rounded-full bg-[var(--surface-muted)] px-3 py-0.5 uppercase tracking-wider text-[var(--accent)]">
                {item.tag}
              </span>
              <span>
                {item.date} · {item.readTime}
              </span>
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)]">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {item.excerpt}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs text-[var(--ink)]">
              Read article
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
