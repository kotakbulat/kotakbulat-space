export interface ProductItem {
  slug: string;
  title: string;
  subtitle: string;
  type: "Starter Kit" | "AI Skill Pack" | "CAD Blueprint" | "Digital Tool";
  priceLabel: string;
  availability: "Free · Open Source" | "In Development";
  summary: string;
  whatsIncluded: string[];
  whoItIsFor: string[];
  ctaLabel: string;
  ctaUrl?: string;
  relatedProjectSlug?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "yt-viral-storyteller-skill",
    title: "YouTube Viral Storyteller Skill & Guides",
    subtitle: "Data-backed script & pacing playbooks from 107 analyzed videos",
    type: "AI Skill Pack",
    priceLabel: "Free",
    availability: "Free · Open Source",
    summary:
      "Quantitative pacing benchmarks, creator style breakdowns (Benjamin, Dani, Michael Reeves), and the packaged yt-viral-storyteller AI skill extracted from an offline + VLM analysis corpus.",
    whatsIncluded: [
      "Full channel comparison guide (Guide.md) covering WPM, cut density, silence ratios, and hook structure",
      "Individual deep-dive playbooks for Benjamin, Dani, and Michael Reeves",
      "Aggregated corpus_summary.json & VLM pattern digests",
      "Ready-to-drop yt-viral-storyteller skill folder for script critique and beat planning",
    ],
    whoItIsFor: [
      "YouTube creators building essay, comedy-tech, or dev-log videos",
      "Video editors benchmarking intro pacing and cut cadence",
      "AI workflow builders looking for structured storytelling prompts",
    ],
    ctaLabel: "Get it on GitHub",
    ctaUrl: "https://github.com/kotakbulat/yt-style-analyzer",
    relatedProjectSlug: "yt-style-analyzer",
  },
  {
    slug: "offline-meme-indexer-kit",
    title: "Offline Bilingual Meme Indexer Kit",
    subtitle: "Local semantic search CLI, script matcher & curated meme seed pack",
    type: "Starter Kit",
    priceLabel: "Free",
    availability: "Free · Open Source",
    summary:
      "Plug-and-play local meme database and web gallery designed for editors working in English and Indonesian — zero cloud APIs required after initial model caching.",
    whatsIncluded: [
      "Complete Python CLI (search, match-script, download, sync-classic, sync-trending)",
      "Curated seed_curated.json starter library with concise usage guides and triggers",
      "Local FastAPI 3-tab web gallery (Search & Gallery, Script Matcher, Add & Sync)",
    ],
    whoItIsFor: [
      "Short-form and long-form video editors who want faster visual gags",
      "Creators mixing Indonesian narration with global meme references",
    ],
    ctaLabel: "Get it on GitHub",
    ctaUrl: "https://github.com/kotakbulat/meme-indexer",
    relatedProjectSlug: "meme-indexer",
  },
  {
    slug: "cnc-bracket-cad-starter",
    title: "Parametric Build123d CNC Bracket Blueprint",
    subtitle: "Version-controlled CAD script with STEP, STL, SVG & section views",
    type: "CAD Blueprint",
    priceLabel: "Free",
    availability: "Free · Open Source",
    summary:
      "A clean reference template for code-first mechanical CAD in Python using build123d, configured for CNC 6061-T6 aluminum with tapped M4×0.7 holes and ISO 273 clearance slots.",
    whatsIncluded: [
      "Cleanly commented mounting_bracket.py with named millimeter design variables",
      "Production-ready STEP model and full/section STL mesh exports",
      "Vector SVG drawing plus multi-view and section render previews",
    ],
    whoItIsFor: [
      "Engineers learning parametric code-CAD with build123d",
      "Makers prototyping brackets and enclosures in aluminum",
    ],
    ctaLabel: "Get it on GitHub",
    ctaUrl: "https://github.com/kotakbulat/mounting-bracket",
    relatedProjectSlug: "mounting-bracket",
  },
  {
    slug: "creator-production-bundle",
    title: "Creator Engineering & AI Workflow Vault",
    subtitle: "Extended templates, prompt systems, and reproducible build guides",
    type: "Digital Tool",
    priceLabel: "Early Access",
    availability: "In Development",
    summary:
      "A curated paid bundle currently being assembled — combining structured Notion/Markdown project templates, automated editing scripts, and end-to-end build walkthroughs from the KotakBulat lab.",
    whatsIncluded: [
      "Reusable documentation & architecture templates for solo builders",
      "Extended creator research datasets and editing beat-sheet frameworks",
      "Checkout link ready for Gumroad / LemonSqueezy / Lynk.id integration",
    ],
    whoItIsFor: [
      "Solo builders and technical creators who want repeatable systems",
      "Teams documenting AI-assisted prototypes and internal tools",
    ],
    ctaLabel: "Coming Soon",
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
