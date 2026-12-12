"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { m as motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { certificateDate, certificateImage, certificates } from "@/data/certificates";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { playSound } from "@/lib/sound";

const Stack = dynamic(() => import("@/components/vendor/react-bits/Stack"));

export function CertificateSection() {
  const section = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const reduced = useReducedPreference();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 93%", "center 53%"] });
  const unfold = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [37, 0]);
  const certificate = certificates[selected];
  const cards = certificates.map(item => <div className="credential-sheet" key={item.id}>
    <Image src={certificateImage(item)} alt={`${item.title} certificate for Deekshith J`} fill sizes="(max-width: 820px) 85vw, 46vw" />
  </div>);

  return <section ref={section} className="student-section student-certificates" id="certificates" aria-labelledby="certificates-title">
    <div className="wrap certificate-deck-layout">
      <div className="certificate-deck-heading">
        <h2 id="certificates-title">Certificates<span>.</span></h2>
        <p>Drag or tap a card to browse. You can also use the arrow keys.</p>
        <div className="certificate-selected" aria-live="polite">
          <div className="deck-count mono">{selected + 1} / {cards.length}</div>
          <h3>{certificate.title}</h3>
          <p>{certificate.issuer} · <time dateTime={certificate.date}>{certificateDate(certificate)}</time></p>
        </div>
        <div className="certificate-actions">
          <Link className="student-text-link" href={`/certificates#${certificate.id}`}>View certificate <ArrowUpRight size={16} aria-hidden /></Link>
          <Link className="student-text-link" href="/certificates">All certificates <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </div>
      <motion.div className="certificate-deck" style={{ y: reduced ? 0 : lift }}>
        <motion.div className="certificate-deck-line" aria-hidden style={{ scaleX: reduced ? 1 : unfold }} />
        <Stack cards={cards} layout="fan" spread={.84} depth={.5} frame={0} radius={4} tilt={15}
          threshold={58} speed={.94} sendToBackOnClick onChange={index => {
            if (index !== selected) playSound("card");
            setSelected(index);
          }} className="credential-stack" />
      </motion.div>
    </div>
  </section>;
}
