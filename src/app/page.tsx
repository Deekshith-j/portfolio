import { StudentJourney } from "@/components/sections/student-journey";
import { JsonLd } from "@/components/seo/json-ld";
import { canonical, pageMetadata, person, personId, siteTitle, websiteId } from "@/lib/seo";
import { site } from "@/data/site";

export const revalidate = 3600;
export const metadata = pageMetadata({ path: "/" });

export default function Home() {
  return <>
    <JsonLd data={{ "@graph": [
      { "@type": "WebSite", "@id": websiteId, url: canonical("/"), name: site.name, alternateName: siteTitle, publisher: { "@id": personId } },
      person,
    ] }} />
    <StudentJourney />
  </>;
}
