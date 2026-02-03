import type { Metadata } from "next";
import { GRADES } from "@/lib/constants";
import { SITE_NAME } from "@/lib/seo";

type Props = { params: Promise<{ level: string }>; children: React.ReactNode };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level } = await params;
  const grade = GRADES.find((g) => g.slug === level);
  const title = grade
    ? `${grade.label} | ${SITE_NAME}`
    : `Grade | ${SITE_NAME}`;
  const description =
    grade?.description ||
    `Math practice for ${grade?.label ?? "this grade"} — aligned with Indiana Math Standards. Games and curriculum. Free, no account required.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
}

export default function GradeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
