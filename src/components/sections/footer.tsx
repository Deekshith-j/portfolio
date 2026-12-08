import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { DMark } from "@/components/ui/d-mark";
import { site } from "@/data/site";
import { FooterDesk } from "./footer-desk";

export function Footer({ illustrated = false }: { illustrated?: boolean }) {
  return <footer className={illustrated ? "story-footer" : undefined}>
    {illustrated && <FooterDesk />}
    <div className={illustrated ? "story-footer-bar" : undefined}>
      <div className="wrap footer mono">
        <Link href="/" aria-label={`${site.name}, home`}><DMark />{site.name}</Link>
        <span>© {new Date().getFullYear()}</span>
        {illustrated
          ? <Link href="#top" data-lenis-scroll-to>Back to top <ArrowUp size={15} aria-hidden /></Link>
          : <Link href="/about#contact">Contact <ArrowUpRight size={15} aria-hidden /></Link>}
      </div>
    </div>
  </footer>;
}
