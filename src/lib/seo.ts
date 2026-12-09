import type { Metadata } from "next";
import { site, siteUrl } from "@/data/site";

export const siteTitle = `${site.name} | AI & Full-Stack Developer`;
export const siteDescription = "Deekshith J is an AI and full-stack developer and B.Tech student. Explore his multilingual AI assistants, IoT dashboard, project case studies, and certificates.";
export const defaultShareImage = "/opengraph-image";
export const isPreview = process.env.VERCEL_ENV === "preview";

export function canonical(path: string) {
  return new URL(path, siteUrl).href;
}

export function pageMetadata({ path, title = siteTitle, description = siteDescription, type = "website", image = defaultShareImage }: {
  path: string;
  title?: string;
  description?: string;
  type?: "website" | "profile";
  image?: string;
}): Metadata {
  const pageTitle = path === "/" ? title : `${title} | ${site.name}`;
  const images = [{ url: canonical(image), width: 1200, height: 630, alt: pageTitle }];
  return {
    title: pageTitle,
    description,
    alternates: { canonical: canonical(path) },
    robots: isPreview ? { index: false, follow: true } : {
      index: true, follow: true, googleBot: { "max-image-preview": "large" },
    },
    openGraph: { type, title: pageTitle, description, url: canonical(path), siteName: site.name, locale: "en_IN", images },
    twitter: { card: "summary_large_image", title: pageTitle, description, images },
  };
}

export const websiteId = canonical("/#website");
export const personId = canonical("/about#deekshith-j");

export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: site.githubUsername,
  url: canonical("/about"),
  image: canonical("/media/deekshith-portrait.webp"),
  description: site.bio,
  jobTitle: site.role,
  sameAs: Object.values(site.socials),
};
