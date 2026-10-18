"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import {
  Clock,
  ArrowRight,
  CheckCircle2,
  Phone,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { PackageTour, COMPANY_DETAILS } from "@/data/travelData";

export default function PackageDetailClient({ pkg }: { pkg: PackageTour }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `Hello Avoir Travel! I am interested in booking the bespoke package: ${pkg.title} (${pkg.duration}, starting at ${pkg.startingPrice} per person). Please share more details and availability.`
  );

  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative h-[65vh] min-h-[500px] w-full flex items-end pb-16 px-6 md:px-12 overflow-hidden">
          <Image
            src={pkg.image}
            alt={pkg.title}
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171916] via-black/40 to-black/30" />

          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#B79A70] text-[#171916] text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 rounded-sm">
                  {pkg.country}
                </span>
                <span className="text-white/80 text-xs tracking-wider flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#B79A70]" />
                  {pkg.duration}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F4F0E7] mb-4">
                {pkg.title}
              </h1>

              <p className="text-lg text-[#F4F0E7]/85 font-light leading-relaxed">
                {pkg.description}
              </p>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Itinerary, Highlights & Gallery */}
            <div className="lg:col-span-8 space-y-16">
              {/* Overview */}
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#B79A70] font-sans font-semibold mb-3">
                  ITINERARY OVERVIEW
                </p>
                <h2 className="font-serif text-3xl text-[#F4F0E7] mb-6">
                  The Experience
                </h2>
                <p className="text-[#F4F0E7]/80 text-base leading-relaxed">
                  {pkg.overview}
                </p>
              </div>

              {/* Highlights */}
              <div className="bg-[#20241F] border border-white/10 rounded-sm p-8">
                <h3 className="font-serif text-2xl text-[#F4F0E7] mb-6 flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#B79A70]" />
                  <span>Signature Highlights</span>
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pkg.tourHighlights.map((hl, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#B79A70] flex-shrink-0 mt-1" />
                      <span className="text-sm text-[#F4F0E7]/85 leading-relaxed">
                        {hl}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day-by-Day Itinerary */}
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#B79A70] font-sans font-semibold mb-3">
                  CURATED TIMELINE
                </p>
                <h2 className="font-serif text-3xl text-[#F4F0E7] mb-8">
                  Day-by-Day Journey
                </h2>

                <div className="space-y-6">
                  {pkg.itinerary.map((day) => (
                    <div
                      key={day.day}
                      className="border border-white/10 bg-[#20241F]/60 rounded-sm p-6 sm:p-8 transition-colors hover:border-[#B79A70]/40"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-8 rounded-full bg-[#B79A70]/20 text-[#B79A70] text-xs font-semibold flex items-center justify-center font-sans">
                          {day.day}
                        </span>
                        <h4 className="font-serif text-xl sm:text-2xl text-[#F4F0E7]">
                          Day {day.day}: {day.title}
                        </h4>
                      </div>
                      <p className="text-sm sm:text-base text-[#F4F0E7]/75 leading-relaxed pl-11">
                        {day.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What's Included */}
              <div className="bg-[#EDE7DE] text-[#171916] rounded-sm p-8 sm:p-10">
                <h3 className="font-serif text-2xl text-[#171916] mb-6 flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#9E825A]" />
                  <span>What’s Included in Your Journey</span>
                </h3>
                <ul className="space-y-3">
                  {pkg.included.map((inc, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B79A70] mt-2 flex-shrink-0" />
                      <span className="text-sm leading-relaxed text-[#171916]/85">
                        {inc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Floating Booking Card */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-[#EDE7DE] text-[#171916] rounded-sm p-8 shadow-2xl border border-white/30">
                <div className="mb-6 pb-6 border-b border-[#171916]/10">
                  <span className="block text-xs uppercase tracking-wider text-[#171916]/60">
                    Pricing starts from
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#171916]">
                      {pkg.startingPrice}
                    </span>
                    <span className="text-xs text-[#171916]/60">per person</span>
                  </div>
                  <p className="text-xs text-[#171916]/50 mt-1">
                    *Taxes included, customized according to season & group size
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-xs py-2 border-b border-[#171916]/10">
                    <span className="text-[#171916]/60">Duration</span>
                    <span className="font-semibold text-[#171916]">
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-2 border-b border-[#171916]/10">
                    <span className="text-[#171916]/60">Destination</span>
                    <span className="font-semibold text-[#171916]">
                      {pkg.country}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-2 border-b border-[#171916]/10">
                    <span className="text-[#171916]/60">Travel Style</span>
                    <span className="font-semibold text-[#171916]">
                      Tailor-made Luxury
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsPlanDrawerOpen(true)}
                  className="w-full bg-[#B79A70] hover:bg-[#9E825A] text-[#171916] font-medium py-3.5 rounded-sm text-sm tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md mb-3"
                >
                  <span>Request Custom Itinerary</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber.replace("+", "")}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-sm font-medium text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Chat with Specialist</span>
                </a>

                <div className="mt-6 pt-6 border-t border-[#171916]/10 text-center">
                  <p className="text-xs text-[#171916]/60">
                    Need immediate assistance? Call us at
                  </p>
                  <a
                    href={COMPANY_DETAILS.phoneTel}
                    className="text-xs font-semibold text-[#171916] hover:text-[#B79A70] transition-colors"
                  >
                    {COMPANY_DETAILS.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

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
