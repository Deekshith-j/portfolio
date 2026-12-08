"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import { m as motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { timeline } from "@/data/timeline";
import { Reveal, spring } from "@/components/motion/primitives";

export function TimelineLog() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 83%", "end 65%"] });
  const progress = useSpring(scrollYProgress, spring);
  const reduced = useReducedPreference();
  return <ol className="timeline" ref={ref}>
    <motion.li className="timeline-line" aria-hidden style={{ scaleY: reduced ? 1 : progress }} />
    {timeline.map(item => <li key={item.title} className="timeline-item"><Reveal><p className="mono"><span className={item.current ? "current-position" : undefined}>{item.date}</span></p><h3>{item.title}</h3><p>{item.organization}</p></Reveal></li>)}
  </ol>;
}
