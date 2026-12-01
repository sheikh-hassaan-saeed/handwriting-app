import type { Metadata } from "next";
import PlatformLayout from "@/components/platform/PlatformLayout";
import PlannerWorkspace from "@/components/generators/PlannerWorkspace";
import { SEO_DATA } from "@/lib/seo";
import { socialMeta } from "@/lib/social-meta";

const PATH = "/printables/weekly-planner";
const config = SEO_DATA[PATH];

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH),
  alternates: { canonical: `${PATH}` },
  robots: { index: false, follow: true },
};

export default function WeeklyPlannerPage() {
  return (
    <PlatformLayout path={PATH} config={config}>
      <PlannerWorkspace type="weekly" />
    </PlatformLayout>
  );
}
