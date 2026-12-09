import { Footer } from "@/components/sections/footer";
import { WorkIndex } from "@/components/sections/work-index";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/work", title: "AI, Full-Stack & IoT Projects",
  description: "Explore Deekshith J’s project case studies, including Crystal-Agent, a water quality monitor, an AI scholarship agent, and the JanSeva platform.",
});

export default function WorkPage() {
  return <><div className="wrap inner-page">
    <h1>Work<span className="accent">.</span></h1>
    <p className="page-dek">Personal and team projects across AI, full-stack development, and IoT.</p>
    <WorkIndex projects={projects} />
  </div><Footer /></>;
}
