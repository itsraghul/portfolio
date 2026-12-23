import type { Metadata } from "next";
import ProjectsContent from "@/components/projects/ProjectsContent";
import JsonLd from "@/components/JsonLd";
import { SHARE_IMAGES } from "@/constants";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "11+ projects built across web, security CLI, arcade games, blockchain, and developer tools by Raghul S — Founding Engineer at Velt.",
  openGraph: {
    title: "Projects — Raghul S",
    description:
      "11+ projects built across web, security CLI, arcade games, blockchain, and developer tools by Raghul S — Founding Engineer at Velt.",
    url: "https://raghuls.dev/projects",
    images: SHARE_IMAGES,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://raghuls.dev" },
    { "@type": "ListItem", position: 2, name: "Projects", item: "https://raghuls.dev/projects" },
  ],
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProjectsContent />
    </>
  );
}
