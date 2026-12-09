"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, m as motion, useIsPresent, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { DMark } from "@/components/ui/d-mark";
import { site } from "@/data/site";
import { ease, spring } from "./primitives";
import { useReducedPreference } from "./use-reduced-preference";

const destinations = [
  { id: "top", label: "Home" },
  { id: "about-me", label: "About" },
  { id: "work", label: "Featured Work" },
  { id: "skills", label: "Toolbox" },
  { id: "activity", label: "GitHub Activity" },
  { id: "achievements", label: "Achievements" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "connect", label: "Connect" },
  { id: "resume", label: "Résumé" },
];
const pageSections: Record<string, string> = { "/about": "about-me", "/certificates": "certificates" };

const indexItems = {
  closed: {},
  open: { transition: { staggerChildren: .027, delayChildren: .035 } },
};
const indexItem = {
  closed: { opacity: 0, y: -5 },
  open: { opacity: 1, y: 0, transition: { duration: .2 } },
};

function SectionIndex({ id, current, home, onFollow }: {
  id: string;
  current?: string;
  home: boolean;
  onFollow: () => void;
}) {
  const reduced = useReducedPreference();
  const present = useIsPresent();
  return <motion.nav id={id} className="section-index" aria-label="Section index"
    inert={!present} aria-hidden={!present} data-lenis-prevent
    initial={reduced ? false : { clipPath: "inset(0 0 100% 0)", opacity: .65 }}
    animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
    exit={reduced ? undefined : { clipPath: "inset(0 0 100% 0)", opacity: .65 }}
    transition={{ duration: reduced ? 0 : .32, ease }}>
    <motion.ul initial={reduced ? false : "closed"} animate="open" variants={indexItems}>
      {destinations.map(item => <motion.li key={item.id} variants={reduced ? undefined : indexItem}>
        <Link href={`/#${item.id}`} prefetch={false} scroll={!home} data-lenis-scroll-to
          aria-current={item.id === current ? home ? "location" : "page" : undefined} onClick={onFollow}>
          {item.label}<ArrowUpRight size={16} strokeWidth={1.65} aria-hidden="true" />
        </Link>
      </motion.li>)}
    </motion.ul>
  </motion.nav>;
}

export function Navigation() {
  const path = usePathname();
  const home = path === "/";
  const menuId = useId();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const movement = useRef({ direction: 0, from: 0 });
  const [open, setOpen] = useState(false);
  const [tucked, tuck] = useState(false);
  const [section, setSection] = useState<string>();
  const reduced = useReducedPreference();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, spring);
  const current = home ? section : path.startsWith("/work") ? "work" : pageSections[path];

  const followSection = useCallback(() => {
    if (!home) return;
    if (scrollY.get() > 72 && document.documentElement.scrollHeight - window.scrollY - innerHeight < 2) {
      setSection("resume");
      return;
    }
    const line = Math.min(190, innerHeight * .28);
    setSection(destinations.find(({ id }) => {
      const bounds = document.getElementById(id)?.getBoundingClientRect();
      return bounds && bounds.top <= line && bounds.bottom > line;
    })?.id);
  }, [home, scrollY]);

  useMotionValueEvent(scrollY, "change", top => {
    const previous = scrollY.getPrevious() ?? top;
    const direction = Math.sign(top - previous);
    if (direction && direction !== movement.current.direction) movement.current = { direction, from: previous };
    if (top < 72) tuck(false);
    else if (direction && Math.abs(top - movement.current.from) >= 16) tuck(direction > 0);
    followSection();
  });

  useEffect(() => {
    setOpen(false);
    tuck(false);
    movement.current = { direction: 0, from: scrollY.get() };
    const frame = requestAnimationFrame(followSection);
    addEventListener("resize", followSection);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", followSection); };
  }, [path, followSection, scrollY]);

  function closeIndex() {
    setOpen(false);
    menu.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeIndex();
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return <header className="site-header" ref={header} data-tucked={tucked} onBlur={event => {
    if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <motion.div className="nav-rail" inert={tucked} initial={false}
      animate={{ y: tucked ? "-105%" : "0%" }} transition={{ duration: reduced ? 0 : .36, ease }}>
      <div className="wrap nav-rail-inner">
        <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
          <span className="brand-mark"><DMark /></span><span className="brand-title">{site.name}</span>
        </Link>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: reduced ? scrollYProgress : progress }} aria-hidden="true" />
    </motion.div>
    <div className="wrap nav-access">
      <button type="button" className="nav-menu-toggle mono" ref={menu} aria-expanded={open} aria-controls={open ? menuId : undefined}
        onClick={() => { followSection(); setOpen(value => !value); }}>
        {open ? "Close" : "Index"}{open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
      </button>
      <AnimatePresence initial={false}>{open && <SectionIndex id={menuId} current={current} home={home} onFollow={closeIndex} />}</AnimatePresence>
    </div>
  </header>;
}
