"use client";

import { m as motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useReducedPreference } from "./use-reduced-preference";

function ReadingWord({ word, index, count, progress }: {
  word: string; index: number; count: number; progress: MotionValue<number>;
}) {
  const start = index / count * .86;
  const color = useTransform(progress, [start, start + .12], ["#626777", "#172750"]);
  return <motion.span className="scroll-read-word" style={{ color }}>{word}</motion.span>;
}

export function ReadOnScroll({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 86%", "end 43%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32 });
  const words = text.split(/\s+/);
  return <p ref={ref} className="scroll-read">
    {reduced ? text : words.map((word, index) => <ReadingWord key={index} word={word + (index + 1 < words.length ? " " : "")} index={index} count={words.length} progress={progress} />)}
  </p>;
}
