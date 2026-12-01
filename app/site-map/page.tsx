import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/platform/Breadcrumbs";
import SearchForm from "@/components/SearchForm";
import { SITE_URL } from "@/lib/constants";
import { getSiteIndex, SECTION_ORDER } from "@/lib/site-index";
import { socialMeta } from "@/lib/social-meta";

export const metadata: Metadata = {
  title: "Site Map: All Tools, Templates and Guides | HandwritingMaker",
  description:
    "A complete list of HandwritingMaker pages: handwriting and tracing worksheet generators, notebook paper templates, printable planners and guides.",
  ...socialMeta("Site Map: All Tools, Templates and Guides | HandwritingMaker", "A complete list of HandwritingMaker pages: handwriting and tracing worksheet generators, notebook paper templates, printable planners and guides.", "/site-map", "website"),
  alternates: { canonical: `${SITE_URL}/site-map` },
};

export default function SiteMapPage() {
  const entries = getSiteIndex();

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <BrandLogo />
          <SearchForm />
        </div>
      </header>

      <Breadcrumbs items={[{ name: "Site Map", href: "/site-map" }]} />

      <main className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Site Map</h1>
        <p className="text-base text-gray-600 mb-10 max-w-3xl leading-relaxed">
          Every tool, template and guide on HandwritingMaker, grouped by type. Looking for something
          specific? Use the <Link href="/search" className="text-indigo-600 font-semibold hover:underline">site search</Link>.
        </p>

        <div className="grid gap-10 md:grid-cols-2">
          {SECTION_ORDER.map((section) => {
            const items = entries.filter((e) => e.section === section);
            if (items.length === 0) return null;
            return (
              <section key={section}>
                <h2 className="text-xl font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">{section}</h2>
                <ul className="space-y-2">
                  {items.map((e) => (
                    <li key={e.href}>
                      <Link href={e.href} className="text-base text-indigo-700 hover:underline">
                        {e.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
