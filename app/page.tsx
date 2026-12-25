import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import HeroSection from "@/components/landing/HeroSection";
import FeaturedWork from "@/components/landing/FeaturedWork";
import ExperienceBrief from "@/components/landing/ExperienceBrief";
import { SITE_URL } from "@/constants";

export const metadata: Metadata = {
  title: "Raghul S — Founding Software Engineer @ Velt",
  description:
    "Founding Software Engineer at Velt crafting real-time collaboration platforms, AI-powered workflow automation, and high-scale distributed backends.",
  openGraph: {
    title: "Raghul S — Founding Software Engineer @ Velt",
    description:
      "Founding Software Engineer at Velt crafting real-time collaboration platforms, AI-powered workflow automation, and high-scale distributed backends.",
    url: SITE_URL,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Raghul S",
  jobTitle: "Founding Software Engineer",
  worksFor: { "@type": "Organization", name: "Velt" },
  url: SITE_URL,
  sameAs: [
    "https://www.linkedin.com/in/raghul-s25",
    "https://www.github.com/itsraghul",
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={personSchema} />
      <HeroSection />
      <FeaturedWork />
      <ExperienceBrief />
    </>
  );
}
