import type { Metadata } from "next";

import EducationSection from "@/components/credentials/EducationSection";
import CertificationsSection from "@/components/credentials/CertificationsSection";
import AchievementsSection from "@/components/credentials/AchievementsSection";
import ResumeSection from "@/components/credentials/ResumeSection";

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Explore my educational background, professional certifications, academic achievements, and resume.",
};

const sections = [
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Resume", href: "#resume" },
];

export default function CredentialsPage() {
  return (
    <section className="site-container py-16 sm:py-20 md:py-24">
      {/* Page Introduction */}
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs font-bold tracking-[2px] text-accent">
          MY BACKGROUND
        </p>

        <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Credentials<span className="text-accent">.</span>
        </h1>

        <p className="text-base leading-relaxed text-muted sm:text-lg">
          A collection of my academic background, professional certifications,
          achievements, and qualifications.
        </p>
      </div>

      {/* Section Navigation */}
      <nav
        aria-label="Credentials sections"
        className="mb-14 flex flex-wrap gap-3 border-b border-border pb-6"
      >
        {sections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {section.name}
          </a>
        ))}
      </nav>

      {/* Credentials Sections */}
      <div className="space-y-20 sm:space-y-24">
        <EducationSection />
        <CertificationsSection />
        <AchievementsSection />
        <ResumeSection />
      </div>
    </section>
  );
}
