export interface ProjectLink {
  live?: string;
  github?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: number;
  status: "completed" | "in-progress" | "concept";
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  role: string;
  links: ProjectLink;
  screenshots?: string[];
  accentColor: string;
}

export const projects: Project[] = [
  {
    slug: "invoiceflow",
    title: "InvoiceFlow",
    tagline: "Multi-tenant SaaS invoice & billing management system",
    year: 2026,
    status: "completed",
    problem:
      "Businesses, hospitals, clinics, and retail stores lack a unified, secure platform for managing invoices, customers, and billing workflows with multi-tenant support.",
    solution:
      "Built a scalable, production-ready SaaS platform with Next.js frontend, Node.js/Express backend, and MySQL database. Features secure JWT authentication, role-based access control, invoice lifecycle management, PDF generation, and taxation support.",
    features: [
      "Multi-tenant architecture with tenant isolation",
      "Customer & invoice management",
      "Complete invoice lifecycle (draft, sent, paid, overdue)",
      "Taxation & discount support",
      "PDF generation & export",
      "Real-time dashboard & analytics",
      "JWT authentication & RBAC",
      "RESTful API documentation",
    ],
    stack: [
      "Next.js 14+",
      "Node.js",
      "Express.js",
      "MySQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Framer Motion",
      "Nginx",
      "PM2",
    ],
    role: "Full-Stack Developer",
    links: {
      live: "TODO: Add demo link",
      github: "TODO: Add GitHub repo",
    },
    accentColor: "#00d9ff",
  },
  {
    slug: "silverleaf",
    title: "SilverLeaf Pathology",
    tagline: "Lab management system for diagnostics and pathology",
    year: 2026,
    status: "completed",
    problem:
      "Pathology labs struggle with fragmented systems for patient registration, test ordering, result entry, billing, and multi-branch reporting.",
    solution:
      "Developed a full-stack lab management system with React frontend, Vite build tool, Node.js backend, and Express.js APIs. Implements JWT authentication, RBAC for multi-role access (admin, lab staff, doctor), PDF report generation, and automated email notifications.",
    features: [
      "Patient registration & visit management",
      "Test ordering & categorization",
      "Result entry & tracking",
      "PDF report generation (jsPDF)",
      "Multi-branch billing & reporting",
      "Role-based access control (Admin, Lab Staff, Doctor)",
      "Automated email notifications (Nodemailer)",
      "Real-time dashboard with Recharts",
    ],
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Recharts",
      "Node.js",
      "Express.js",
      "MySQL",
      "Prisma ORM",
      "JWT",
      "bcryptjs",
      "jsPDF",
      "Nodemailer",
    ],
    role: "Full-Stack Developer (Intern → Associate)",
    links: {
      live: "TODO: Add demo link",
      github: "TODO: Add GitHub repo",
    },
    accentColor: "#c084fc",
  },
  {
    slug: "snapstore",
    title: "SnapStore",
    tagline: "Windows offline store & inventory management desktop app",
    year: 2026,
    status: "in-progress",
    problem:
      "Retail stores and warehouses need an offline-first desktop application for store, inventory, and production material management without cloud dependency.",
    solution:
      "Building a Windows desktop application with React, TypeScript, and Tauri frontend paired with a .NET backend and SQLite database. Enables fully offline operation with local data sync.",
    features: [
      "User management & authentication",
      "Vendor management & tracking",
      "Consumable inventory system",
      "Outsource service management",
      "Production material management",
      "Offline-first operation",
      "Local SQLite database",
      "Modern UI with TypeScript & Tailwind",
    ],
    stack: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      ".NET",
      "SQLite",
      "Tauri",
    ],
    role: "Full-Stack Developer",
    links: {
      github: "TODO: Add GitHub repo",
    },
    accentColor: "#00b8e6",
  },
];
