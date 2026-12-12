"use client";

import { Award, Asterisk } from "lucide-react";
import { m as motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { useScrollSound } from "@/components/motion/use-scroll-sound";
import { site } from "@/data/site";
import { timeline } from "@/data/timeline";

export function ScrollRecord({ children }: { children: ReactNode }) {
  const record = useRef<HTMLDivElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: record, offset: ["start 70%", "end 64%"] });
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return <div className="student-record story-record" ref={record}>
    <div className="record-thread" aria-hidden><motion.span style={{ scaleY: reduced ? 1 : line }} /></div>
    <AchievementScene />
    {children}
    <ExperienceScene />
  </div>;
}

function AchievementScene() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 83%", "center 48%"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-21, -8]);
  const scale = useTransform(scrollYProgress, [0, 1], [.72, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [42, 0]);
  useScrollSound(scrollYProgress, section, .94, "achievement", reduced);

  return <section className="student-section achievement-scene" id="achievements" aria-labelledby="student-achievements" ref={section}>
    <div className="wrap record-scene-layout">
      <h2 id="student-achievements">Achievements<span>.</span></h2>
      <div className="achievement-notes">
        {site.recognition.map(item => <article className="achievement-ticket" key={item.title}>
          <motion.div className="achievement-seal" aria-hidden style={{ rotate: reduced ? -8 : rotate, scale: reduced ? 1 : scale, y: reduced ? 0 : y }}>
            <Award size={48} strokeWidth={1.15} />
          </motion.div>
          <div><p className="achievement-level mono">{item.level}</p><h3>{item.title}</h3><p>{item.detail}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function ExperienceScene() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 88%", "center 47%"] });
  const x = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const line = useTransform(scrollYProgress, [0, 1], [.02, 1]);
  const marker = useTransform(scrollYProgress, [0, 1], [.55, 1]);

  return <section className="student-section experience-scene" id="experience" aria-labelledby="student-experience" ref={section}>
    <div className="wrap record-scene-layout">
      <h2 id="student-experience">Experience<span>.</span></h2>
      <ol className="experience-track">
        {timeline.map(item => <li key={item.title}>
          <motion.div className="experience-stroke" aria-hidden style={{ scaleX: reduced ? 1 : line }} />
          <motion.div className="experience-marker" aria-hidden style={{ scale: reduced ? 1 : marker }}><Asterisk size={25} strokeWidth={1.65} /></motion.div>
          <motion.div className="experience-role" style={{ x: reduced ? 0 : x }}>
            <p className="mono">{item.date}</p><h3>{item.title}</h3><p>{item.organization}</p>
          </motion.div>
        </li>)}
      </ol>
    </div>
  </section>;
}
