import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import JsonLd from "@/components/JsonLd";
import { SHARE_IMAGES, SITE_URL } from "@/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "Raghul S — Founding Software Engineer at Velt with 3+ years building across web, blockchain, and more. Get to know me.",
  openGraph: {
    title: "About — Raghul S",
    description:
      "Raghul S — Founding Software Engineer at Velt with 3+ years building across web, blockchain, and more.",
    url: `${SITE_URL}/about`,
    images: SHARE_IMAGES,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <AboutContent />
    </>
  );
}
