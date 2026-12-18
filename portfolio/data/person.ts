export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  github: {
    url: string;
    handle: string;
  };
  linkedin: {
    url: string;
    handle: string;
  };
  tagline: string;
  bio: string;
  avatar?: string;
  resumeUrl?: string;
}

export const profile: Profile = {
  name: "Aniket Murlidhar Barapatre",
  title: "Full-Stack Developer",
  location: "Pune, Maharashtra 411035",
  email: "aniketbarapatre2410@gmail.com",
  phone: "+91 77981 50458",
  github: {
    url: "https://github.com/aniketb2808",
    handle: "aniketb2808",
  },
  linkedin: {
    url: "https://linkedin.com/in/aniket-barapatre-640228315",
    handle: "aniket-barapatre-640228315",
  },
  tagline:
    "Building production-grade business applications with React, Next.js, and Node.js",
  bio: "Full-stack web developer experienced in building production business applications with React, Next.js, Node.js, Express, and Prisma/MySQL. Delivered a multi-tenant invoice & billing SaaS platform and core modules of a live diagnostics lab management system. Comfortable owning a feature end-to-end, from API and database design to polished UI, and quick to pick up new stacks.",
  resumeUrl: "TODO: Add resume PDF",
};
