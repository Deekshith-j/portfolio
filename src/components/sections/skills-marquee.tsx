"use client";

import {
  Binary, Bot, Boxes, Flag, LibraryBig, MessageSquareCode, MessagesSquare, Network,
  Pause, Play, ScanLine, Shuffle, Sparkles, SquareTerminal, Users, type LucideIcon,
} from "lucide-react";
import { m as motion, useAnimationFrame, useInView, useMotionValue } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { hats, skillGroups } from "@/data/skills";

const logo = (slug: string) => `/media/tech/${slug}.svg`;
const marks: Record<string, string | LucideIcon> = {
  Python: logo("python"), JavaScript: logo("javascript"), "C++": logo("cplusplus"),
  HTML: logo("html5"), CSS: logo("css"), "React.js": logo("react"),
  "Node.js": logo("nodedotjs"), "Express.js": logo("express"), "REST APIs": Network,
  SQLite: logo("sqlite"), MongoDB: logo("mongodb"), Supabase: logo("supabase"), Firebase: logo("firebase"),
  "Generative AI": Sparkles, "LLM applications": MessageSquareCode, RAG: LibraryBig,
  "AI agents": Bot, "Prompt engineering": SquareTerminal,
  Git: logo("git"), GitHub: "/media/github.svg", Vercel: logo("vercel"), Arduino: logo("arduino"), ESP32: logo("espressif"),
  "Data structures & algorithms (C++)": Binary, "Object-oriented programming": Boxes,
  Communication: MessagesSquare, Leadership: Flag, Teamwork: Users, "Analytical thinking": ScanLine, Adaptability: Shuffle,
};
const skills = [...skillGroups.flatMap(group => group.items), ...hats];

export function SkillsMarquee() {
  const viewport = useRef<HTMLDivElement>(null);
  const lane = useRef<HTMLUListElement>(null);
  const period = useRef(0);
  const inView = useInView(viewport);
  const reduced = useReducedPreference();
  const x = useMotionValue(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const firstLane = lane.current;
    if (!firstLane) return;
    const measure = () => { period.current = firstLane.getBoundingClientRect().width; };
    const observer = new ResizeObserver(measure);
    observer.observe(firstLane);
    measure();
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (!inView || reduced || paused || hovering) return;
    const width = period.current;
    if (width) x.set(-((-x.get() + Math.min(delta, 34) * .064) % width));
  });

  return <div className="skills-marquee" role="group" aria-label="Skills logo marquee">
    <div className="skills-marquee-window" ref={viewport}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovering(true); }} onPointerLeave={() => setHovering(false)}>
      <motion.div className="skills-marquee-track" style={{ x: reduced ? 0 : x }}>
        {(reduced ? [0] : [0, 1]).map(copy => <ul ref={copy === 0 ? lane : undefined} key={copy} aria-hidden={copy === 1} aria-label="Skills">
          {skills.map(name => {
            const Mark = marks[name];
            return <li key={name} title={name}>
              {typeof Mark === "string"
                ? <span className="skill-brand" style={{ "--skill-brand": `url(${Mark})` } as CSSProperties} aria-hidden="true" />
                : <Mark strokeWidth={1.65} aria-hidden="true" />}
              <span className="sr-only">{name}</span>
            </li>;
          })}
        </ul>)}
      </motion.div>
    </div>
    {!reduced && <button type="button" className="skills-marquee-control" aria-label={paused ? "Play skill logos" : "Pause skill logos"} onClick={() => setPaused(value => !value)}>
      {paused ? <Play size={17} aria-hidden /> : <Pause size={17} aria-hidden />}
    </button>}
  </div>;
}
