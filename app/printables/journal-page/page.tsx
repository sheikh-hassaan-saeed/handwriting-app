import type { Metadata } from "next";
import PlatformLayout from "@/components/platform/PlatformLayout";
import PlannerWorkspace from "@/components/generators/PlannerWorkspace";
import { SEO_DATA } from "@/lib/seo";
import { PLANNER_GUIDES } from "@/lib/planner-guides";
import { socialMeta } from "@/lib/social-meta";

const PATH = "/printables/journal-page";
const config = SEO_DATA[PATH];

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH),
  alternates: { canonical: `${PATH}` },
  robots: { index: false, follow: true },
};

export default function JournalPage() {
  return (
    <PlatformLayout path={PATH} config={config} contentMarkdown={PLANNER_GUIDES.journal}>
      <PlannerWorkspace type="journal" />
    </PlatformLayout>
  );
}
