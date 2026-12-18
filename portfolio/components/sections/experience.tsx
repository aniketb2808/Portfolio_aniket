"use client";

import { experience } from "@/data/experience";
import { ExperienceTimeline } from "@/components/ui/experience-timeline";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  // Sort experience by start date (most recent first)
  const sortedExperience = [...experience].sort((a, b) => {
    const dateA = new Date(a.startDate).getTime();
    const dateB = new Date(b.startDate).getTime();
    return dateB - dateA;
  });

  return (
    <section id="experience" className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background gradient elements */}
      <div className="absolute top-1/4 left-0 -translate-x-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 translate-x-1/2 w-72 h-72 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20">
          <SectionHeading
            subtitle="My Journey"
            title="Professional Experience"
            description="Building production-grade applications and gaining hands-on experience in full-stack development"
          />
        </div>

        {/* Timeline */}
        <ExperienceTimeline experiences={sortedExperience} />
      </div>
    </section>
  );
}
