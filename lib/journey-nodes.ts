export type JourneyNodeVariant =
  | "home"
  | "campus"
  | "arena"
  | "conference"
  | "winner";

export type JourneyNodeStat = {
  label: string;
  value: string;
};

export type JourneyNode = {
  id: string;
  label: string;
  place: string;
  year: string;
  context: string;
  variant: JourneyNodeVariant;
  highlight?: boolean;
  /** Aesthetic position on visible hemisphere (not GPS) */
  dir: [number, number, number];
  phase: number;
  category: string;
  eventType: string;
  achievement?: string;
  tags: string[];
  highlights: string[];
  stats: JourneyNodeStat[];
  /** Path under /public — swap with your event photos */
  image: string;
  imageAlt: string;
};

/** Semantic journey route (innovation path order) */
export const journeyRoute: string[] = [
  "home",
  "sirt",
  "sagethon",
  "tit-shrijan",
  "mumbai-hacks",
  "india-innovates",
];

/** Scattered across the visible upper-front cap */
export const journeyNodes: JourneyNode[] = [
  {
    id: "home",
    label: "Battle of Build",
    place: "LNCT Bhopal",
    year: "2026",
     context:
    "Winner at Battle of Build — delivering an AI-powered solution under competitive hackathon constraints through rapid prototyping, teamwork, and product-focused execution.",
    variant: "home",
    dir: [-0.5, 0.58, 0.64],
    phase: 0,
    category: "National",
    eventType: "Hackathon Winner",
    achievement: "1st Prize · WINNER",
    tags: ["Winner", "LNCT", "Hackathon"],
    highlights: [
    "1st Prize in Battle of Build",
    "Rapid AI product development",
    ],
    stats: [
      { label: "Result", value: "Winner- 1st Prize" },
      { label: "Venue", value: "LNCT Bhopal" },
    ],
    image: "/images/journey/lnct.jpeg",
    imageAlt: "Origin — Bhopal home base",
  },
  {
    id: "sirt",
    label: "SIRT Bhopal",
    place: "Education · BTech CST",
    year: "2023–2027",
    context: "Academic anchor — computer science and product engineering foundation.",
    variant: "campus",
    dir: [-0.28, 0.64, 0.74],
    phase: 0.4,
    category: "Education",
    eventType: "Academic hub",
    tags: ["Campus", "CST"],
    highlights: ["BTech Computer Science & Technology", "Product engineering base"],
    stats: [
      { label: "Program", value: "BTech CST" },
      { label: "Span", value: "2023–27" },
    ],
    image: "/images/journey/sirt.jpeg",
    imageAlt: "SIRT Bhopal campus",
  },
  {
    id: "sagethon",
    label: "Sagethon",
    place: "SIRT Bhopal",
    year: "2025",
    context: "Campus hackathon — shipping AI prototypes under pressure.",
    variant: "campus",
    dir: [0.02, 0.62, 0.82],
    phase: 1.1,
    category: "Hackathon",
    eventType: "Campus sprint",
    tags: ["Hackathon", "AI"],
    highlights: ["Rapid AI prototypes", "Deadline-driven delivery"],
    stats: [
      { label: "Year", value: "2025" },
      { label: "Result", value: "Under Top 10 Teams" },
    ],
    image: "/images/journey/sagethon.jpeg",
    imageAlt: "Sagethon campus hackathon",
  },
  {
    id: "tit-shrijan",
    label: "TIT Shrijan",
    place: "TIT Bhopal · 1st Runner-Up",
    year: "2026",
    context: "National hackathon milestone — ₹10,000 · engineering systems on stage.",
    variant: "winner",
    highlight: true,
    dir: [0.26, 0.66, 0.72],
    phase: 0.7,
    category: "National",
    eventType: "Hackathon · Runner-up",
    achievement: "1st Runner-Up · ₹10,000",
    tags: ["Winner", "National"],
    highlights: ["National engineering systems", "Competitive AI build on stage"],
    stats: [
      { label: "Result", value: "1st Runner-Up" },
      { label: "Prize", value: "₹10,000" },
    ],
    image: "/images/hackathon-tit-shrijan.jpg",
    imageAlt: "TIT Shrijan 2026 — 1st Runner-Up on stage",
  },
  {
    id: "mumbai-hacks",
    label: "Mumbai Hacks",
    place: "NESCO Mumbai",
    year: "2025",
    context: "Innovation arena — building at scale with teams from across India.",
    variant: "arena",
    dir: [0.48, 0.56, 0.68],
    phase: 1.8,
    category: "National",
    eventType: "Innovation arena",
    tags: ["Mumbai", "Scale"],
    highlights: ["Cross-India collaboration", "Large-scale execution"],
    stats: [
      { label: "Venue", value: "NESCO" },
      { label: "Scale", value: "National" },
    ],
    image: "/images/journey/mumbai-hacks.jpeg",
    imageAlt: "Mumbai Hacks innovation arena",
  },
  {
    id: "india-innovates",
    label: "India Innovates",
    place: "Bharat Mandapam, Delhi",
    year: "2025",
    context: "Premier national stage — civic-tech and AI systems in the capital.",
    variant: "conference",
    dir: [0.54, 0.6, 0.58],
    phase: 2.4,
    category: "Summit",
    eventType: "National innovation summit",
    tags: ["Delhi", "Civic AI"],
    highlights: ["Semantic AI workflows", "Civic-tech in the capital"],
    stats: [
      { label: "Stage", value: "National" },
      { label: "Theme", value: "Civic AI" },
    ],
    image: "/images/journey/india-innovates.jpeg",
    imageAlt: "India Innovates — Bharat Mandapam Delhi",
  },
];

export function getJourneyNode(id: string | null) {
  if (!id) return null;
  return journeyNodes.find((n) => n.id === id) ?? null;
}
