import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import SiteFooter from "@/components/SiteFooter";
import SearchForm from "@/components/SearchForm";
import { SITE_URL } from "@/lib/constants";
import { searchSite } from "@/lib/site-index";
import { socialMeta } from "@/lib/social-meta";

export const metadata: Metadata = {
  title: "Search | HandwritingMaker",
  description: "Search HandwritingMaker's free handwriting tools, printable templates and guides.",
  ...socialMeta("Search | HandwritingMaker", "Search HandwritingMaker's free handwriting tools, printable templates and guides.", "/search", "website"),
  alternates: { canonical: `${SITE_URL}/search` },
  // Result pages are thin by nature: keep them out of the index but let crawlers follow links.
  robots: { index: false, follow: true },
};

const POPULAR = [
  { href: "/", label: "Text to handwriting worksheet maker" },
  { href: "/letter-tracing", label: "Letter tracing" },
  { href: "/notebook-paper", label: "Notebook paper" },
  { href: "/cornell-notes", label: "Cornell notes" },
  { href: "/tools/cursive-practice-sheets", label: "Cursive practice sheets" },
  { href: "/blog", label: "All guides" },
];

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const raw = Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q;
  const query = (raw ?? "").slice(0, 100).trim();
  const results = query ? searchSite(query) : [];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <BrandLogo />
          <nav className="hidden sm:flex items-center gap-5 text-sm font-medium">
            <Link href="/" className="text-gray-500 hover:text-indigo-600">Home</Link>
            <Link href="/blog" className="text-gray-500 hover:text-indigo-600">Blog</Link>
            <Link href="/site-map" className="text-gray-500 hover:text-indigo-600">Sitemap</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12 min-h-[60vh]">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Search HandwritingMaker</h1>
        <SearchForm large defaultValue={query} className="mb-8" />

        {query ? (
          <>
            <p className="text-base text-gray-600 mb-6" aria-live="polite">
              {results.length === 0
                ? <>No pages matched <strong>&ldquo;{query}&rdquo;</strong>. Try a shorter or different word.</>
                : <>{results.length} {results.length === 1 ? "page" : "pages"} matched <strong>&ldquo;{query}&rdquo;</strong>.</>}
            </p>
            <ol className="space-y-5">
              {results.map((r) => (
                <li key={r.href} className="border-b border-gray-100 pb-5">
                  <Link href={r.href} className="text-lg font-semibold text-indigo-700 hover:underline">
                    {r.title}
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5">{r.section}</p>
                  <p className="text-base text-gray-600 mt-1 leading-relaxed">{r.description}</p>
                </li>
              ))}
            </ol>
          </>
        ) : null}

        {(!query || results.length === 0) && (
          <section className="mt-8">
            <h2 className="text-lg font-bold text-gray-800 mb-3">Popular pages</h2>
            <ul className="flex flex-wrap gap-2">
              {POPULAR.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="inline-block rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-base text-gray-600 mt-6">
              You can also browse every page on the <Link href="/site-map" className="text-indigo-600 font-semibold hover:underline">site map</Link>.
            </p>
          </section>
        )}
      </main>

      <SiteFooter />
    </>
  );
}
