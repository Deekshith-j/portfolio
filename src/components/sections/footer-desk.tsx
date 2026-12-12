"use client";

import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { m as motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { DMark } from "@/components/ui/d-mark";
import { site } from "@/data/site";
import { playSound } from "@/lib/sound";

const paper = {
  rest: { y: 0, rotate: -5 },
  lift: { y: -17, rotate: -8 },
  press: { y: -5, rotate: -3 },
};
const doodleImage = { src: "/media/footer-desk-doodle.webp", width: 1160, height: 894, sizes: "(max-width: 720px) 88vw, (max-width: 1230px) 53vw, 615px" };

export function FooterDesk() {
  const scene = useRef<HTMLDivElement>(null);
  const doodle = useRef<HTMLDivElement>(null);
  const reduced = useReducedPreference();
  const typing = useInView(doodle, { amount: .45 }) && !reduced;
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start 94%", "end 96%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 158, damping: 27 });
  const binding = useTransform(progress, [0, .2], [0, 1]);
  const drawing = useTransform(progress, [.04, .95], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const paperY = useTransform(progress, [.24, .88], [46, 0]);

  useEffect(() => {
    if (typing) playSound("typing");
  }, [typing]);

  return <div className="footer-desk" id="resume" ref={scene}>
    <motion.span aria-hidden className="desk-binding" style={{ scaleY: reduced ? 1 : binding }} />
    <div className="wrap desk-scene">
      <motion.div className="desk-doodle" ref={doodle} style={{ clipPath: reduced ? "inset(0)" : drawing }}>
        <Image className="desk-doodle-ink" {...doodleImage} alt="Cobalt pen doodle of a student coding at his desk" />
        {!reduced && <div className="desk-typing" aria-hidden="true">
          <motion.div className="desk-typing-beat" initial={false}
            animate={typing ? { y: [1, -2, 1, -2, 1], opacity: [.45, 1, .35, 1, .45] } : { y: 0, opacity: 1 }}
            transition={typing ? { repeat: Infinity, repeatDelay: .65, duration: .65, times: [0, .2, .48, .7, 1] } : { duration: 0 }}>
            <Image {...doodleImage} alt="" />
          </motion.div>
        </div>}
      </motion.div>
      <motion.a className="desk-resume" href={site.resume.href} download={site.resume.filename}
        onClick={() => playSound("resume")}
        initial={false} animate="rest" whileHover={reduced ? undefined : "lift"} whileFocus={reduced ? undefined : "lift"} whileTap={reduced ? undefined : "press"}>
        <span className="resume-drawing" aria-hidden="true">
          <span className="resume-pocket-back" />
          <motion.span className="resume-paper-travel" style={{ y: reduced ? 0 : paperY }}>
            <motion.span className="resume-paper-sheet" variants={paper} transition={{ type: "spring", stiffness: 180, damping: 24 }}>
              <span className="resume-paper-header"><DMark /><span className="mono">PDF</span></span>
              <strong>{site.name}</strong>
              <span className="resume-paper-lines" />
            </motion.span>
          </motion.span>
          <span className="resume-pocket-front" />
        </span>
        <span className="resume-action">Download résumé <ArrowDownToLine size={22} strokeWidth={1.55} aria-hidden /></span>
      </motion.a>
    </div>
  </div>;
}
