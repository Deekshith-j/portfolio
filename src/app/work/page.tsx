import type { Metadata } from "next";
import { Footer } from "@/components/sections/footer";
import { WorkIndex } from "@/components/sections/work-index";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Deekshith J’s AI, full-stack, and IoT projects.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <><div className="wrap inner-page">
    <h1>Work<span className="accent">.</span></h1>
    <p className="page-dek">Personal and team projects across AI, full-stack development, and IoT.</p>
    <WorkIndex projects={projects} />
  </div><Footer /></>;
}
