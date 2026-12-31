export const SITE = {
  name: "KotakBulat",
  tagline: "Projects, documentation, creator workflows, and digital products.",
  description:
    "An architectural studio and public index for Hoki's open-source engineering projects, technical documentation, research essays, creator workflows, and digital kits.",
  owner: "Hoki (kotakbulat)",
  githubProfile: "https://github.com/kotakbulat",
  githubHandle: "@kotakbulat",
  // Existing interactive playground (my-vercel-hobby-app).
  // After the Option 1 domain swap, update this to "https://lab.kotakbulat.space".
  labUrl: "https://www.kotakbulat.space",
  plannedRootDomain: "https://kotakbulat.space",
  plannedLabDomain: "https://lab.kotakbulat.space",
  youtubeUrl: "https://www.youtube.com/@kotakbulat",
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Content", href: "/content" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
  ],
} as const;
