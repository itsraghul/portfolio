import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { SHARE_IMAGES } from "@/constants";
import WrappedExperience from "@/components/experience/WrappedExperience";
import { experience } from "@/constants/experience";

export const metadata: Metadata = {
  title: "Experience — Career Wrapped",
  description:
    "Explore Raghul S's engineering journey across Velt, Zoho, and Microsoft — presented as an interactive Spotify Wrapped story.",
  openGraph: {
    title: "Experience — Career Wrapped · Raghul S",
    description:
      "Explore Raghul S's engineering journey across Velt, Zoho, and Microsoft — presented as an interactive Spotify Wrapped story.",
    url: "https://raghuls.dev/experience",
    images: SHARE_IMAGES,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://raghuls.dev" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Experience",
      item: "https://raghuls.dev/experience",
    },
  ],
};

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <WrappedExperience experiences={experience} />
    </>
  );
}
