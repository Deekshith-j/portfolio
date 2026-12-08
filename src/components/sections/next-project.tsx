"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { m as motion } from "motion/react";
import { useState } from "react";
import { ease } from "@/components/motion/primitives";
import type { Project } from "@/data/projects";

export function NextProject({ project }: { project: Project }) {
  const [active, setActive] = useState(false);
  const reduced = useReducedPreference();
  return <Link className="next-project" href={`/work/${project.slug}`} onPointerEnter={event => setActive(event.pointerType === "mouse")} onPointerLeave={() => setActive(false)} onFocus={() => setActive(true)} onBlur={() => setActive(false)}>
    <motion.div aria-hidden className="next-image" initial={false} animate={{ clipPath: active && !reduced ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }} transition={{ duration: reduced ? 0 : .7, ease }}>
      <Image src={project.image} alt="" fill sizes="100vw" />
    </motion.div>
    <div className="wrap next-inner"><div><p className="mono">Next project</p><span>{project.title}</span></div><ArrowRight aria-hidden size={42} strokeWidth={1.5} /></div>
  </Link>;
}
