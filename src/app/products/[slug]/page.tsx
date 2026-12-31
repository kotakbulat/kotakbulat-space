import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS } from "@/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.title,
    description: product.summary,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Digital Products
      </Link>

      <header className="mt-8 border-b border-[var(--line)] pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
          <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-[var(--accent)]">
            {product.type}
          </span>
          <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[var(--ink-muted)]">
            {product.availability}
          </span>
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          {product.title}
        </h1>
        <p className="mt-3 text-lg font-medium text-[var(--cobalt)]">
          {product.subtitle}
        </p>
        <p className="mt-5 text-base leading-relaxed text-[var(--ink-muted)]">
          {product.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {product.ctaUrl ? (
            <a
              href={product.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
            >
              {product.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-6 py-3 text-sm font-medium text-[var(--ink-muted)]">
              <Clock className="h-4 w-4" />
              {product.ctaLabel}
            </span>
          )}

          {product.relatedProjectSlug && (
            <Link
              href={`/projects/${product.relatedProjectSlug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
            >
              Read Project Docs
            </Link>
          )}
        </div>
      </header>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            What&apos;s Included
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--ink)]">
            {product.whatsIncluded.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--cobalt)]">
            Built For
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--ink-muted)]">
            {product.whoItIsFor.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
