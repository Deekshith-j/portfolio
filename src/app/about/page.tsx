import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { site } from "@/data/site";
import { education } from "@/data/timeline";
import { ReadOnScroll } from "@/components/motion/read-on-scroll";
import { TimelineLog } from "@/components/sections/timeline-log";
import { ContactLinks } from "@/components/sections/contact-links";
import { Footer } from "@/components/sections/footer";
import { SkillsMarquee } from "@/components/sections/skills-marquee";
import { JsonLd } from "@/components/seo/json-ld";
import { canonical, pageMetadata, person, websiteId } from "@/lib/seo";

const description = "Learn about Deekshith J’s AI and data science studies at Sanjay Ghodawat University, software development experience, technical skills, and résumé.";
export const metadata = pageMetadata({ path: "/about", title: "About, Education & Experience", description, type: "profile" });

export default function AboutPage() {
  return <>
    <JsonLd data={{ "@type": "ProfilePage", url: canonical("/about"), name: `About ${site.name}`, description, isPartOf: { "@id": websiteId }, mainEntity: person }} />
    <section className="wrap inner-page about-heading student-about-page">
      <div className="about-copy">
        <h1>Hi, I’m Deekshith<span className="accent">.</span></h1>
        <p className="page-dek">{site.role}</p>
        <ReadOnScroll text={site.bio} />
        <a className="student-text-link" href={site.resume.href} download={site.resume.filename}>Download résumé <ArrowDownToLine size={17} aria-hidden /></a>
      </div>
      <figure className="about-portrait"><Image src="/media/deekshith-portrait.webp" alt="Deekshith J" fill sizes="(max-width: 768px) 65vw, 30vw" /></figure>
    </section>
    <section className="wrap section about-section" aria-labelledby="about-experience">
      <h2 id="about-experience">Experience<span className="accent">.</span></h2>
      <TimelineLog />
    </section>
    <section className="wrap section about-section" aria-labelledby="about-education">
      <h2 id="about-education">Education<span className="accent">.</span></h2>
      <ol className="about-education-list">
        {education.map(item => <li key={item.institution}>
          <span className="mono">{item.date}</span>
          <div><strong>{item.title}</strong><p>{item.institution}</p></div>
          <span>{item.result}</span>
        </li>)}
      </ol>
    </section>
    <section className="wrap section about-section" aria-labelledby="about-tools">
      <h2 id="about-tools">Skills<span className="accent">.</span></h2>
      <SkillsMarquee />
    </section>
    <section className="student-contact-page" id="contact">
      <div className="wrap section about-section">
        <h2>Let’s connect<span className="accent">.</span></h2>
        <ContactLinks />
      </div>
    </section>
    <Footer />
  </>;
}
