import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CommerceCapabilities } from "@/components/sections/commerce-capabilities";
import { ExperiencePreview } from "@/components/sections/experience-preview";
import { RoadmapPreview } from "@/components/sections/roadmap-preview";
import { TechMarquee } from "@/components/sections/tech-marquee";

export const metadata: Metadata = {
  title: "Rajesh Gandhar — Full Stack Commerce Engineer",
  description:
    "Full Stack Commerce Engineer building scalable eCommerce and marketplace platforms. VedaGlow, Real Estate Marketplace, and more.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <FeaturedProjects />
      <div className="section-divider" />
      <CommerceCapabilities />
      <div className="section-divider" />
      <ExperiencePreview />
      <div className="section-divider" />
      <RoadmapPreview />
    </>
  );
}
