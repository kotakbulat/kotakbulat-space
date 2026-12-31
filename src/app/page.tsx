import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  FlaskConical,
  Layers,
  Package,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import Link from "next/link";
import { ProjectCatalog } from "@/components/ProjectCatalog";
import { ProjectVisual } from "@/components/ProjectVisual";
import { CONTENTS } from "@/data/contents";
import { PRODUCTS } from "@/data/products";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="architectural-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            KotakBulat Studio · Public Index
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[var(--ink)] sm:text-6xl lg:text-7xl">
            Engineering builds, creator workflows &amp; digital tools —{" "}
            <span className="text-[var(--accent)]">documented openly.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            Every experiment from the lab — browser studios, local AI vision
            systems, quantitative simulators, parametric CAD blueprints, essays,
            and starter kits — organized in one fast index with direct links to
            every GitHub repository.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--ink)]"
            >
              Browse Products
            </Link>
            <a
              href={SITE.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 font-mono text-xs text-[var(--ink-muted)] transition hover:text-[var(--ink)]"
            >
              <GithubIcon className="h-4 w-4" />
              {SITE.githubHandle}
            </a>
          </div>

          {/* Telemetry strip */}
          <dl className="mt-16 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-4">
            {[
              { icon: Layers, label: "Open-Source Repos", value: `${PROJECTS.length}` },
              { icon: BookOpen, label: "Research Notes", value: `${CONTENTS.length}` },
              { icon: Package, label: "Digital Kits", value: `${PRODUCTS.length}` },
              { icon: FlaskConical, label: "Interactive Lab", value: "Live" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-start gap-3">
                <stat.icon className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-2xl font-semibold text-[var(--ink)]">
                    {stat.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured Works Showcase (editorial rhythm inspired by Imaginative Prompting) */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              Featured Releases
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Flagship Builds
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            View all {PROJECTS.length} repos
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-12">
          {FEATURED_PROJECTS.map((project, idx) => (
            <article
              key={project.slug}
              className="group grid overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] lg:grid-cols-12"
            >
              <Link
                href={`/projects/${project.slug}`}
                className={`block overflow-hidden lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <ProjectVisual project={project} />
              </Link>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)]">{project.index}</span>
                  <span>·</span>
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.status}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--ink)]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--cobalt)]">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
                  >
                    Read Documentation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2.5 font-mono text-xs text-[var(--ink)] transition hover:border-[var(--ink)]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Source
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Complete 12-Project Directory */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-muted)]/45 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--cobalt)]">
                Repository Index
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                All 12 Open-Source Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
                Every project below is documented here and links directly to its
                GitHub repository so you can inspect the source, architecture,
                and local setup instructions.
              </p>
            </div>
          </div>

          <ProjectCatalog projects={PROJECTS} />
        </div>
      </section>

      {/* Contents & Breakdowns */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              Writing &amp; Research
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Content &amp; Breakdowns
            </h2>
          </div>
          <Link
            href="/content"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            All articles
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CONTENTS.map((item) => (
            <Link
              key={item.slug}
              href={`/content/${item.slug}`}
              className="group flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--ink)]/45"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
                <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 uppercase tracking-wider text-[var(--accent)]">
                  {item.tag}
                </span>
                <span>
                  {item.date} · {item.readTime}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs text-[var(--ink)]">
                Read breakdown
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Digital Products */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--cobalt)]">
              Digital Shelf
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Digital Products &amp; Kits
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            View shelf
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[var(--ink)]/45"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                  <Box className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {product.type}
                </span>
                <span
                  className={
                    product.priceLabel === "Free"
                      ? "rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300"
                      : "rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[var(--ink-muted)]"
                  }
                >
                  {product.priceLabel}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
                {product.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {product.subtitle}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs text-[var(--ink)]">
                {product.availability === "In Development" ? "Preview slot" : "Inspect kit"}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Playground Callout */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[#101419] px-7 py-12 text-[#f2efe9] sm:px-12 sm:py-16">
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f06440]">
                <FlaskConical className="h-3.5 w-3.5" />
                Live Browser Playground
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Looking for the interactive React &amp; Three.js demos?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                The original 6 interactive mini-projects (Counter, Mock Feeds,
                Modular Dashboard, Voucher Generator, Affiliation Flow, and
                Animation Showcase) remain live inside the dedicated playground
                app.
              </p>
            </div>
            <a
              href={SITE.labUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f06440] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e05531]"
            >
              Open Interactive Lab
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
