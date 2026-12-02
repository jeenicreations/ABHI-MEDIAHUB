"use client";

import { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection onSelectServiceForContact={setSelectedService} />
      <WhyChooseUsSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection preselectedService={selectedService} />
    </>
  );
}
