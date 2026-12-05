import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...services.map((s) => `/services/${s.slug}`), "/privacy"].map((path) => ({ url: `${site.url}${path}` }));
}
