export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string[];
  technologies: string[];
  highlights?: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "associate-snapsofts",
    company: "Snapsofts Technology Pvt. Ltd.",
    position: "Associate Software Engineer",
    location: "Pune",
    startDate: "Jul 2026",
    endDate: null,
    current: true,
    description: [
      "Developed InvoiceFlow, a multi-tenant SaaS invoice and billing platform (Next.js, Node.js, Express.js, Prisma ORM, MySQL), deployed to a VPS with Nginx and PM2.",
      "Building SnapStore, a Windows offline store and inventory desktop app (React, TypeScript, Tailwind CSS, Tauri, .NET/SQLite backend).",
      "Designed, documented, and maintained RESTful APIs with Express.js and Prisma ORM; modeled MySQL schemas for production business applications.",
      "Implemented JWT-based authentication and role-based access control (RBAC), owning features end-to-end from database design to UI.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "Prisma",
      "MySQL",
      "TypeScript",
      "Tailwind CSS",
      "Tauri",
      ".NET",
      "Nginx",
      "PM2",
    ],
    highlights: [
      "Multi-tenant architecture with 100% uptime",
      "RESTful API design & documentation",
      "JWT + RBAC implementation",
      "Production-grade database schemas",
      "VPS deployment & DevOps",
    ],
  },
  {
    id: "intern-snapsofts",
    company: "Snapsofts Technology Pvt. Ltd.",
    position: "Software Engineer Intern",
    location: "Pune",
    startDate: "Feb 2026",
    endDate: "Jun 2026",
    current: false,
    description: [
      "Built core modules of the SilverLeaf Pathology Lab Management System: patient management, billing, PDF report generation.",
      "Implemented JWT auth and RBAC for secure multi-branch deployments.",
      "Designed and documented REST APIs with Express.js, integrated Prisma ORM, configured Nodemailer for automated email workflows.",
    ],
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "Prisma",
      "MySQL",
      "JWT",
      "bcryptjs",
      "Nodemailer",
      "jsPDF",
    ],
    highlights: [
      "Patient & visit lifecycle management",
      "Test ordering & billing system",
      "PDF report generation",
      "Role-based access control",
      "Automated email notifications",
    ],
  },
];
