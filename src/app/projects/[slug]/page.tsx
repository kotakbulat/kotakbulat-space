import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Terminal,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Documentation`,
    description: project.summary,
    openGraph: {
      title: `${project.title} · KotakBulat`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const prevProject = PROJECTS[currentIdx - 1];
  const nextProject = PROJECTS[currentIdx + 1];

  return (
    <article className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)]"
      >
        <Link href="/projects" className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
          <ArrowLeft className="h-3.5 w-3.5" />
          Projects
        </Link>
        <span>/</span>
        <span className="text-[var(--ink)]">{project.title}</span>
      </nav>

      {/* Header */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
            <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-[var(--accent)]">
              {project.index} · {project.category}
            </span>
            <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[var(--ink-muted)]">
              {project.status}
            </span>
            <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[var(--ink-muted)]">
              {project.year}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-[var(--cobalt)]">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
            >
              <GithubIcon className="h-4 w-4" />
              View Source on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Metadata Sidebar */}
        <aside className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 lg:col-span-4 lg:self-start">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Project Spec
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                Repository
              </dt>
              <dd className="mt-0.5 font-mono text-xs text-[var(--ink)]">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--accent)]"
                >
                  {project.repoName}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                Runtime Environment
              </dt>
              <dd className="mt-0.5 font-medium text-[var(--ink)]">
                {project.runtime}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                Stack
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Hero Visual */}
      <div className="mt-12 overflow-hidden rounded-3xl border border-[var(--line)]">
        <ProjectVisual project={project} variant="hero" />
      </div>

      {/* Additional CAD gallery if present */}
      {project.images && project.images.length > 1 && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {project.images.slice(1).map((img) => (
            <figure
              key={img.src}
              className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] md:col-span-2"
            >
              <div className="relative aspect-[16/9] max-h-[420px] w-full bg-[#f2f0eb] dark:bg-[#171b22]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="object-contain p-4"
                />
              </div>
              <figcaption className="border-t border-[var(--line)] px-4 py-3 text-xs text-[var(--ink-muted)]">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Documentation Body */}
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                The Problem
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--cobalt)]">
                The Approach
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.approach}
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              Key Capabilities
            </h2>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--ink)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[var(--cobalt)]" />
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                System Architecture
              </h2>
            </div>
            <div className="mt-5 divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              {project.architecture.map((row) => (
                <div
                  key={row.layer}
                  className="grid gap-1 p-5 sm:grid-cols-[200px_1fr] sm:gap-4"
                >
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink)]">
                    {row.layer}
                  </span>
                  <span className="text-sm text-[var(--ink-muted)]">
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-2">
              <Terminal className="h-5 w-5 text-[var(--accent)]" />
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Quick Start (Local)
              </h2>
            </div>
            <div className="mt-5 space-y-4">
              {project.quickStart.map((step) => (
                <CodeBlock
                  key={step.label}
                  label={step.label}
                  command={step.command}
                />
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
              Inspect the Source
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              This project is linked as a GitHub repository rather than deployed
              separately, keeping every build lightweight and reproducible on
              your machine.
            </p>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <GithubIcon className="h-4 w-4" />
              Open GitHub Repo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </div>

      {/* Prev / Next */}
      <nav
        aria-label="Project navigation"
        className="mt-16 grid gap-4 border-t border-[var(--line)] pt-10 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <ArrowLeft className="h-3 w-3" />
              Previous
            </span>
            <p className="mt-1 font-display text-lg font-semibold text-[var(--ink)]">
              {prevProject.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-right transition hover:border-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Next
              <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-1 font-display text-lg font-semibold text-[var(--ink)]">
              {nextProject.title}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
