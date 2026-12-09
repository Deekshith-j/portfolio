import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work", "/about", "/certificates", ...projects.map(project => `/work/${project.slug}`)]
    .map(path => ({ url: new URL(path, siteUrl).href }));
}
