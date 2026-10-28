"use client";

import Hero from "@/components/Hero";
import SectionConnector from "@/components/SectionConnector";
import ProjectsForHero from "@/components/ProjectsForHero";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import SuperpowersSection from "@/components/SuperpowersSection";

export default function Home() {
  return (
    <main>
      <Hero />

      <div className="-scale-x-100">
        <SectionConnector nextSectionId="projects" />
      </div>

      <section className="container home-pb">
        <div id="projects">
          <ProjectsForHero />
        </div>

        <SectionConnector nextSectionId="about" />

        <div id="about">
          <AboutSection />
        </div>

        <div className="-scale-x-100">
          <SectionConnector nextSectionId="process" />
        </div>

        <div id="process">
          <ProcessSection />
        </div>

        <SectionConnector nextSectionId="superpowers" variant="center-to-left" />

        <div id="superpowers">
          <SuperpowersSection />
        </div>
      </section>
    </main>
  );
}