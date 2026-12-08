import { Mail } from "lucide-react";
import { site } from "@/data/site";

export function ContactLinks() {
  return <ul className="contact-icons" aria-label="Contact methods">
    <li><a aria-label="Email" title="Email" href={`mailto:${site.email}`}><Mail size={22} strokeWidth={1.65} aria-hidden /></a></li>
    <li><a aria-label="LinkedIn" title="LinkedIn" href={site.socials.LinkedIn}><span className="linkedin-glyph" aria-hidden /></a></li>
    <li><a aria-label="GitHub" title="GitHub" href={site.socials.GitHub}><span className="github-glyph" aria-hidden /></a></li>
  </ul>;
}
