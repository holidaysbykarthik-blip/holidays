"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import { ArrowRight, Clock, MapPin, Sparkles } from "lucide-react";
import { PACKAGES } from "@/data/travelData";

export default function JourneysPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  const filteredPackages =
    selectedFilter === "all"
      ? PACKAGES
      : PACKAGES.filter((p) => p.destinationSlug === selectedFilter);

  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="font-eyebrow text-xs tracking-[0.25em] text-[#B79A70] mb-3">
              CURATED ITINERARIES
            </p>
            <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#F4F0E7] font-bold uppercase tracking-[0.02em] leading-[1.05] mb-6">
              Bespoke International Journeys
            </h1>
            <p className="text-[#F4F0E7]/75 text-base sm:text-lg leading-relaxed font-sans font-light">
              Every journey is an immersive narrative designed from scratch.
              Explore our hand-selected signature itineraries across the world’s
              most captivating destinations.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-8">
              {[
                { id: "all", label: "All Journeys" },
                { id: "europe", label: "Europe & Mediterranean" },
                { id: "islands", label: "Pristine Islands" },
                { id: "new-zealand", label: "New Zealand & Oceania" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-sm text-xs font-condensed font-bold tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer ${
                    selectedFilter === tab.id
                      ? "bg-[#B79A70] text-[#171916] shadow-md"
                      : "bg-[#20241F] text-[#F4F0E7]/70 hover:text-[#F4F0E7] hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <Link
                key={pkg.id}
                href={`/journeys/${pkg.slug}`}
                className="group flex flex-col bg-[#EDE7DE] rounded-sm overflow-hidden text-[#171916] shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5"
              >
                <div className="relative w-full h-[280px] overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white text-[#171916] text-[10px] md:text-[11px] font-condensed font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-sm shadow-sm">
                      {pkg.country}
                    </span>
                  </div>
                </div>

                <div className="p-7 flex flex-col justify-between flex-grow">
                  <div>
                    <h2 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#171916] group-hover:text-[#9E825A] transition-colors">
                      {pkg.title}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-[#171916]/60 mt-1 mb-3 font-sans">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{pkg.duration}</span>
                    </div>
                    <p className="text-[#171916]/75 text-sm leading-relaxed mb-6 line-clamp-2 font-sans font-light">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#171916]/10 flex items-center justify-between">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#171916]/50 font-condensed font-bold">
                        From
                      </span>
                      <span className="font-condensed font-bold text-xl text-[#171916] tracking-tight">
                        {pkg.startingPrice}
                      </span>
                      <span className="text-xs text-[#171916]/60 font-light ml-1 font-sans">
                        per person
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#B79A70] group-hover:bg-[#9E825A] text-white flex items-center justify-center transition-all duration-300">
                      <ArrowRight className="w-4 h-4 text-[#171916] group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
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
