type Product = {
  title: string;
  category: string;
  description: string;
  features: string[];
  stack: string[];
  live: string;
  github: string;
  canva: string;
  feature: string;
  contribution?: string;
  notice?: string;
};
const products: Product[] = [
  {
    title: "Creovate",
    category: "Full-Stack Web Application",
    description:
      "A creative services and campaign management platform that brings campaign planning, visual branding and client collaboration into one digital workspace.",
    features: [
      "Smart campaign planner",
      "Visual brand kit and content calendar",
      "Client and admin dashboards",
      "Real-time collaboration",
    ],
    stack: ["React", "TypeScript", "Supabase", "Framer Motion", "Vite"],
    contribution:
      "I independently designed and developed the frontend, integrated the backend and built the user workflows.",
    live: "https://creovateeeee.netlify.app/",
    github: "",
    canva: "https://canva.link/z0xui7u6gys2df3",
    feature: "Creative services",
  },
  {
    title: "CreatorLink",
    category: "Creator Economy Platform",
    description:
      "A creator-brand collaboration platform designed to simplify creator discovery, campaign management and trust-based partnerships.",
    features: [
      "Creator and brand profiles",
      "Trust-based creator discovery",
      "Campaign applications",
      "Creator portfolios and collaboration workflows",
    ],
    stack: ["React", "TypeScript", "Supabase", "Zustand", "Tailwind CSS"],
    live: "https://createlinkk.netlify.app/",
    github: "https://github.com/archiagg26/CreateLink",
    canva: "https://canva.link/82lwpq87m4v85tk",
    feature: "Creator sign-in",
  },
  {
    title: "CareDetect",
    category: "AI/ML Research Prototype",
    description:
      "A breast cancer risk assessment research prototype exploring genetic and sweat-based inputs, machine learning and interactive 3D visualizations.",
    notice:
      "Research prototype only. Not a clinically validated diagnostic tool.",
    features: [
      "Risk assessment interface",
      "Machine learning integration",
      "Interactive visualizations",
      "Accessible results presentation",
    ],
    stack: ["Python", "Machine Learning", "React", "3D Visualization"],
    live: "https://shiny-zabaione-457ba4.netlify.app/",
    github: "https://github.com/archiagg26/breastcancer",
    canva: "https://canva.link/728w28t6qirnpzf",
    feature: "Research features",
  },
  {
    title: "CityConnect",
    category: "Civic Technology Platform",
    description:
      "A civic engagement platform that connects citizens with local issue reporting, community events and emergency service discovery.",
    features: [
      "Geotagged civic issue reporting",
      "Administrative approval workflows",
      "Community events and emergency service discovery",
      "AI-powered summaries",
    ],
    stack: ["React", "Firebase", "Gemini API", "Maps"],
    live: "https://cityconnecttt.netlify.app/",
    github: "",
    canva: "https://canva.link/crxeb178v3fgfp8",
    feature: "City issues and events",
  },
];
// Paste public Canva view URLs into canva above. Local PDF decks are detected automatically.
export const projects = products.map((p) => {
  const id = p.title.toLowerCase();
  const base = "/images/projects/" + id;
  return {
    ...p,
    deck: "/decks/" + id + ".pdf",
    video: base + ".webm",
    mobile: base + "-mobile.jpg",
    images: [
      { label: "Homepage", src: base + ".jpg" },
      { label: p.feature, src: base + "-feature.jpg" },
    ],
  };
});
export type Project = (typeof projects)[number];
