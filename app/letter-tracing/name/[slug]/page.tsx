import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlatformLayout from "@/components/platform/PlatformLayout";
import LetterTracingGenerator from "@/components/LetterTracingGenerator";
import { BABY_NAMES } from "@/lib/names";
import { nameArticle, nameConfig, nameFromSlug, namePath, nameSlug } from "@/lib/name-pages";
import { socialMeta } from "@/lib/social-meta";
import { SITE_URL } from "@/lib/constants";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BABY_NAMES.map((name) => ({ slug: nameSlug(name) }));
}

export function generateMetadata({ params }: Props): Metadata {
  const name = nameFromSlug(params.slug);
  if (!name) return {};
  const config = nameConfig(name);
  const path = namePath(name);
  return {
    title: config.title,
    description: config.description,
    ...socialMeta(config.title, config.description, path),
    alternates: { canonical: `${SITE_URL}${path}` },
  };
}

export default function NameTracingPage({ params }: Props) {
  const name = nameFromSlug(params.slug);
  if (!name) notFound();
  return (
    <PlatformLayout path={namePath(name)} config={nameConfig(name)} contentMarkdown={nameArticle(name)}>
      <LetterTracingGenerator defaultName={name} />
    </PlatformLayout>
  );
}
