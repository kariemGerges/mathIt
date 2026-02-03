import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Progress",
  description:
    "View your child's math practice progress on this device. No login required. Math IT — kindergarten through 5th grade, aligned with Indiana Math Standards.",
  openGraph: {
    title: `Progress | ${SITE_NAME}`,
    description:
      "View math practice progress on this device. No account required.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ParentDashboardLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
