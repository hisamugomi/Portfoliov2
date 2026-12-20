import type { Metadata } from "next";
import PortfolioPage from "@/components/portfolio-page";
import { DATA_JA } from "@/data/resume.ja";

const description = `${DATA_JA.headline}。${DATA_JA.description}`;

export const metadata: Metadata = {
  title: { absolute: DATA_JA.name },
  description,
  alternates: {
    canonical: "/ja",
    languages: { en: "/", ja: "/ja", "x-default": "/" },
  },
  openGraph: {
    title: DATA_JA.name,
    description,
    url: `${DATA_JA.url}/ja`,
    siteName: DATA_JA.name,
    locale: "ja_JP",
    type: "website",
  },
};

export default function JapanesePage() {
  return <PortfolioPage data={DATA_JA} />;
}
