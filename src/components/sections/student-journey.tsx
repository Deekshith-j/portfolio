import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ReadOnScroll } from "@/components/motion/read-on-scroll";
import { Activity } from "./activity";
import { Footer } from "./footer";
import { CertificateSection } from "./certificates";
import { ContactLinks } from "./contact-links";
import { FeaturedSequence } from "./featured-sequence";
import { InkIllustration } from "./ink-illustration";
import { ScrollRecord } from "./scroll-record";
import { Handshake, HeroStudy, SkillStack } from "./student-motion";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

function PortfolioHero() {
  const words = site.name.split(" ");
  const lastName = words.pop();
  return <section id="top" className="student-hero" aria-labelledby="hero-title">
    <div className="wrap student-hero-grid">
      <div className="student-hero-copy">
        <p className="student-hero-role mono"><span /> {site.role}</p>
        <h1 id="hero-title"><span>{words.join(" ")}</span> <span className="hero-initial">{lastName}<span className="hero-dot">.</span></span></h1>
        <p className="student-hero-dek">B.Tech AI &amp; Data Science student.</p>
        <Link className="student-action" href="#work" data-lenis-scroll-to>Explore my work <ArrowDown size={17} strokeWidth={1.6} /></Link>
      </div>
      <HeroStudy />
      <div className="student-hero-foot mono"><Link href="#about-me" data-lenis-scroll-to><ArrowDown size={15} /> Scroll to explore</Link></div>
    </div>
  </section>;
}

function StudentIntro() {
  return <section id="about-me" className="student-intro student-section" aria-labelledby="student-about">
    <div className="wrap intro-reading-layout">
      <div className="intro-heading"><h2 id="student-about">About me<span>.</span></h2><InkIllustration motif="circuit" /></div>
      <div className="intro-reading-copy">
        <ReadOnScroll text={site.bio} />
        <Link className="student-text-link" href="/about">More about me <ArrowUpRight size={17} /></Link>
      </div>
    </div>
  </section>;
}

function FeaturedProjects() {
  const featured = projects.filter(project => project.featured);
  return <section className="student-work student-section" id="work" aria-labelledby="student-work">
    <div className="wrap">
      <div className="student-section-head folio-heading">
        <h2 id="student-work">Featured work<span>.</span></h2>
        <InkIllustration motif="folio" />
        <Link className="student-text-link" href="/work" prefetch={false}>Project archive <ArrowUpRight size={17} /></Link>
      </div>
      <FeaturedSequence projects={featured} />
    </div>
  </section>;
}

export function StudentJourney() {
  return <div className="student-journey">
    <PortfolioHero />
    <StudentIntro />
    <FeaturedProjects />
    <SkillStack />
    <Activity />
    <ScrollRecord><CertificateSection /></ScrollRecord>
    <section className="student-connect student-section" id="connect" aria-labelledby="student-connect">
      <div className="wrap">
        <h2 id="student-connect">Let’s connect<span>.</span></h2>
        <Handshake><ContactLinks /></Handshake>
      </div>
    </section>
    <Footer illustrated />
  </div>;
}
