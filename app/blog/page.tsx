import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/constants";
import { BLOG_ARTICLES } from "@/lib/seo";
import { STATIC_BLOG_POSTS as staticPosts } from "@/lib/site-index";
import { socialMeta } from "@/lib/social-meta";

export const metadata: Metadata = {
  title: "Handwriting Blog  -  Tips, Guides & Resources | HandwritingMaker",
  description:
    "Free handwriting improvement guides, tips, and resources from HandwritingMaker. Learn how to improve your handwriting, practice techniques, and more.",
  ...socialMeta("Handwriting Blog  -  Tips, Guides & Resources | HandwritingMaker", "Free handwriting improvement guides, tips, and resources from HandwritingMaker. Learn how to improve your handwriting, practice techniques, and more.", "/blog", "website"),
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogIndex() {
  // Convert database articles to match post format
  const dynamicPosts = Object.values(BLOG_ARTICLES).map((article) => {
    // Map category ID to readable badge
    const categoriesMap: Record<string, string> = {
      notebook: "Notebook Grids",
      cornell: "Cornell Notes",
      tracing: "Letter Tracing",
      handwriting: "Handwriting Guide",
      calligraphy: "Calligraphy Practice",
      signature: "E-Signature Maker",
      planners: "Printable Planners",
    };

    // Calculate approximate word count read time
    const words = article.contentMarkdown.split(/\s+/).length;
    const readTime = Math.max(1, Math.round(words / 200));

    return {
      slug: article.slug,
      title: article.title,
      description: article.description,
      readTime: `${readTime} min read`,
      category: categoriesMap[article.category] || "General Guide",
    };
  });

  // Combine both sets
  const allPosts = [...staticPosts, ...dynamicPosts];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <BrandLogo />
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="text-gray-500 hover:text-indigo-600">Home</Link>
            <Link href="/blog" className="text-indigo-600 underline underline-offset-4">
              Blog
            </Link>
            <Link
              href="/"
              className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Free Tool →
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Handwriting & Penmanship Resource Blog
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Tips, step-by-step guides, and learning resources to help you improve your penmanship, design grids, and study efficiently.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {allPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-2.5 block">
                  {post.category}
                </span>
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mb-2 leading-snug">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.description}
                </p>
              </div>
              <span className="text-xs text-gray-400 font-medium">{post.readTime}</span>
            </Link>
          ))}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
