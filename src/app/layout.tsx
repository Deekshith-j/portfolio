import type { Metadata } from "next";
import localFont from "next/font/local";
import { Shell } from "@/components/motion/shell";
import { siteUrl } from "@/data/site";
import { isPreview, siteDescription, siteTitle } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./student.css";
import "./student-flow.css";

const display = localFont({ src: "../../public/fonts/space-grotesk.woff2", variable: "--font-display", weight: "300 700", display: "swap" });
const body = localFont({ src: "../../public/fonts/geist.woff2", variable: "--font-body", weight: "100 900", display: "swap" });
const mono = localFont({ src: "../../public/fonts/jetbrains-mono.woff2", variable: "--font-mono", weight: "100 800", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteTitle,
  description: siteDescription,
  robots: isPreview ? { index: false, follow: true } : undefined,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());` }} />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N9NPSW9M" />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
