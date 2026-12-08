"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Box, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "motion/react";
import { ease } from "@/components/motion/primitives";

const CanvasScene = dynamic(() => import("./signal-scene"), { ssr: false });

export function Signal() {
  const reduced = useReducedPreference();
  const [canInspect, setCanInspect] = useState(false);
  const [inspect, setInspect] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const query = matchMedia("(min-width: 769px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setCanInspect(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function toggle() {
    if (inspect) { setInspect(false); setReady(false); return; }
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) { setFailed(true); return; }
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    setInspect(true);
  }

  const show = canInspect && !reduced && inspect;
  return <figure className="signal">
    <motion.div className="signal-static" animate={{ opacity: show && ready ? 0 : 1 }} transition={{ duration: reduced ? 0 : .48, ease }}>
      <Image src="/media/transmission-study.webp" alt="Folded metallic ribbon photographed against a dark studio backdrop" fill sizes="(max-width: 768px) 100vw, 92vw" priority />
    </motion.div>
    <AnimatePresence>
      {show && <motion.div className="signal-canvas" id="signal-model" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} exit={{ opacity: 0 }} transition={{ duration: .48, ease }}>
        <CanvasScene onReady={setReady} />
      </motion.div>}
    </AnimatePresence>
    <figcaption className="signal-caption">
      <span className="mono"><span className="signal-caption-number">01</span> Transmission study</span>
      {canInspect && !reduced && <button className="inspect-button mono" type="button" onClick={toggle} aria-pressed={show} disabled={failed}>
        {show ? <X size={16} strokeWidth={1.5} /> : <Box size={16} strokeWidth={1.5} />}
        {failed ? "3D unavailable" : show ? ready ? "Close 3D" : "Loading 3D" : "Inspect in 3D"}
      </button>}
    </figcaption>
  </figure>;
}
