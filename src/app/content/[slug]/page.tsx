import { ArrowLeft, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTENTS, getContentBySlug } from "@/data/contents";
import { getProjectBySlug } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CONTENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getContentBySlug(slug);
  if (!item) return { title: "Article Not Found" };
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default async function ContentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getContentBySlug(slug);
  if (!item) notFound();

  const relatedProject = item.relatedProjectSlug
    ? getProjectBySlug(item.relatedProjectSlug)
    : undefined;

  return (
    <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/content"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Content
      </Link>

      <header className="mt-8 border-b border-[var(--line)] pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
          <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 uppercase tracking-wider text-[var(--accent)]">
            {item.tag}
          </span>
          <span>{item.date}</span>
          <span>·</span>
          <span>{item.readTime}</span>
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          {item.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[var(--ink-muted)]">
          {item.excerpt}
        </p>
      </header>

      <div className="mt-12 space-y-12">
        {item.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              {sec.heading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {sec.bullets && (
              <ul className="mt-5 space-y-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-sm text-[var(--ink)]">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {relatedProject && (
        <aside className="mt-16 flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--cobalt)]">
              Related Project
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink)]">
              {relatedProject.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {relatedProject.subtitle}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href={`/projects/${relatedProject.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)]"
            >
              Docs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={relatedProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2.5 font-mono text-xs text-[var(--ink)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </aside>
      )}
    </article>
  );
}
