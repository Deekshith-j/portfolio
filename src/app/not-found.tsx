import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/sections/footer";

export default function NotFound() {
  return <><div className="wrap inner-page"><p className="mono chapter">404 / Signal lost</p><h1>Page missing<span className="accent">.</span></h1><p className="page-dek">This address doesn’t point to a page on the portfolio.</p>
    <div className="section-action"><Button asChild><Link href="/"><ArrowLeft size={17} /> Return home</Link></Button></div>
  </div><Footer /></>;
}
