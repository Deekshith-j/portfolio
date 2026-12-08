"use client";

import Image from "next/image";
import { m as motion } from "motion/react";
import { ease } from "@/components/motion/primitives";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";

const art = {
  circuit: { height: 152, angle: -11, shift: 12 },
  folio: { height: 433, angle: 13, shift: 20 },
  stamp: { height: 462, angle: -17, shift: -33 },
};

export function InkIllustration({ motif }: { motif: keyof typeof art }) {
  const reduced = useReducedPreference();
  const { height, angle, shift } = art[motif];
  return <motion.span className={`ink-illustration ink-${motif}`} aria-hidden="true"
    initial={reduced ? false : { opacity: .4, y: shift, rotate: angle }}
    whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: .45 }}
    transition={{ duration: reduced ? 0 : .65, ease }}>
    <Image src={`/media/ink-${motif}.webp`} width={420} height={height} sizes="(max-width: 820px) 78px, 150px" alt="" />
  </motion.span>;
}
