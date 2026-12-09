export const site = {
  name: "Deekshith J",
  initials: "DJ",
  role: "Full-stack & AI developer",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "deekshithj188@gmail.com",
  resume: { href: "/media/deekshith-j-resume.pdf", filename: "Deekshith-J-Resume.pdf" },
  githubUsername: "Deekshith-j",
  socials: {
    GitHub: "https://github.com/Deekshith-j",
    LinkedIn: "https://www.linkedin.com/in/deekshith-j-5773b336b/",
  },
  bio: "I’m a B.Tech Artificial Intelligence and Data Science student at Sanjay Ghodawat University. I build full-stack and AI applications, from multilingual retrieval tools to real-time IoT dashboards.",
  recognition: [
    {
      title: "OpenAI Academy × NxtWave Regional Buildathon",
      level: "Regional participant · Maharashtra",
      detail: "Built an AI-driven solution with a team under time constraints.",
    },
  ],
};

const productionUrl = "https://deekshithj.vercel.app";
const configuredUrl = new URL(process.env.SITE_URL || productionUrl);
export const siteUrl = ["localhost", "127.0.0.1", "[::1]"].includes(configuredUrl.hostname)
  ? new URL(productionUrl)
  : new URL(configuredUrl.origin);
