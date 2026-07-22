import type { Metadata } from "next";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { CtaSection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore industries at Expo Ghazipur 2026 including agriculture, MSME, manufacturing, technology and more.",
};

export default function IndustriesPage() {
  return (
    <>
      <IndustriesGrid showCta={false} />
      <CtaSection />
    </>
  );
}
