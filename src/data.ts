export const me = {
  name: "Archi Aggarwal",
  signature: "Archi",
  available: true,
  email: "archiaggarwal26@gmail.com",
  linkedin: "https://www.linkedin.com/in/archi-aggarwal-a65b8b327",
  github: "https://github.com/archiagg26",
  hero: "/images/archi-hero.png",
  resume: "/resume.pdf",
  roles: [
    "Software Engineer",
    "Creative Developer",
    "UI/UX Enthusiast",
    "Professional Overthinker",
    "Curious Human",
  ],
  intro:
    "I’m Archi, a Computer Science Engineering student at IGDTUW in Delhi, India. I love the moment a rough sketch becomes something someone can actually use. Sometimes that means building an app, sometimes it means telling a story through a creative campaign.",
  education: "B.Tech · Computer Science Engineering · IGDTUW",
  graduation: "Class of 2028",
  cgpa: "8.4",
  note: "Somewhere between writing code and making things look pretty, I found my thing.",
  facts: [
    [
      "Delhi",
      "I’m building my little corner of the internet from Delhi, India.",
    ],
    [
      "Design",
      "I love figuring out how an interface should feel, down to the last click.",
    ],
    [
      "Business",
      "Entrepreneurship interests me because it starts with listening to people.",
    ],
  ],
  photos: [
    { src: "", caption: "Delhi, India" },
    { src: "", caption: "Sketches & coffee" },
  ],
};
export const skills = {
  Programming: ["C++", "Python", "JavaScript", "TypeScript"],
  Frontend: ["React", "Tailwind CSS", "HTML", "CSS"],
  Backend: ["FastAPI", "Node.js", "Firebase", "Supabase"],
  "AI/ML": ["Machine Learning", "Gemini API", "NLP"],
  Design: ["Figma", "Canva", "UI/UX Design"],
  Tools: ["Git", "GitHub", "VS Code", "Netlify"],
};
export const wins: {
  title: string;
  result: string;
  date: string;
  photo: string;
  certificate: string;
}[] = [
  ["IGNITE 1.0 Hackathon", "First Place"],
  ["BizTech Ideathon", "Best Girls Track"],
  ["IGDTUW CONN", "Third Place"],
  ["AI by Her", "Round 2"],
  ["Hack4Health", "Top 40"],
  ["Google Cloud", "19 Skill Badges"],
  ["Delhi AI Grind", "Finalist"],
].map(([title, result, date = "", photo = "", certificate = ""]) => ({
  title,
  result,
  date,
  photo,
  certificate,
}));
