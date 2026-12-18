import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ProjectHero } from "@/components/sections/project-hero";
import { ProjectOverview } from "@/components/sections/project-overview";
import { ProjectDetails } from "@/components/sections/project-details";
import { ProjectArchitecture } from "@/components/sections/project-architecture";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { ProjectNavigation } from "@/components/sections/project-navigation";

export interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "This project does not exist.",
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.tagline,
    keywords: project.stack.join(", "),
    openGraph: {
      title: project.title,
      description: project.tagline,
      type: "website",
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  // Find next and previous projects for navigation
  const currentIndex = projects.findIndex((p) => p.slug === params.slug);
  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <ProjectHero project={project} />

      {/* Overview Section */}
      <ProjectOverview project={project} />

      {/* Problem, Solution, Features */}
      <ProjectDetails project={project} />

      {/* Architecture Diagram */}
      <ProjectArchitecture slug={project.slug} />

      {/* Gallery */}
      <ProjectGallery project={project} />

      {/* Previous/Next Navigation */}
      <ProjectNavigation
        previousProject={previousProject}
        nextProject={nextProject}
      />
    </div>
  );
}
