export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  kind: "Completion" | "Participation";
  date: string;
  dateLabel?: string;
  note?: string;
  width: number;
  height: number;
};

export const certificates: Certificate[] = [
  {
    id: "smart-india-hackathon-2026", title: "Smart India Hackathon 2026",
    issuer: "Sanjay Ghodawat University", kind: "Participation", date: "2026-09-09", dateLabel: "9–11 September 2026",
    note: "Organised by the university’s Department of Computer Science & Engineering.", width: 717, height: 508,
  },
  {
    id: "makers-conclave", title: "Makers Conclave",
    issuer: "NIAT", kind: "Participation", date: "2026-07-18", width: 1035, height: 722,
  },
  {
    id: "vector-search-with-llms", title: "Vector Search in Practice: Semantic Search with LLMs",
    issuer: "NIAT", kind: "Completion", date: "2026-03-31",
    note: "Hands-on masterclass delivered by Arpan Paul, Applied Scientist at Amazon.", width: 1032, height: 730,
  },
  {
    id: "murf-ai-hackathon", title: "Murf AI Hands-On App Building Hackathon",
    issuer: "NIAT and Murf AI", kind: "Completion", date: "2026-03-26", width: 1026, height: 722,
  },
  {
    id: "text-embeddings-in-llm-systems", title: "Applying Text Embeddings in LLM Systems",
    issuer: "NIAT", kind: "Completion", date: "2026-02-24",
    note: "Hands-on masterclass delivered by Stuti Gupta, Data Scientist at Flipkart.", width: 1030, height: 727,
  },
  {
    id: "nxtwave-regional-buildathon", title: "OpenAI Academy × NxtWave Regional Buildathon – Maharashtra",
    issuer: "NxtWave", kind: "Participation", date: "2026-01-11",
    note: "Participation in the two-day Maharashtra regional buildathon.", width: 1027, height: 727,
  },
  {
    id: "base44-hackathon", title: "Base44 Hackathon",
    issuer: "NIAT and Base44", kind: "Participation", date: "2025-11-28",
    note: "Built a project using Base44 with team Gen_viberz.", width: 1032, height: 727,
  },
];

const formatDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export function certificateDate(certificate: Certificate) {
  return certificate.dateLabel ?? formatDate.format(new Date(`${certificate.date}T00:00:00Z`));
}

export function certificateImage(certificate: Certificate) {
  return `/media/certificates/${certificate.id}.webp`;
}
