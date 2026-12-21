const origin = process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
export const site = origin ? new URL("/", origin).href : undefined;
export const title =
  "Dependent Care FSA Receipt Scanner & Daycare Checklist | Careplus";
export const description =
  "Scan a daycare receipt on your device or check five dependent care FSA details manually. Find missing service dates and draft a request for a corrected receipt.";
