import { ArrowRight, Box } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Digital Products",
  description:
    "Open-source starter kits, AI skill packs, parametric CAD blueprints, and upcoming digital tools from KotakBulat.",
};

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--cobalt)]">
          Digital Shelf
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          Digital Products &amp; Kits
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
          Reusable starter kits, AI storytelling skills, and CAD blueprints
          packaged straight from working projects — plus upcoming studio bundles.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PRODUCTS.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="group flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 transition hover:border-[var(--ink)]/45"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                <Box className="h-3.5 w-3.5 text-[var(--accent)]" />
                {product.type}
              </span>
              <span
                className={
                  product.priceLabel === "Free"
                    ? "rounded-full bg-emerald-500/10 px-3 py-0.5 text-emerald-700 dark:text-emerald-300"
                    : "rounded-full bg-[var(--surface-muted)] px-3 py-0.5 text-[var(--ink-muted)]"
                }
              >
                {product.priceLabel}
              </span>
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
              {product.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-[var(--cobalt)]">
              {product.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {product.summary}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs text-[var(--ink)]">
              View details
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
