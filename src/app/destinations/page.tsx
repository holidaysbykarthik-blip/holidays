"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import { ArrowRight, MapPin, Compass } from "lucide-react";
import { DESTINATIONS } from "@/data/travelData";

export default function DestinationsPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F0E7] text-[#171916] flex flex-col">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="font-eyebrow text-xs tracking-[0.25em] text-[#4E5848] mb-3">
              GLOBAL SANCTUARIES
            </p>
            <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#171916] font-bold uppercase tracking-[0.02em] leading-[1.05] mb-6">
              Our Destinations
            </h1>
            <p className="text-[#171916]/75 text-base sm:text-lg leading-relaxed font-sans font-light">
              Carefully chosen corners of the world where culture, dramatic
              landscapes, and peerless luxury converge. Explore our portfolio of
              continents and secluded islands.
            </p>
          </div>

          {/* Destinations Editorial List */}
          <div className="space-y-16">
            {DESTINATIONS.map((dest, index) => (
              <div
                key={dest.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#171916]/10 last:border-0`}
              >
                {/* Image */}
                <div
                  className={`lg:col-span-6 relative h-[360px] sm:h-[420px] rounded-sm overflow-hidden shadow-lg group ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={dest.image}
                    alt={dest.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/50 backdrop-blur-md text-white text-[10px] font-condensed font-bold tracking-[0.16em] uppercase px-3 py-1 rounded-sm border border-white/10">
                      {dest.region}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-6 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.14em] text-[#B79A70] font-condensed font-bold mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Best Time: {dest.bestTimeToVisit}</span>
                  </p>
                  <h2 className="font-condensed text-3xl sm:text-4xl text-[#171916] font-bold uppercase tracking-wide leading-tight mb-4">
                    {dest.title}
                  </h2>
                  <p className="text-[#171916]/80 text-base leading-relaxed mb-6 font-sans font-light">
                    {dest.description}
                  </p>

                  <div className="mb-8">
                    <p className="text-xs font-condensed font-bold uppercase tracking-wider text-[#171916]/70 mb-3">
                      Featured Experiences:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {dest.featuredExperiences.map((exp, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#171916]/80 font-sans"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#B79A70]" />
                          <span>{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] shadow-sm cursor-pointer"
                  >
                    <span>Explore {dest.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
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
