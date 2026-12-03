// Google Tag Manager containers, all sharing one dataLayer.
// Override with NEXT_PUBLIC_GTM_IDS="GTM-AAA,GTM-BBB" if they ever change.
export const GTM_IDS: string[] = (process.env.NEXT_PUBLIC_GTM_IDS || "GTM-WPG6ZD5J,GTM-WJ9SXVBF")
  .split(",")
  .map((id) => id.trim())
  .filter((id) => /^GTM-[A-Z0-9]+$/.test(id));

// Skip Vercel preview/dev deployments so test traffic doesn't pollute reports.
export const ANALYTICS_ENABLED =
  process.env.NODE_ENV === "production" &&
  process.env.VERCEL_ENV !== "preview" &&
  process.env.VERCEL_ENV !== "development";
