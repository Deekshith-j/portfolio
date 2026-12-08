"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import { m as motion, useInView, useScroll, useSpring, useTransform, useMotionValue, useMotionValueEvent, animate } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";

export const ease = [0.76, 0, 0.24, 1] as const;
export const spring = { stiffness: 160, damping: 24 };
export const viewport = { once: true, margin: "-10%" } as const;

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedPreference();
  return <motion.div data-reveal className={className} initial={reduced ? false : { opacity: .8, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} transition={{ duration: .7, ease }}>{children}</motion.div>;
}

export function SplitText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedPreference();
  return <motion.span className={className} initial={reduced ? false : "hidden"} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .075 } } }}>
    <span className="sr-only">{text}</span>
    {text.split(" ").map((word, index) => <span aria-hidden key={index} className="split-word"><motion.span variants={{ hidden: { y: "110%" }, visible: { y: 0, transition: { duration: .85, ease } } }}>{word}</motion.span>{" "}</span>)}
  </motion.span>;
}

export function Magnetic({ children }: { children: ReactNode }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const reduced = useReducedPreference();
  function move(event: PointerEvent<HTMLSpanElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * .24);
    y.set((event.clientY - bounds.top - bounds.height / 2) * .24);
  }
  return <span className="magnet" onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}><motion.span style={{ x, y }}>{children}</motion.span></span>;
}

export function Parallax({ children, distance = 42 }: { children: ReactNode; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [-distance, distance]), spring);
  return <div ref={ref} className="parallax"><motion.div style={{ y: reduced ? 0 : y }}>{children}</motion.div></div>;
}

export function Marquee({ items }: { items: string[] }) {
  const reduced = useReducedPreference();
  const track = useRef<HTMLDivElement>(null);
  const seen = useInView(track, { amount: .5 });
  const [paused, setPaused] = useState(false);
  return <div className="marquee" ref={track} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
    <motion.div className="marquee-track" animate={reduced || paused || !seen ? { x: 0 } : { x: ["0%", "-50%"] }} transition={{ duration: reduced || paused || !seen ? 0 : 4.5, ease: "easeInOut" }}>
    {[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1}>{items.map(item => <span key={item}>{item}</span>)}</div>)}
  </motion.div></div>;
}

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-10%" });
  const reduced = useReducedPreference();
  const current = useMotionValue(0);
  const [count, setCount] = useState(0);
  useMotionValueEvent(current, "change", latest => setCount(Math.round(latest)));
  useEffect(() => {
    if (!seen || reduced) return;
    const controls = animate(current, value, { duration: 1.15, ease });
    return () => controls.stop();
  }, [current, reduced, seen, value]);
  return <span ref={ref}><span className="sr-only">{value}{suffix}</span><span aria-hidden>{reduced ? value : count}{suffix}</span></span>;
}
