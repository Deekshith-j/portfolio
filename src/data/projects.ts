export const categories = ["Applied AI", "IoT", "Full stack", "Creative"] as const;

export type Project = {
  title: string;
  slug: string;
  year: number;
  role: string;
  category: (typeof categories)[number];
  tags: string[];
  summary: string;
  problem: string;
  built: string;
  outcome: string;
  image: string;
  imageAlt: string;
  links: { label: string; url: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Docto Voice Agent", slug: "docto-voice-agent", year: 2026,
    role: "Full-stack development", category: "Applied AI",
    tags: ["Retell AI", "Next.js", "TypeScript", "PostgreSQL", "Google Calendar"],
    summary: "An AI voice receptionist for booking, rescheduling, and canceling clinic appointments by phone or browser.",
    problem: "Routine scheduling calls require staff to check availability and update records while the caller waits. Concurrent bookings can also claim the same slot.",
    built: "I connected a Retell AI voice agent to Next.js scheduling tools. PostgreSQL prevents overlapping appointments, and failed Google Calendar updates are queued for retry.",
    outcome: "The demo shows how callers can check availability and manage appointments in one conversation using synthetic clinic records.",
    image: "/media/docto-dashboard.webp", imageAlt: "Docto live-call dashboard with a web call button, transcript, and agent actions panel",
    links: [
      { label: "Live demo", url: "https://docto-agent.vercel.app" },
      { label: "GitHub repository", url: "https://github.com/Deekshith-j/Hello-Doc-voice-agent" },
    ],
    featured: true,
  },
  {
    title: "Crystal-Agent", slug: "crystal-agent", year: 2026,
    role: "Personal project", category: "Applied AI",
    tags: ["Python", "FAISS", "Next.js", "Docker"],
    summary: "A voice question-answering assistant for English, Hindi, Kannada, and Marathi.",
    problem: "Finding a specific answer in a large document collection can be difficult, especially when the question is asked in a different language.",
    built: "I built a voice assistant that combines keyword search and FAISS-based semantic retrieval. It uses the retrieved evidence to answer in one of four supported languages.",
    outcome: "The assistant can answer from the document collection and report when the collection has no supported answer.",
    image: "/media/project-crystal.svg", imageAlt: "Crystal-Agent workflow diagram showing a voice query going through keyword and semantic search",
    links: [{label: "GitHub repository", url: "https://github.com/Deekshith-j/crystal-rag-agent-"}], featured: true,
  },
  {
    title: "Water Quality Monitor", slug: "water-quality-monitor", year: 2026,
    role: "Team lead · Hardware, backend & database", category: "IoT",
    tags: ["Arduino", "ESP32", "Firebase", "React", "TypeScript"],
    summary: "An ESP32 monitoring system and dashboard for live water-quality readings, maps, and alerts.",
    problem: "Water conditions can change between manual checks, making it harder to notice unsafe measurements when they occur.",
    built: "I led the team’s hardware, backend, and database work. Sensors measure pH, dissolved solids, turbidity, and temperature. An ESP32 sends readings to Firebase for the React dashboard.",
    outcome: "The dashboard displays live readings and a map, with alerts when the measurements indicate unsafe water.",
    image: "/media/hydrovision-dashboard.webp", imageAlt: "HydroVision AI water-quality dashboard with live monitoring metrics",
    links: [{label: "GitHub repository", url: "https://github.com/Deekshith-j/hydrovisionai"}], featured: true,
  },
  {
    title: "AI Scholarship Agent", slug: "ai-scholarship-agent", year: 2026,
    role: "Personal project", category: "Applied AI",
    tags: ["JavaScript", "Node.js", "Express.js", "Google Gemini API"],
    summary: "A multi-agent tool that finds scholarships and ranks them against a student’s profile.",
    problem: "Students have to search several sources, check eligibility, and track separate scholarship deadlines.",
    built: "I built a Node.js and Express backend and used the Gemini API to design agents for search, eligibility, essay help, and deadline tracking.",
    outcome: "The system surfaces profile-matched scholarships and organizes the next steps from eligibility checks to application deadlines.",
    image: "/media/project-scholarships.svg", imageAlt: "Scholarship Agent diagram connecting a student profile to search, eligibility, essays, and deadlines",
    links: [{label: "GitHub repository", url: "https://github.com/Deekshith-j/ai-grant-agent"}], featured: true,
  },
  {
    title: "JanSeva", slug: "janseva", year: 2026,
    role: "Team lead · Backend & database", category: "Full stack",
    tags: ["TypeScript", "Supabase", "Vercel"],
    summary: "A government service booking platform with online appointments and queues.",
    problem: "Booking a service in person can require an extra trip and time spent waiting in line.",
    built: "I led backend and database work on a group project that lets citizens book government services and join queues online.",
    outcome: "People can arrange an appointment or join a queue before they arrive.",
    image: "/media/project-janseva.svg", imageAlt: "JanSeva workflow illustration showing service selection, appointment booking, and a virtual queue",
    links: [{label: "GitHub repository", url: "https://github.com/Deekshith-j/Jan-seva-"}], featured: true,
  },
  {
    title: "Field Notes", slug: "portfolio", year: 2026,
    role: "Design and development", category: "Creative",
    tags: ["Next.js", "TypeScript", "Motion"],
    summary: "My portfolio, built as a scroll-driven record of what I’m learning and making.",
    problem: "I wanted one place to show the work, technologies, and experiences behind the projects I build.",
    built: "I made a scroll-driven portfolio with a reversible skill tray, project case studies, and an illustrated handshake.",
    outcome: "The site includes responsive layouts, keyboard-friendly navigation, and a reduced-motion view.",
    image: "/media/field-notes-cover.webp", imageAlt: "Deekshith J’s portfolio opening with its cobalt D sculpture",
    links: [{label: "Open the portfolio", url: "/"}],
  },
];

export function getProject(slug: string) {
  return projects.find(project => project.slug === slug);
}
