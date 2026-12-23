import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import AppProvider from "@/components/providers/AppProvider";
import { SHARE_IMAGES } from "@/constants";
import { SpeedInsights } from "@vercel/speed-insights/next";

const monaSans = localFont({
  src: "./fonts/MonaSansVF.woff2",
  variable: "--font-mona-sans",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raghuls.dev"),
  title: {
    default: "Raghul S — Founding Software Engineer @ Velt",
    template: "%s — Raghul S",
  },
  description:
    "Raghul S is a Founding Software Engineer at Velt crafting real-time collaboration platforms, AI-powered workflow automation, and high-scale distributed backends.",
  authors: [{ name: "Raghul S", url: "https://raghuls.dev" }],
  keywords: [
    "Raghul S",
    "software engineer",
    "founding engineer",
    "Velt",
    "full stack",
    "React",
    "Next.js",
    "TypeScript",
    "portfolio",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://raghuls.dev",
    siteName: "Raghul S",
    title: "Raghul S — Founding Software Engineer @ Velt",
    description:
      "Founding Software Engineer at Velt building real-time collaboration, AI workflows, and distributed systems.",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Raghul S — Founding Software Engineer @ Velt",
    description:
      "Founding Software Engineer at Velt building real-time collaboration, AI workflows, and distributed systems.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${monaSans.variable} ${geistMono.variable} flex flex-col min-h-screen`}
      >
        <AppProvider>
          <NavBar />
          <main className="flex-1 w-full pt-[var(--nav-h)]">{children}</main>
          <Footer />
        </AppProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
