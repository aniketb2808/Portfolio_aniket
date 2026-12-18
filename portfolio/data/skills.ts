export interface Skill {
  category: string;
  items: string[];
  proficiency?: "expert" | "advanced" | "intermediate";
}

export const skills: Skill[] = [
  {
    category: "Frontend",
    items: [
      "React 19",
      "Next.js",
      "Vite",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
      "React Hook Form",
      "Recharts",
      "Lucide React",
    ],
    proficiency: "expert",
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "API Design & Documentation",
      ".NET (working knowledge)",
    ],
    proficiency: "advanced",
  },
  {
    category: "Database",
    items: ["MySQL", "SQL", "Prisma ORM", "SQLite", "Schema Design"],
    proficiency: "advanced",
  },
  {
    category: "Authentication & Security",
    items: ["JWT", "bcryptjs", "RBAC", "Secure API Design"],
    proficiency: "advanced",
  },
  {
    category: "Programming Languages",
    items: ["JavaScript", "TypeScript", "PHP"],
    proficiency: "expert",
  },
  {
    category: "DevOps & Deployment",
    items: [
      "Git",
      "GitHub",
      "Nginx",
      "PM2",
      "VPS Deployment",
      "Linux",
      "MySQL Workbench",
    ],
    proficiency: "advanced",
  },
  {
    category: "Desktop & Native",
    items: ["Tauri", "React Native basics"],
    proficiency: "intermediate",
  },
  {
    category: "Tools & Utilities",
    items: [
      "jsPDF",
      "Nodemailer",
      "Zod",
      "clsx",
      "tailwind-merge",
      "GSAP",
      "Lenis",
    ],
    proficiency: "advanced",
  },
];
