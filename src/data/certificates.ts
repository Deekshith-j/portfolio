export type Certificate = {
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  image?: string;
};

export const certificates: Certificate[] = [
  { title: "Certificate 01", issuer: "Placeholder" },
  { title: "Certificate 02", issuer: "Placeholder" },
  { title: "Certificate 03", issuer: "Placeholder" },
];
