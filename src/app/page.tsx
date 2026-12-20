import type { Metadata } from "next";
import PortfolioPage from "@/components/portfolio-page";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", ja: "/ja", "x-default": "/" },
  },
};

export default function Page() {
  return <PortfolioPage data={DATA} />;
}
