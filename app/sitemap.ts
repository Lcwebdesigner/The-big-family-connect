import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(pages), "register"].map((p) => ({ url: `${siteUrl}/${p ? p + "/" : ""}` }));
}
