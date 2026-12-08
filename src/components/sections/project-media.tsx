"use client";

import Image from "next/image";
import { m as motion } from "motion/react";
import type { Project } from "@/data/projects";

export function ProjectMedia({ project, priority = false }: { project: Project; priority?: boolean }) {
  return <motion.div layoutId={`project-media-${project.slug}`} className="project-media">
    <Image src={project.image} alt={project.imageAlt} fill priority={priority} sizes="(max-width: 768px) 92vw, 76vw" />
  </motion.div>;
}
