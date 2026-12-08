"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, AudioLines, Braces, ChartNoAxesCombined, Command, Compass, Cpu, Layers3, Orbit, Radio, Rocket, Terminal } from "lucide-react";
import { m as motion, useScroll, useSpring, useTransform, type PanInfo } from "motion/react";
import { projects, type Project } from "@/data/projects";
import { hats } from "@/data/skills";
import { site } from "@/data/site";
import { Magnetic, Marquee, Reveal, ease, spring, viewport } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { ProjectMedia } from "./project-media";

const intro = "I build tools for finding answers, reading systems, and making decisions with the evidence in view.";
const words = intro.split(" ");

function Word({ word, index, progress }: { word: string; index: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const start = index / words.length * .8;
  const opacity = useTransform(progress, [start, start + .15], [.73, 1]);
  return <motion.span style={{ opacity }} aria-hidden>{word}{" "}</motion.span>;
}

export function Intro() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "center 47%"] });
  return <section ref={ref} className="wrap section editorial-grid" id="intro">
    <p className="mono chapter">01 / Introduction</p>
    <h2 className="intro-title">{reduced ? intro : <><span className="sr-only">{intro}</span>{words.map((word, index) => <Word key={index} word={word} index={index} progress={scrollYProgress} />)}</>}</h2>
    <div className="hats"><span className="mono">Many hats</span><Marquee items={hats} /></div>
  </section>;
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 22%"] });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [.94, 1]), spring);
  return <article ref={ref} className="featured-card" style={{ "--stack-offset": `${index * 11}px` } as CSSProperties}>
    <motion.div style={{ scale: reduced ? 1 : scale }}>
      <Link href={`/work/${project.slug}`} className="featured-link" prefetch={false} onPointerEnter={event => setHover(event.pointerType === "mouse")} onPointerLeave={() => setHover(false)}>
        <motion.div className="featured-image" animate={{ clipPath: hover && !reduced ? "inset(0% 0%)" : "inset(0% 1.2%)" }} transition={{ duration: .55, ease }}><ProjectMedia project={project} /></motion.div>
        <div className="featured-caption"><span className="mono">0{index + 1}</span><h3>{project.title}</h3><span className="featured-tags mono">{project.tags.join(" / ")}</span><ArrowUpRight aria-hidden size={24} /></div>
      </Link>
    </motion.div>
  </article>;
}

export function Featured() {
  return <section className="wrap section" id="work">
    <p className="mono chapter">02 / Projects</p><Reveal><h2>Selected work<span className="accent">.</span></h2></Reveal>
    <div className="featured-shell">
      <aside className="featured-side"><p>Applied AI, product engineering, and creative tools.</p><Link href="/work">All six projects <ArrowUpRight size={16} /></Link></aside>
      <div className="featured-stack">{projects.filter(project => project.featured).map((project, index) => <FeaturedCard key={project.slug} project={project} index={index} />)}</div>
    </div>
  </section>;
}

const process = [
  { name: "Listen", copy: "Talk to the people dealing with the problem. Write down what a useful change would look like.", icon: AudioLines, screen: ["What takes the longest today?", "Where do you lose context?", "What would make this easier?"], type: "Discovery notes" },
  { name: "Think", copy: "Turn the constraints into a few options. Sketch the riskiest assumption first.", icon: Layers3, screen: ["User intent", "Action", "Feedback"], type: "Interaction map" },
  { name: "Build", copy: "Make a thin working slice. Test it with real inputs and use what breaks to decide what to build next.", icon: Terminal, screen: ["const input = parse(request);", "const result = await run(input);", "return respond(result);"], type: "Prototype" },
  { name: "Ship", copy: "Put it in people’s hands with a clear rollout path, useful logs, and an easy way back.", icon: Rocket, screen: ["Checks passed", "Preview reviewed", "Release promoted"], type: "Release checklist" },
  { name: "Measure", copy: "Look at the numbers, talk to users, and fold the results into the next release.", icon: ChartNoAxesCombined, screen: ["Task completion", "Response time", "Return visits"], type: "Post-launch review" },
];

export function Process() {
  const reduced = useReducedPreference();
  return <section className="wrap section" id="process">
    <p className="mono chapter">03 / Process</p><Reveal><h2>How I build<span className="accent">.</span></h2></Reveal>
    <div className="process-stack">{process.map(({ name, copy, icon: Icon, screen, type }, index) => <article className="process-step" key={name}>
      <div className="process-pin">
        <Reveal className="process-copy"><p className="mono">STAGE 0{index + 1}</p><h3>{name}</h3><p>{copy}</p></Reveal>
        <motion.div className="process-screen" initial={reduced ? false : "hidden"} whileInView="visible" viewport={viewport} variants={{ hidden: { y: 36 }, visible: { opacity: 1, y: 0, transition: { staggerChildren: .11, duration: .65, ease } } }}>
          <div className="process-bar mono"><Icon size={17} /> {type}</div>
          <div className="process-lines">{screen.map((line, lineIndex) => <motion.div className={`mono process-${name.toLowerCase()}`} key={line} variants={{ hidden: { x: -10 }, visible: { opacity: 1, x: 0 } }}>
            {name === "Measure" ? <><span>{line}</span><motion.i aria-hidden variants={{ hidden: { scaleX: 0 }, visible: { scaleX: [0.8, 0.62, 0.91][lineIndex] } }} /></> : <>
              <span><b>0{lineIndex + 1}</b> {line}</span>{name === "Think" && lineIndex < 2 && <ArrowRight size={14} aria-hidden />}
            </>}
          </motion.div>)}</div>
        </motion.div>
      </div>
    </article>)}</div>
  </section>;
}

const objects = [
  { title: "TypeScript", icon: Braces, x: 12, y: 17, angle: -9 },
  { title: "Applied AI", icon: Cpu, x: 48, y: 10, angle: 8 },
  { title: "Prototyping", icon: Compass, x: 75, y: 29, angle: -5 },
  { title: "WebGL", icon: Orbit, x: 32, y: 39, angle: -12 },
  { title: "Systems", icon: Command, x: 66, y: 56, angle: 12 },
  { title: "Open source", icon: Terminal, x: 9, y: 67, angle: 5 },
  { title: "Radio", icon: Radio, x: 43, y: 75, angle: -6 },
];

export function Playground() {
  const desk = useRef<HTMLDivElement>(null);
  const reduced = useReducedPreference();
  const [front, setFront] = useState(-1);
  const [offsets, setOffsets] = useState<Record<number, { x: number; y: number }>>({});
  function moveSticker(index: number, el: HTMLButtonElement, dx: number, dy: number) {
    const surface = desk.current;
    if (!surface) return;
    const base = offsets[index] ?? { x: 0, y: 0 };
    const left = el.offsetLeft;
    const top = el.offsetTop;
    const limit = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
    setOffsets(previous => ({ ...previous, [index]: { x: limit(base.x + dx, -left, surface.clientWidth - left - el.offsetWidth), y: limit(base.y + dy, -top, surface.clientHeight - top - el.offsetHeight) } }));
  }
  return <section className="wrap section" id="playground">
    <p className="mono chapter">05 / Playground</p><Reveal><h2>The playground<span className="accent">.</span></h2></Reveal>
    <div className="desk-toolbar"><p>Drag a sticker, or focus it and use the arrow keys.</p><button className="button button-outline" type="button" onClick={() => { setOffsets({}); setFront(-1); }}>Reset desk</button></div>
    <div className="desk" ref={desk}>{objects.map(({ title, icon: Icon, x, y, angle }, index) => <motion.button
      key={title} type="button" className="sticker" style={{ left: `${x}%`, top: `${y}%`, zIndex: front === index ? 2 : 1 }}
      initial={false} animate={{ rotate: reduced ? 0 : angle, x: offsets[index]?.x ?? 0, y: offsets[index]?.y ?? 0 }} transition={reduced ? { duration: 0 } : spring}
      drag dragConstraints={desk} dragElastic={reduced ? 0 : .12} dragMomentum={false}
      whileDrag={reduced ? undefined : { scale: 1.09, rotate: 0 }}
      onPointerDown={() => setFront(index)} onDragEnd={(event, info: PanInfo) => {
        const button = event.target instanceof Element && event.target.closest("button");
        if (button) moveSticker(index, button, info.offset.x, info.offset.y);
      }}
      onKeyDown={event => {
        const directions: Record<string, [number, number]> = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
        const direction = directions[event.key];
        if (!direction) return;
        event.preventDefault();
        moveSticker(index, event.currentTarget, ...direction);
        setFront(index);
      }}><Icon aria-hidden size={24} strokeWidth={1.5} /><span>{title}</span></motion.button>)}</div>
  </section>;
}

export function Closing() {
  return <section className="closing" id="launch"><div className="wrap section">
    <p className="mono chapter">06 / Contact</p><Reveal><h2>Let’s build<br />something next<span className="accent">.</span></h2></Reveal>
    <div className="section-action"><Magnetic><Button asChild><a href={`mailto:${site.email}`}>Send a signal <ArrowUpRight size={18} /></a></Button></Magnetic></div>
  </div></section>;
}
