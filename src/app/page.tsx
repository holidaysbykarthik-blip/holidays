"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StartYourJourneySection from "@/components/StartYourJourneySection";
import DestinationsSection from "@/components/DestinationsSection";
import CuratedPackagesSection from "@/components/CuratedPackagesSection";
import AvoirExperienceSection from "@/components/AvoirExperienceSection";
import EnquirySection from "@/components/EnquirySection";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";

export default function HomePage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col font-sans selection:bg-[#B79A70] selection:text-[#171916]">
      {/* Fixed Luxury Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow">
        {/* Full-screen Cinematic Hero */}
        <Hero onOpenPlanTrip={() => setIsPlanDrawerOpen(true)} />

        {/* Start Your Journey (Interactive Black Tomato 5-Column Inspiration Grid) */}
        <StartYourJourneySection />

        {/* Discover Our Destinations (Warm Ivory 6-Column Layout) */}
        <DestinationsSection />

        {/* Curated International Packages (Forest Black 3-Card Carousel) */}
        <CuratedPackagesSection />

        {/* The Avoir Experience (Terrace Photography & 5 Luxury Pillars) */}
        <AvoirExperienceSection
          onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
        />

        {/* Plan Your Journey (Yacht Backdrop & Ivory Floating Form) */}
        <EnquirySection />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Global Interactive Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <PlanTripDrawer
        isOpen={isPlanDrawerOpen}
        onClose={() => setIsPlanDrawerOpen(false)}
      />
    </div>
  );
}
