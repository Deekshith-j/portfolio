import { projects } from "@/data/projects";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  const paths = ["/", "/work", "/about", "/certificates", ...projects.map(project => `/work/${project.slug}`)];
  const entries = paths.map(path => {
    const location = new URL(path, siteUrl).href
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
    return `  <url><loc>${location}</loc></url>`;
  });

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/css" href="/sitemap.css"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n"), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
