/**
 * SEO and visibility config for Math IT.
 * SITE_URL comes from env (NEXT_PUBLIC_SITE_URL). Set in production.
 */

import { SITE_URL as ENV_SITE_URL } from "./env";

export const SITE_URL = ENV_SITE_URL;
export const SITE_NAME = "Math IT";
export const SITE_DESCRIPTION =
  "Math learning for kindergarten through 5th grade, aligned with Indiana Math Standards. Games and practice for addition, subtraction, place value, time, and money. Free, no account required.";
export const SITE_KEYWORDS = [
  "math for kids",
  "kindergarten math",
  "elementary math",
  "Indiana math standards",
  "K-5 math",
  "math games",
  "learn math",
  "math practice",
  "grade 1 math",
  "homeschool math",
];
export const TWITTER_HANDLE = "@kariemgerges";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
