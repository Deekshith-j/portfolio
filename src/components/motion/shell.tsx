"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import { usePathname } from "next/navigation";
import ReactLenis from "lenis/react";
import { animate, AnimatePresence, LayoutGroup, LazyMotion, MotionConfig, m as motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ease } from "./primitives";
import { Navigation } from "./navigation";
import { site } from "@/data/site";
import { DMark } from "@/components/ui/d-mark";

const loadMotion = () => import("./features").then(module => module.features);

function Preloader() {
  const reduced = useReducedPreference();
  const [visible, setVisible] = useState(false);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const skip = "(prefers-reduced-motion: reduce)";
    if (reduced || matchMedia(skip).matches || sessionStorage.getItem("deekshith-intro-seen")) return;
    setVisible(true);
  }, [reduced]);

  useEffect(() => {
    if (!visible || reduced) return;
    const controls = animate(0, 100, {
      duration: .58,
      ease: "linear",
      onUpdate: value => { if (counter.current) counter.current.textContent = `${String(Math.floor(value)).padStart(2, "0")}%`; },
      onComplete: () => {
        sessionStorage.setItem("deekshith-intro-seen", "1");
        setVisible(false);
      },
    });
    return () => controls.stop();
  }, [reduced, visible]);

  return <AnimatePresence>{visible && !reduced && <motion.div className="preloader" aria-hidden
    exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .6, ease }}>
    <motion.span initial={{ clipPath: "inset(100% 0 0 0)", y: 14 }}
      animate={{ clipPath: "inset(0 0 0 0)", y: 0 }} transition={{ duration: .48, ease }}><DMark /></motion.span>
    <div className="intro-loader-caption mono"><span>{site.name}</span><span ref={counter}>00%</span></div>
  </motion.div>}</AnimatePresence>;
}

function RouteCurtain() {
  const path = usePathname();
  const reduced = useReducedPreference();
  if (reduced) return null;
  return <AnimatePresence initial={false}>{<motion.div key={path} aria-hidden className="route-curtain" initial={{ clipPath: "inset(0 0 0% 0)" }} animate={{ clipPath: "inset(0 0 100% 0)" }} exit={{ clipPath: "inset(100% 0 0 0)" }} transition={{ duration: .7, ease }} />}</AnimatePresence>;
}

export function Shell({ children }: { children: ReactNode }) {
  const reduced = useReducedPreference();
  return <LazyMotion features={loadMotion}><MotionConfig reducedMotion={reduced ? "always" : "never"}>
    <ReactLenis root options={{ smoothWheel: !reduced, anchors: { offset: -88, immediate: reduced }, stopInertiaOnNavigate: true }} />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navigation /><Preloader /><RouteCurtain />
    <LayoutGroup id="portfolio"><main id="main-content" tabIndex={-1}>{children}</main></LayoutGroup>
  </MotionConfig></LazyMotion>;
}
