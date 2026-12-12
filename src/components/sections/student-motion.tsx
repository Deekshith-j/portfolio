"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Box, BrainCircuit, X } from "lucide-react";
import { m as motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { ease, spring } from "@/components/motion/primitives";
import { DMark } from "@/components/ui/d-mark";
import { studentTools } from "@/data/student-tools";
import { playSound } from "@/lib/sound";
import { SkillsMarquee } from "./skills-marquee";

const DStudyScene = dynamic(() => import("@/components/three/d-study-scene"), { ssr: false });

export function HeroStudy() {
  const reduced = useReducedPreference();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const [interactive, setInteractive] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const query = matchMedia("(min-width: 721px) and (pointer: fine)");
    const update = () => {
      setInteractive(query.matches);
      if (!query.matches) { setShowModel(false); setReady(false); }
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function toggleModel() {
    if (showModel) { setShowModel(false); setReady(false); return; }
    const context = document.createElement("canvas").getContext("webgl2");
    if (!context) { setUnavailable(true); return; }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    setShowModel(true);
  }

  return <figure className="student-hero-study" onPointerMove={event => {
    if (reduced || showModel || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * .065);
    y.set((event.clientY - bounds.top - bounds.height / 2) * .065);
  }} onPointerLeave={() => { x.set(0); y.set(0); }}>
    <motion.div className="portrait-plate" data-inspecting={showModel && ready && !reduced}
      initial={reduced ? false : { clipPath: "inset(7% 0 0 0)" }} animate={{ clipPath: "inset(0)" }}
      transition={{ duration: reduced ? 0 : .85, delay: reduced ? 0 : .36, ease }}>
      <DMark className="portrait-watermark" />
      <motion.div className="study-art" style={{ x, y }} animate={{ opacity: showModel && ready && !reduced ? 0 : 1 }}>
        <Image src="/media/deekshith-portrait.webp" alt="Deekshith J" fill priority fetchPriority="high"
          sizes="(max-width: 720px) 92vw, (max-width: 1460px) 46vw, 650px" />
      </motion.div>
      {showModel && !reduced && <div className="study-model" aria-hidden="true"><DStudyScene onReady={() => setReady(true)} /></div>}
    </motion.div>
    {interactive && !reduced && <figcaption className="mono">
      <button type="button" onClick={toggleModel} aria-pressed={showModel} disabled={unavailable}>
        {showModel ? <X size={15} /> : <Box size={15} />}
        {unavailable ? "3D unavailable" : showModel ? ready ? "Close 3D" : "Loading 3D" : "Inspect D in 3D"}
      </button>
    </figcaption>}
  </figure>;
}

function ToolMark({ tool }: { tool: (typeof studentTools)[number] }) {
  if (!tool.logo) return <BrainCircuit className="tool-ai-mark" strokeWidth={1.65} aria-hidden="true" />;
  return <span className="tool-logo" aria-hidden="true" style={{ "--tool-logo": `url(/media/tech/${tool.logo}.svg)` } as CSSProperties} />;
}

const flight = [
  { left: 29, top: 22, x: -160, y: -95, angle: -19 },
  { left: 71, top: 22, x: 150, y: -106, angle: 24 },
  { left: 20, top: 50, x: -190, y: 5, angle: -27 },
  { left: 80, top: 50, x: 168, y: -2, angle: 22 },
  { left: 29, top: 78, x: -155, y: 85, angle: -19 },
  { left: 71, top: 78, x: 148, y: 88, angle: 21 },
  { left: 50, top: 50, x: 0, y: -175, angle: -13 },
];

function ToolFlight({ tool, index, progress }: {
  tool: (typeof studentTools)[number]; index: number; progress: ReturnType<typeof useMotionValue<number>>;
}) {
  const waypoint = flight[index];
  const start = .04 + .112 * index;
  const x = useTransform(progress, [start, start + .15], [`${waypoint.x}%`, "0%"]);
  const y = useTransform(progress, [start, start + .15], [`${waypoint.y}%`, "0%"]);
  const rotate = useTransform(progress, [start, start + .15], [waypoint.angle, 0]);
  const opacity = useTransform(progress, [Math.max(0, start - .1), start + .065], [0, 1]);
  return <div className="tool-slot" style={{ left: `${waypoint.left}%`, top: `${waypoint.top}%` }}>
    <motion.div className="tool-object" data-ai={tool.name === "AI" || undefined} style={{ x, y, rotate, opacity }}>
      <ToolMark tool={tool} /><span>{tool.name}</span>
    </motion.div>
  </div>;
}

function useScrollSound(progress: MotionValue<number>, target: RefObject<HTMLElement | null>, at: number, cue: "toolbox" | "handshake", reduced: boolean) {
  useMotionValueEvent(progress, "change", value => {
    if (reduced || value < at || (progress.getPrevious() ?? value) >= at) return;
    const bounds = target.current?.getBoundingClientRect();
    if (bounds && bounds.bottom > 0 && bounds.top < innerHeight) playSound(cue);
  });
}

export function SkillStack() {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target, offset: ["start 12%", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32 });
  const finished = useMotionValue(1);
  useScrollSound(progress, target, .84, "toolbox", reduced);
  return <section className="student-skills" id="skills" aria-labelledby="student-skills">
    <div className="stack-scroll" ref={target}>
      <div className="stack-pin wrap">
        <div className="stack-heading">
          <h2 id="student-skills">My <br />toolbox<span>.</span></h2>
        </div>
        <div className="stack-diagram" aria-hidden="true">
          <div className="box-case"><div className="box-guides" />
            {studentTools.map((tool, index) => <ToolFlight key={tool.name} tool={tool} index={index} progress={reduced ? finished : progress} />)}
          </div>
        </div>
      </div>
    </div>
    <div className="wrap"><SkillsMarquee /></div>
  </section>;
}

export function Handshake({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target, offset: ["start 76%", "end 91%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 145, damping: 32 });
  const left = useTransform(progress, [0, .67], ["-9%", "5.5%"]);
  const right = useTransform(progress, [0, .67], ["9%", "-5.5%"]);
  const joined = useTransform(progress, [.57, .66], [0, 1]);
  const shake = useTransform(progress, [.66, .75, .83, .93], [0, -7, 4, 0]);
  const separate = useTransform(joined, value => 1 - value);
  const ctaY = useTransform(progress, [.67, .96], [22, 0]);
  const ctaOpacity = useTransform(progress, [.69, .96], [0, 1]);
  useScrollSound(progress, target, .66, "handshake", reduced);
  return <div className="handshake-scene" ref={target}>
    <div className="handshake-stage" role="img" aria-label="Two pencil-drawn hands come together for a handshake">
      {!reduced && <div aria-hidden="true">
        <motion.div className="handshake-layer handshake-left" style={{ x: left, opacity: separate }}>
          <Image src="/media/handshake-left.webp" alt="" fill sizes="(max-width: 720px) 82vw, 820px" />
        </motion.div>
        <motion.div className="handshake-layer handshake-right" style={{ x: right, opacity: separate }}>
          <Image src="/media/handshake-right.webp" alt="" fill sizes="(max-width: 720px) 82vw, 820px" />
        </motion.div>
      </div>}
      <motion.div className="handshake-layer handshake-joined" aria-hidden="true" style={{ opacity: reduced ? 1 : joined, y: reduced ? 0 : shake }}>
        <Image src="/media/handshake-grip.webp" alt="" fill sizes="(max-width: 720px) 82vw, 820px" />
      </motion.div>
    </div>
    <motion.div className="handshake-contact" style={{ y: reduced ? 0 : ctaY, opacity: reduced ? 1 : ctaOpacity }}>{children}</motion.div>
  </div>;
}
