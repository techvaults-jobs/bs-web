import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const routes = ["", "/about", "/the-resilient-soul", "/southbridge-consulting", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
