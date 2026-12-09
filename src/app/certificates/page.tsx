import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/sections/footer";
import { certificateDate, certificateImage, certificates } from "@/data/certificates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/certificates", title: "Certificates & Hackathons",
  description: "View Deekshith J’s certificates from AI masterclasses and hackathons, including Smart India Hackathon, Makers Conclave, and the NxtWave Regional Buildathon.",
});

export default function CertificatesPage() {
  return <>
    <section className="wrap inner-page" aria-labelledby="certificate-archive-title">
      <h1 id="certificate-archive-title">Certificates<span className="accent">.</span></h1>
      <p className="page-dek">Hackathon participation and hands-on AI masterclasses.</p>
      <ul className="certificate-gallery">
        {certificates.map(certificate => <li key={certificate.id} id={certificate.id}>
          <h2>{certificate.title}</h2>
          <p className="certificate-gallery-meta">
            {certificate.issuer} · {certificate.kind} · <time dateTime={certificate.date}>{certificateDate(certificate)}</time>
          </p>
          {certificate.note && <p className="certificate-gallery-note">{certificate.note}</p>}
          <a className="certificate-gallery-media" href={certificateImage(certificate)} aria-label={`Open full-size certificate for ${certificate.title}`}>
            <Image src={certificateImage(certificate)} alt={`${certificate.kind} certificate for Deekshith J, ${certificate.title}`}
              width={certificate.width} height={certificate.height} sizes="(max-width: 720px) 92vw, (max-width: 1480px) 44vw, 670px" />
            <span aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.65} /></span>
          </a>
        </li>)}
      </ul>
    </section>
    <Footer />
  </>;
}
