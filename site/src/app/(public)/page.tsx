import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CommerceCapabilities } from "@/components/sections/commerce-capabilities";
import { ExperiencePreview } from "@/components/sections/experience-preview";
import { RoadmapPreview } from "@/components/sections/roadmap-preview";

export const metadata: Metadata = {
  title: "Rajesh Gandhar — Full Stack Commerce Engineer",
  description:
    "Full Stack Commerce Engineer building scalable eCommerce and marketplace platforms. VedaGlow, Real Estate Marketplace, and more.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <CommerceCapabilities />
      <ExperiencePreview />
      <RoadmapPreview />
    </>
  );
}
