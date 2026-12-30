import { SEO_DATA, BLOG_ARTICLES } from "@/lib/seo";

/** Hand-written blog posts that live under app/blog/<slug>/page.tsx. */
export const STATIC_BLOG_POSTS = [
  {
    slug: "cursive-handwriting-practice-sheets",
    title: "Free Cursive Handwriting Practice Sheets: Daily Practice PDF for All Levels",
    description:
      "Download free printable cursive handwriting practice sheets for beginners to advanced. PDF format, all 26 letters, words and sentences included. Print and start today.",
    readTime: "14 min read",
    category: "Cursive Writing",
  },
  {
    slug: "how-to-improve-handwriting-as-an-adult",
    title: "How to Improve Handwriting as an Adult (7 Techniques That Actually Work)",
    description:
      "Struggling with messy handwriting as an adult? Here are 7 practical techniques for neater handwriting, with free practice sheets and simple daily drills.",
    readTime: "12 min read",
    category: "Handwriting Improvement",
  },
  {
    slug: "how-to-convert-handwriting-to-a-font",
    title: "How to Convert Your Handwriting into a Font (Free and Paid Methods)",
    description:
      "Learn how to convert handwriting to a font for free using Calligraphr, FontForge, or MyScriptFont, plus tips for clean scans and installing your font.",
    readTime: "9 min read",
    category: "Handwriting Fonts",
  },
  {
    slug: "best-handwriting-practice-sheets-for-adults",
    title: "Handwriting Practice Sheets for Adults: Free Printable PDF Worksheets",
    description:
      "Discover the best free handwriting practice sheets for adults, including cursive and print printables, plus how to use them and track your progress.",
    readTime: "10 min read",
    category: "Handwriting Practice",
  },
  {
    slug: "how-to-make-cursive-handwriting-practice-sheets",
    title: "How to Make Cursive Handwriting Practice Sheets (Free Generator)",
    description:
      "Learn how to make cursive handwriting practice sheets by hand or generate them free online, plus a full cursive letter formation guide for beginners.",
    readTime: "8 min read",
    category: "Cursive Writing",
  },
  {
    slug: "handwriting-without-tears-alternatives-free",
    title: "Free Handwriting Without Tears Worksheet Maker (Alternatives)",
    description:
      "Looking for a free Handwriting Without Tears worksheet maker? Generate custom practice sheets and printables for extra at-home practice in seconds.",
    readTime: "8 min read",
    category: "Handwriting for Kids",
  },
  {
    slug: "cursive-tattoo-fonts",
    title: "Cursive Fonts for Tattoos: Preview Your Name in 8 Free Fonts",
    description:
      "Type a name and see it in 8 free cursive fonts, large and small. Which scripts stay readable as tattoos, letter sizes artists suggest, and what each font's licence allows.",
    readTime: "6 min read",
    category: "Handwriting Fonts",
  },
  {
    slug: "cursive-strokes-for-beginners",
    title: "Cursive Strokes for Beginners: The 5 Shapes Behind Every Letter",
    description:
      "Learn the five core cursive strokes before tackling any letter. Understanding upstrokes, downstrokes, ovals, loops, and joins makes the entire cursive alphabet easier to learn.",
    readTime: "9 min read",
    category: "Cursive Writing",
  },
];

export interface SiteIndexEntry {
  href: string;
  title: string;
  description: string;
  section: SiteSection;
}

export type SiteSection =
  | "Main tools"
  | "Worksheet generators"
  | "Paper templates"
  | "Printable planners"
  | "Guides and articles"
  | "Site information";

export const SECTION_ORDER: SiteSection[] = [
  "Main tools",
  "Worksheet generators",
  "Paper templates",
  "Printable planners",
  "Guides and articles",
  "Site information",
];

const EXTRA_TOOLS: SiteIndexEntry[] = [
  {
    href: "/tools/handwriting-practice-sheets",
    title: "Handwriting Practice Sheet Generator",
    description:
      "Generate printable handwriting practice sheets in cursive, print or dotted trace from your own text.",
    section: "Worksheet generators",
  },
  {
    href: "/tools/animated-handwriting-generator",
    title: "Animated Handwriting Generator",
    description: "Turn any text into an animated handwriting GIF or looping video in your browser.",
    section: "Main tools",
  },
];

const NAME_HUB: SiteIndexEntry = {
  href: "/letter-tracing/name",
  title: "Name Tracing Worksheets by Name (A to Z)",
  description: "Ready-made name tracing worksheets for popular names, each with a letter-by-letter writing guide.",
  section: "Worksheet generators",
};

const LEGAL_PAGES: SiteIndexEntry[] = [
  { href: "/privacy-policy", title: "Privacy Policy", description: "How HandwritingMaker handles data, cookies and advertising.", section: "Site information" },
  { href: "/terms", title: "Terms of Use", description: "Terms for using HandwritingMaker and its generated files.", section: "Site information" },
  { href: "/disclaimer", title: "Disclaimer", description: "Limits of the information and tools on this site.", section: "Site information" },
];

function sectionFor(path: string): SiteSection {
  if (path.startsWith("/printables/")) return "Printable planners";
  if (path.startsWith("/notebook-paper/")) return "Paper templates";
  if (path.startsWith("/tools/")) return "Worksheet generators";
  if (path === "/about" || path === "/contact") return "Site information";
  if (path === "/blog" || path === "/resources" || path === "/fonts") return "Guides and articles";
  return "Main tools";
}

/** Strip the " | HandwritingMaker" style suffix from a page title. */
function cleanTitle(t: string): string {
  return t.replace(/\s*[|–—-]+\s*HandwritingMaker\s*$/i, "").replace(/\s{2,}/g, " ").trim();
}

/** Every public page on the site with a title and short description. */
export function getSiteIndex(): SiteIndexEntry[] {
  const pages: SiteIndexEntry[] = Object.entries(SEO_DATA).map(([path, cfg]) => ({
    href: path,
    title: path === "/" ? "Text to Handwriting Worksheet Maker (Home)" : cfg.h1 || cleanTitle(cfg.title),
    description: cfg.description,
    section: sectionFor(path),
  }));

  const staticPosts: SiteIndexEntry[] = STATIC_BLOG_POSTS.map((p) => ({
    href: `/blog/${p.slug}`,
    title: p.title,
    description: p.description,
    section: "Guides and articles",
  }));

  const articles: SiteIndexEntry[] = Object.values(BLOG_ARTICLES).map((a) => ({
    href: `/blog/${a.slug}`,
    title: a.h1 || a.title,
    description: a.description,
    section: "Guides and articles",
  }));

  const seen = new Set<string>();
  return [...pages, NAME_HUB, ...EXTRA_TOOLS, ...staticPosts, ...articles, ...LEGAL_PAGES].filter((e) => {
    if (seen.has(e.href)) return false;
    seen.add(e.href);
    return true;
  });
}

/** Simple keyword search over titles and descriptions. */
export function searchSite(query: string): SiteIndexEntry[] {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z0-9-]/g, ""))
    .filter((t) => t.length > 1);
  if (terms.length === 0) return [];

  const scored = getSiteIndex()
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const desc = entry.description.toLowerCase();
      const href = entry.href.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (title.includes(t)) score += 3;
        if (href.includes(t)) score += 2;
        if (desc.includes(t)) score += 1;
      }
      const allMatch = terms.every((t) => title.includes(t) || desc.includes(t) || href.includes(t));
      return { entry, score, allMatch };
    })
    .filter((r) => r.score > 0);

  // Prefer pages that contain every search word; fall back to partial matches.
  const full = scored.filter((r) => r.allMatch);
  return (full.length > 0 ? full : scored).sort((a, b) => b.score - a.score).map((r) => r.entry);
}
