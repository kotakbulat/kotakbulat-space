"use client";

import { ArrowRight, Search } from "lucide-react";
import { GithubIcon } from "./Icons";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCatalogProps {
  projects: Project[];
  showSearch?: boolean;
}

export function ProjectCatalog({
  projects,
  showSearch = true,
}: ProjectCatalogProps) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = category === "All" || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, category, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["All", ...PROJECT_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or stack..."
              className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-2 pl-10 pr-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink)] focus:outline-none"
            />
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--line)] p-12 text-center">
          <p className="font-display text-lg font-medium text-[var(--ink)]">
            No matching projects
          </p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Try clearing your search term or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ink)]/40"
            >
              <Link href={`/projects/${project.slug}`} className="block overflow-hidden">
                <ProjectVisual project={project} />
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span className="uppercase tracking-[0.12em]">
                    {project.category}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--ink)]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                  {project.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between border-t border-[var(--line)] pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition hover:text-[var(--accent)]"
                    >
                      Read Docs
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition hover:text-[var(--ink)]"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
