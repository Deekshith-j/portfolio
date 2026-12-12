"use client";

import { useMotionValueEvent, type MotionValue } from "motion/react";
import type { RefObject } from "react";
import { playSound } from "@/lib/sound";

export function useScrollSound(progress: MotionValue<number>, target: RefObject<HTMLElement | null>, at: number, cue: Parameters<typeof playSound>[0], reduced: boolean) {
  useMotionValueEvent(progress, "change", value => {
    if (reduced || value < at || (progress.getPrevious() ?? value) >= at) return;
    const bounds = target.current?.getBoundingClientRect();
    if (bounds && bounds.bottom > 0 && bounds.top < innerHeight) playSound(cue);
  });
}
