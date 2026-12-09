import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/sections/footer";
import { ProjectMedia } from "@/components/sections/project-media";
import { NextProject } from "@/components/sections/next-project";
import { Reveal } from "@/components/motion/primitives";
import { getProject, projects } from "@/data/projects";
import { JsonLd } from "@/components/seo/json-ld";
import { canonical, pageMetadata, personId } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const path = `/work/${project.slug}`;
  return pageMetadata({ path, title: project.title, description: project.summary, image: `${path}/opengraph-image` });
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const sections = [["Problem", project.problem], ["Built", project.built], ["Outcome", project.outcome]];
  const url = canonical(`/work/${project.slug}`);

  return <>
    <JsonLd data={{ "@graph": [
      { "@type": "CreativeWork", "@id": `${url}#project`, url, name: project.title, description: project.summary,
        image: canonical(`/work/${project.slug}/opengraph-image`), author: { "@id": personId } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonical("/") },
        { "@type": "ListItem", position: 2, name: "Work", item: canonical("/work") },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ] },
    ] }} />
    <article className="wrap inner-page case-study">
      <Link href="/work" className="back-link mono"><ArrowLeft size={15} /> All work</Link>
      <h1>{project.title}</h1><p className="page-dek">{project.summary}</p>
      <div className="case-meta mono"><span>{project.year}</span><span>{project.role}</span><span>{project.category}</span></div>
      <ProjectMedia project={project} priority />
      <div className="case-blocks">{sections.map(([title, copy], i) => <section className="case-block" key={title}>
        <span className="mono" aria-hidden>0{i + 1}</span><h2>{title}</h2><Reveal><p>{copy}</p></Reveal>
      </section>)}</div>
      <ul className="tags" aria-label="Technology stack">{project.tags.map(tag => <li className="mono" key={tag}>{tag}</li>)}</ul>
      {project.links.length > 0 && <ul className="tags" aria-label="Project links">{project.links.map(link => <li key={link.url}><a href={link.url}>{link.label} <ArrowUpRight size={15} /></a></li>)}</ul>}
    </article>
    <NextProject project={next} /><Footer />
  </>;
}
