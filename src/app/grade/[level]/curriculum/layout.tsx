import type { Metadata } from "next";
import { GRADES } from "@/lib/constants";
import { SITE_NAME } from "@/lib/seo";

type Props = { params: Promise<{ level: string }>; children: React.ReactNode };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level } = await params;
  const grade = GRADES.find((g) => g.slug === level);
  const title = grade
    ? `${grade.label} — Curriculum | ${SITE_NAME}`
    : `Curriculum | ${SITE_NAME}`;
  const description =
    grade
      ? `Full Indiana Mathematics curriculum for ${grade.label}: domains, skill areas, and learning objectives with standard codes.`
      : "Curriculum index for this grade.";

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default function CurriculumLayout({ children }: { children: React.ReactNode }) {
  return children;
}
