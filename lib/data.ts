export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  points: string[];
  link?: string;
};

import {
  Github,
  Linkedin,
  Mail,
  type LucideIcon,
} from "lucide-react";

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  name: "Vishwas Namdeo",
  role: "Emerging Fullstack GenAI / ML Engineer",
  blurb:
    "Building AI-powered systems, semantic intelligence platforms, automation ecosystems and immersive digital experiences.",
  location: "Bhopal · India",
  available: "Open to Opportunities · 2026",
};

export const aboutCopy = {
  intro:
    "I'm Vishwas Namdeo — a Full Stack AI Engineer passionate about building intelligent products that combine Generative AI, semantic search, automation, and scalable backend systems. I enjoy turning complex AI workflows into polished, intuitive experiences through thoughtful engineering and modern product design.",
  bullets: [
    "BTech Computer Science & Technology · SIRT (2023–2027)",
    "Builder of GenAI, RAG, semantic systems and SaaS products",
    "Hackathon culture · civic-tech · automation",
    "Focused on backend engineering, automation, and immersive user experiences",
  ],
};

export const stats = [
  { value: "5+", label: "AI/ML based projects shipped" },
  { value: "4×", label: "Hackathon finalist" },
  { value: "1×", label: "National hackathon win" },
  { value: "12+", label: "Production systems" },
];

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion", "GSAP"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "FastAPI", "REST APIs", "Python", "JavaScript"],
  },
  {
    label: "AI / ML",
    items: ["LangChain", "RAG", "Gemini API", "HuggingFace", "Sentence Transformers", "Semantic Search"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MongoDB", "pgvector", "SQL"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "n8n", "Automation"],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  role: string;
  stack: string[];
  highlights: string[];
  accent: "blue" | "violet";
  href?: string;
  repo?: string;
  image?: string;
  imageAlt?: string;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "gosecure",
    index: "01",
    title: "GoSecure",
    tagline: "AI-powered smart travel safety ecosystem",
    description:
      "A unified safety platform combining secure digital identity, AI itinerary planning, SOS support, real-time monitoring, multilingual translation and intelligent travel alerts — for travellers in unfamiliar terrain.",
    year: "2025",
    role: "Founding engineer",
    stack: ["Next.js", "FastAPI", "LangChain", "Gemini", "Mapbox", "Postgres"],
    highlights: [
      "Secure digital identity layer",
      "AI itinerary + risk model",
      "Real-time SOS + geo alerts",
    ],
    accent: "blue",
  },
  {
    id: "nexora",
    index: "02",
    title: "Nexora AI",
    tagline: "Intelligent product ecosystem platform",
    description:
      "An AI-powered misinformation and cyber-intelligence platform for detecting, verifying, and controlling crisis-related information — combining real-time verification, threat analysis, and dual-intelligence safety systems into a single trusted interface.",
    year: "2025",
    role: "Architect · Frontend",
    stack: ["Next.js", "TypeScript", "LangChain", "pgvector", "OpenAI"],
    highlights: [
      "Real-time misinformation detection engine",
      "Cyber threat & panic prediction layer",
      "Dual-intelligence public + government architecture",
    ],
    accent: "violet",
  },
  {
    id: "democentra",
    index: "03",
    title: "Democentra",
    image: "/images/projects/democentra.jpeg",
    imageAlt: "Democentra Dashboard",
    video: "/videos/projects/democentra.mp4",



    tagline: "AI-powered civic governance platform",
    description:
      "A smart-city civic platform that ingests citizen complaints across modalities — analysing, geo-locating and prioritising them through heatmaps, queue logic and multimodal AI for transparent governance.",
    year: "2025",
    role: "Fullstack · ML",
    stack: ["Next.js", "FastAPI", "Gemini", "Mongodb", "Postgres", "Mapbox"],
    highlights: [
      "Multimodal complaint analysis",
      "Geo-heatmap + queue engine",
      "Smart-city analytics dashboard",
    ],
    accent: "blue",
  },
  {
    id: "nexoprep",
    index: "04",
    title: "NexoPrep",
    image: "/images/projects/nexoprep.jpeg",
    imageAlt: "NexoPrep AI Platform",
    video: "/videos/projects/nexoprep.mp4",



    tagline: "AI mock-interview analytics platform",
    description:
      "An AI co-pilot for interview preparation — parsing resumes, simulating company-specific rounds, scoring NLP responses and analysing confidence, fluency and clarity in real time.",
    year: "2024",
    role: "Fullstack · NLP",
    stack: ["Next.js", "FastAPI", "Whisper and ElevenLabs", "RAG-n8n, Webrtc", "Gemini API"],
    highlights: [
      "Resume parsing + Real time conversational AI Interview simulation",
      "Speech-to-text scoring and Dynamic Report genration",
      "RAG based personolized question and Chatbot",
    ],
    accent: "violet",
  },
  {
    id: "roomsynapse",
    index: "05",
    title: "RoomSynapse",
    tagline: "Semantic roommate & accommodation matching",
    description:
      "A vector-native compatibility engine for roommates and accommodation — encoding lifestyle, habits, and preferences into a semantic space matched through embeddings and pgvector search.",
    year: "2025",
    role: "ML + Fullstack",
    stack: ["Next.js", "FastAPI", "Cosine Similarity and ML algo", "MongoDB", "Mapbox"],
    highlights: [
      "Embedding-based matching",
      "Lifestyle compatibility scoring",
      "Geo-aware accommodation graph",
    ],
    accent: "blue",
  },
];

export type Achievement = {
  year: string;
  title: string;
  detail: string;
};

export const achievements: Achievement[] = [
  {
    year: "2025-2026",
    title: "2× National Hackathon Winner",
    detail: `🏆 Battle Of Build (LNCT-E) • Winner - Built NexoPrep - AI Agent,
    🥈 TIT Shrijan • 1st Runner-Up - Built RoomSynapse.ai`,
  },
  {
    year: "2024 – 2025",
    title: "5× Hackathon Finalist",
    detail: "Repeat finalist across national hackathons — shipping AI systems under 24h.",
  },
  {
    year: "2024",
    title: "Cryptography Research Publication",
    detail: "Published research-style report exploring cryptographic unqiue usecase in mordern mathematics.",
  },
  {
    year: "2024",
    title: "Sage Annual Student Award",
    detail: "Engineering Research Award for Column Writing winner and Report Publication.",
  },
];

export const experience = [
  {
    role: "Product Engineering Intern",
    company: "MASAI (IIT Collaboration)",
    period: "2025",
    description:
      "Built prototype systems and backend workflows for an AI-product line — shipping modern stacks with a strong product-engineering mindset.",
    points: [
      "Backend workflow design",
      "Prototype shipping cadence",
      "Cross-functional collaboration with IIT researchers",
    ],
  },

  {
    role: "Campus Mantri",
    company: "GeeksforGeeks",
    period: "2026",
    description:
      "Selected as a GeeksforGeeks Campus Mantri to lead technical initiatives, organize events, and build an active developer community through outreach and campus programs.",
    points: [
      "Community Leadership",
      "Technical Events",
      "Developer Relations",
      "Campus Outreach",
      "Student Engagement",
      "Brand Advocacy",
    ],

    link: "https://www.linkedin.com/posts/vishwas-namdeo-70a6a32b7_geeksforgeeks-campusmantri-studentambassador-share-7475826154386595840-H7I2/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEwZOjoBW-NYj8WTeNNW78gDTCT9kpSnmy0"
  },



  
];

type Social = {
  label: string;
  href: string;
  Icon: LucideIcon;
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishwas-namdeo-70a6a32b7/",
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/vishwasnamdeo69-commits",
    Icon: Github,
  },
  {
    label: "Email",
    href: "mailto:vishwasnamdeo69@gmail.com",
    Icon: Mail,
  },
];

export const contactEmail = "vishwasnamdeo69@gmail.com";