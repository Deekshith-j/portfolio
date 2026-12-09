import { notFound } from "next/navigation";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { shareImageSize, socialImage } from "@/lib/social-image";

export const size = shareImageSize;
export const contentType = "image/png";

export default async function ProjectSocialImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return socialImage(project.title, `${project.category} · ${site.name}`);
}
