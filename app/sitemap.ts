import { site } from "../lib/site";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return site ? [{ url: site }] : [];
}
