import type { Metadata } from "next";
import { ProjectCatalog } from "@/components/ProjectCatalog";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse documentation, architecture breakdowns, and GitHub source links for all ${PROJECTS.length} KotakBulat engineering projects.`,
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Project Index · {PROJECTS.length} Repositories
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          Projects &amp; Documentation
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
          Each project is documented with its problem statement, technical
          architecture, and local setup instructions, linking directly to its
          public GitHub repository.
        </p>
      </div>

      <ProjectCatalog projects={PROJECTS} />
    </section>
  );
}
