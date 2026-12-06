import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import CasesSection from "@/components/sections/CasesSection";
import BookLaunchSection from "@/components/sections/BookLaunchSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ClinicSection from "@/components/sections/ClinicSection";
import ContactSection from "@/components/sections/ContactSection";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, baseOpenGraph } from "@/lib/site";
import { clinicNode, doctorNode, jsonLdGraph, websiteNode } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, url: "/", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={jsonLdGraph(websiteNode(), doctorNode(), clinicNode())} />
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <CasesSection />
      <BookLaunchSection />
      <TestimonialsSection />
      <ClinicSection />
      <ContactSection />
    </main>
  );
}
