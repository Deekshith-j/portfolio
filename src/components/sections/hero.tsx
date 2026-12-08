"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { site } from "@/data/site";
import { Magnetic, SplitText, ease } from "@/components/motion/primitives";

const verbs = ["Design", "Build", "Ship"];

export function Hero({ sculpture }: { sculpture: ReactNode }) {
  const [role, setRole] = useState(0);
  const reduced = useReducedPreference();
  useEffect(() => {
    if (reduced || matchMedia("(max-width: 768px)").matches) return;
    // Give each phrase a turn, then settle on the core role.
    const timers = verbs.map((_, index) => window.setTimeout(() => setRole((index + 1) % verbs.length), 1600 * (index + 1)));
    return () => timers.forEach(timer => clearTimeout(timer));
  }, [reduced]);

  return <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-masthead">
      <p className="mono chapter"><span>00</span> Signal to Launch</p>
      <h1 id="hero-title"><SplitText text={site.name} /><span className="hero-period" aria-hidden>.</span></h1>
      <div className="hero-byline">
        <p>{site.role}</p>
        <Magnetic><Link className="hero-index-link" href="/work" prefetch={false}>Project index <ArrowUpRight size={17} strokeWidth={1.6} /></Link></Magnetic>
      </div>
    </div>
    <div className="hero-stage">{sculpture}</div>
    <div className="hero-caption mono">
      <Link href="#intro" data-lenis-scroll-to><ArrowDown size={15} strokeWidth={1.5} /> Start the journey</Link>
      <span className="hero-verb" aria-hidden><AnimatePresence mode="wait" initial={false}><motion.span key={role}
        initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
        transition={{ duration: .18, ease }}>{verbs[role]}</motion.span></AnimatePresence> / Selected work & experiments</span>
    </div>
  </section>;
}
