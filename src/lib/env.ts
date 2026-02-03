/**
 * Environment validation for production.
 * Only NEXT_PUBLIC_* are available in the browser.
 */

const requiredEnv = {
  /** Public site URL (no trailing slash). Used for SEO, sitemap, OG. */
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
} as const;

const defaults = {
  NEXT_PUBLIC_SITE_URL:
    process.env.NODE_ENV === "production"
      ? "https://kariemgerges.github.io/mathIt"
      : "http://localhost:3000",
} as const;

function getEnv(): typeof requiredEnv & { [k: string]: string } {
  const out: Record<string, string> = {};
  for (const key of Object.keys(requiredEnv) as (keyof typeof requiredEnv)[]) {
    const value = process.env[key] ?? defaults[key as keyof typeof defaults];
    if (value == null || value === "") {
      if (process.env.NODE_ENV === "production") {
        console.warn(`[env] Missing ${key}; using default. Set in production.`);
      }
      out[key] = defaults[key as keyof typeof defaults] ?? "";
    } else {
      out[key] = String(value).trim();
    }
  }
  return out as typeof requiredEnv & { [k: string]: string };
}

const env = getEnv();

export const SITE_URL = (env.NEXT_PUBLIC_SITE_URL ?? defaults.NEXT_PUBLIC_SITE_URL).replace(
  /\/$/,
  ""
);

export { env };
