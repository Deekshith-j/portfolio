"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m as motion, useSpring } from "motion/react";
import { useState, type PointerEvent } from "react";
import { categories, type Project } from "@/data/projects";
import { spring } from "@/components/motion/primitives";

type Filter = "All" | Project["category"];

export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [preview, setPreview] = useState<Project | null>(null);
  const reduced = useReducedPreference();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const visible = filter === "All" ? projects : projects.filter(project => project.category === filter);

  function move(event: PointerEvent, project: Project) {
    if (reduced || event.pointerType !== "mouse" || !matchMedia("(min-width: 900px) and (hover: hover)").matches) return;
    const left = Math.min(event.clientX + 25, innerWidth - 344);
    const top = Math.max(80, Math.min(event.clientY - 95, innerHeight - 227));
    if (!preview) { x.jump(left); y.jump(top); }
    else { x.set(left); y.set(top); }
    setPreview(project);
  }

  return <>
    <div className="index-filters" aria-label="Filter projects">
      {(["All", ...categories] as const).map(category => <button type="button" key={category} className="button button-outline" aria-pressed={category === filter}
        onClick={() => { setFilter(category); setPreview(null); }}>{category}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} projects shown</p>
    <div className="index-columns mono" aria-hidden><span>Project</span><span>Role / Stack</span><span>Year</span></div>
    <motion.ul layout={!reduced} className="index-list">
      <AnimatePresence initial={false} mode={reduced ? "sync" : "popLayout"}>
        {visible.map(project => <motion.li className="index-row" key={project.slug} layout={!reduced} initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={reduced ? { duration: 0 } : spring}>
          <Link href={`/work/${project.slug}`} onPointerMove={event => move(event, project)} onPointerLeave={() => setPreview(null)} onClick={() => setPreview(null)}>
            <div className="index-title"><span className="mono">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span><h2>{project.title}</h2></div>
            <div className="index-meta"><span>{project.role}</span><span className="mono">{project.tags.join(" / ")}</span></div>
            <span className="mono index-year">{project.year}</span><ArrowUpRight aria-hidden size={24} />
          </Link>
        </motion.li>)}
      </AnimatePresence>
    </motion.ul>
    <AnimatePresence>{preview && <motion.div className="index-preview" aria-hidden style={{ x, y }} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={spring}>
      <Image key={preview.slug} src={preview.image} alt="" fill sizes="320px" />
    </motion.div>}</AnimatePresence>
  </>;
}
