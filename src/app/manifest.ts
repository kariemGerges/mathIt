import type { MetadataRoute } from "next";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";

const baseUrl = SITE_URL.replace(/\/$/, "");

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: baseUrl,
    display: "standalone",
    background_color: "#f0fdf4",
    theme_color: "#059669",
    orientation: "portrait-primary",
    scope: baseUrl,
    lang: "en",
    categories: ["education", "kids"],
    // Add icon-192.png and icon-512.png to /public for PWA icons
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
