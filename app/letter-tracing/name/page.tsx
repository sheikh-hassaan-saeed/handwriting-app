import type { Metadata } from "next";
import Link from "next/link";
import PlatformLayout from "@/components/platform/PlatformLayout";
import { AUTHOR_INFO, type SEOPageConfig } from "@/lib/seo";
import { BABY_NAMES } from "@/lib/names";
import { namePath, NAME_PAGE_LAST_UPDATED } from "@/lib/name-pages";
import { socialMeta } from "@/lib/social-meta";
import { SITE_URL } from "@/lib/constants";

const PATH = "/letter-tracing/name";

const config: SEOPageConfig = {
  title: "Name Tracing Worksheets by Name (A to Z) | HandwritingMaker",
  description: `Free printable name tracing worksheets for ${BABY_NAMES.length} popular names, each with a letter-by-letter writing guide. Or make one for any name.`,
  h1: "Name Tracing Worksheets by Name",
  intro:
    "Pick a name below for a ready-made tracing worksheet with a letter-by-letter guide to writing that name. If the name you need is not listed, the name tracing worksheet generator makes a sheet for any name in seconds.",
  conclusion:
    "Every name page uses the same free tracing tool, so you can still change the rows, letter style and paper size before you print.",
  lastUpdated: NAME_PAGE_LAST_UPDATED,
  author: AUTHOR_INFO,
  faqs: [
    {
      q: "What if my child's name is not on the list?",
      a: "Use the name tracing worksheet generator and type any name, including nicknames and last names. It builds the same kind of sheet.",
    },
    {
      q: "Are the name tracing worksheets free?",
      a: "Yes. Every sheet is free to download and print, with no signup and no watermark.",
    },
  ],
  relatedTools: [
    { name: "Name Tracing Worksheets (any name)", href: "/tools/name-tracing-generator" },
    { name: "Letter Tracing Worksheets", href: "/letter-tracing" },
  ],
  relatedArticles: [
    { name: "How to Teach a Child to Write Their Name", href: "/blog/how-to-teach-a-child-to-write-their-name" },
  ],
  breadcrumbs: [
    { name: "Letter Tracing", href: "/letter-tracing" },
    { name: "Names", href: PATH },
  ],
};

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH),
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

export default function NameIndexPage() {
  const sorted = [...BABY_NAMES].sort((a, b) => a.localeCompare(b));
  const groups: Record<string, string[]> = {};
  for (const n of sorted) {
    (groups[n[0]] ||= []).push(n);
  }

  return (
    <PlatformLayout path={PATH} config={config}>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <p className="text-base text-gray-600 mb-6">
          Name not listed?{" "}
          <Link href="/tools/name-tracing-generator" className="text-indigo-600 font-semibold hover:underline">
            Make a name tracing worksheet for any name
          </Link>
          .
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groups).map(([letter, names]) => (
            <section key={letter}>
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-1 mb-2">{letter}</h2>
              <ul className="space-y-1">
                {names.map((n) => (
                  <li key={n}>
                    <Link href={namePath(n)} className="text-base text-indigo-700 hover:underline">
                      {n} tracing worksheet
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </PlatformLayout>
  );
}
