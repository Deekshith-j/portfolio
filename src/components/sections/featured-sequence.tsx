"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, m as motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { ease } from "@/components/motion/primitives";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { playSound } from "@/lib/sound";

function ProjectEntry({ project, index, active, select }: {
  project: Project; index: number; active: boolean; select: (index: number) => void;
}) {
  return <li className="student-project sequence-entry" data-current={active}>
    <Link href={`/work/${project.slug}`} onFocus={() => select(index)} prefetch={false}>
      <div className="sequence-mobile-media">
        <div className="sequence-entry-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 820px) 84vw, 1px" /></div>
        <span className="sequence-year mono">{project.year}</span>
      </div>
      <div className="sequence-entry-body">
        <div><h3>{project.title}</h3><p>{project.summary}</p></div>
        <span className="sequence-arrow"><ArrowUpRight size={23} strokeWidth={1.65} aria-hidden /></span>
      </div>
    </Link>
  </li>;
}

export function FeaturedSequence({ projects }: { projects: Project[] }) {
  const [active, select] = useState(0);
  const listId = useId();
  const list = useRef<HTMLOListElement>(null);
  const reduced = useReducedPreference();
  const { scrollY } = useScroll();
  const project = projects[active];

  function followScroll() {
    if (!list.current || innerWidth <= 820) return;
    const readingLine = innerHeight * .47;
    let nearest = 0;
    let distance = Infinity;
    Array.from(list.current.children).forEach((entry, index) => {
      const { top, height } = entry.getBoundingClientRect();
      const gap = Math.abs(top + height / 2 - readingLine);
      if (gap < distance) { nearest = index; distance = gap; }
    });
    if (nearest !== active) select(nearest);
  }
  useMotionValueEvent(scrollY, "change", followScroll);
  useEffect(() => {
    addEventListener("resize", followScroll);
    return () => removeEventListener("resize", followScroll);
  });

  function followSwipe() {
    const rail = list.current;
    if (!rail || innerWidth > 820) return;
    const start = (rail.firstElementChild as HTMLElement).offsetLeft;
    const visible = Array.from(rail.children).findLastIndex(item => (item as HTMLElement).offsetLeft - start <= rail.scrollLeft + rail.clientWidth * .35);
    if (visible >= 0 && visible !== active) {
      select(visible);
      playSound("card");
    }
  }

  function showProject(index: number) {
    const rail = list.current;
    const item = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !item) return;
    rail.scrollTo({ left: item.offsetLeft - (rail.firstElementChild as HTMLElement).offsetLeft, behavior: reduced ? "instant" : "smooth" });
  }

  return <div className="project-sequence">
    <ol className="sequence-list" id={listId} ref={list} onScroll={followSwipe} data-lenis-prevent-horizontal>
      {projects.map((item, index) => <ProjectEntry key={item.slug} project={item} index={index} active={index === active} select={select} />)}
    </ol>
    <div className="sequence-mobile-controls" role="group" aria-label="Featured project controls">
      <span className="sequence-current mono" aria-live="polite">{String(active + 1).padStart(2, "0")} <span>/ {String(projects.length).padStart(2, "0")}</span></span>
      <span className="sequence-pagination" aria-hidden="true">{projects.map((item, index) => <i key={item.slug} data-current={index === active} />)}</span>
      <div>
        <button type="button" aria-label="Previous featured project" aria-controls={listId} disabled={active === 0} onClick={() => showProject(active - 1)}><ArrowLeft size={19} aria-hidden /></button>
        <button type="button" aria-label="Next featured project" aria-controls={listId} disabled={active === projects.length - 1} onClick={() => showProject(active + 1)}><ArrowRight size={19} aria-hidden /></button>
      </div>
    </div>
    <div className="sequence-preview" data-project={project.slug} aria-hidden>
      <div className="sequence-frame">
        <AnimatePresence initial={false}>
          <motion.div className="sequence-art" key={project.slug}
            initial={reduced ? false : { opacity: 0, y: 22, clipPath: "inset(9% 5% 8% 5%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .56, ease }}>
            <Image src={project.image} alt="" fill sizes="(min-width: 821px) 52vw, 1px" />
          </motion.div>
        </AnimatePresence>
      </div>
      <ul className="sequence-tools" key={project.slug}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </div>
  </div>;
}
