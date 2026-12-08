import type { Metadata } from "next";
import localFont from "next/font/local";
import { Shell } from "@/components/motion/shell";
import { site, siteUrl } from "@/data/site";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./student.css";
import "./student-flow.css";

const display = localFont({ src: "../../public/fonts/space-grotesk.woff2", variable: "--font-display", weight: "300 700", display: "swap" });
const body = localFont({ src: "../../public/fonts/geist.woff2", variable: "--font-body", weight: "100 900", display: "swap" });
const mono = localFont({ src: "../../public/fonts/jetbrains-mono.woff2", variable: "--font-mono", weight: "100 800", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: `${site.name} | Student Developer Portfolio`, template: `%s | ${site.name}` },
  description: site.bio,
  alternates: { canonical: '/' },
  openGraph: { title: `${site.name} | Portfolio`, description: site.bio, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}><body><Shell>{children}</Shell></body></html>;
}
