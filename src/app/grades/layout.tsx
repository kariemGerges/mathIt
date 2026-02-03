import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Choose a Grade",
  description:
    "Select a grade from kindergarten through 5th grade to see math topics and games. Math IT aligns with Indiana Math Standards. Free, no account required.",
  openGraph: {
    title: `Choose a Grade | ${SITE_NAME}`,
    description:
      "Select a grade from kindergarten through 5th grade to see math topics and games. Aligned with Indiana Math Standards.",
  },
};

export default function GradesLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
