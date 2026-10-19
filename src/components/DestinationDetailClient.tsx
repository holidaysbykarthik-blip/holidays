"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import { ArrowRight, Sparkles, Clock } from "lucide-react";
import { Destination, PackageTour } from "@/data/travelData";

export default function DestinationDetailClient({
  dest,
  relatedPackages,
}: {
  dest: Destination;
  relatedPackages: PackageTour[];
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F0E7] text-[#171916] flex flex-col">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow">
        {/* Cinematic Destination Hero */}
        <div className="relative h-[65vh] min-h-[500px] w-full flex items-end pb-16 px-6 md:px-12 overflow-hidden">
          <Image
            src={dest.image}
            alt={dest.title}
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171916] via-black/35 to-black/30" />

          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="max-w-3xl text-[#F4F0E7]">
              <span className="font-eyebrow text-xs tracking-[0.25em] text-[#B79A70] mb-3 block">
                {dest.region}
              </span>
              <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 font-bold uppercase tracking-[0.02em]">
                {dest.title}
              </h1>
              <p className="text-lg text-[#F4F0E7]/85 font-light leading-relaxed font-sans">
                {dest.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Overview & Experiences */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            <div className="lg:col-span-8">
              <p className="font-eyebrow text-xs tracking-[0.25em] text-[#4E5848] mb-3">
                ABOUT THE REGION
              </p>
              <h2 className="font-condensed text-3xl sm:text-4xl text-[#171916] font-bold uppercase tracking-wide mb-6">
                Discover {dest.title} with Avoir
              </h2>
              <p className="text-[#171916]/80 text-base sm:text-lg leading-relaxed mb-8 font-sans font-light">
                {dest.description}
              </p>

              {/* Featured Experiences */}
              <div className="bg-[#EDE7DE] rounded-sm p-8 border border-[#171916]/10">
                <h3 className="font-condensed text-2xl text-[#171916] font-bold uppercase tracking-wide mb-5 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#B79A70]" />
                  <span>Unmissable Moments Hand-Crafted for You</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                  {dest.featuredExperiences.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B79A70] mt-2 flex-shrink-0" />
                      <span className="text-sm text-[#171916]/85 font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Practical Travel Info Box */}
            <div className="lg:col-span-4 bg-[#EDE7DE] p-8 rounded-sm border border-[#171916]/10 shadow-sm">
              <h3 className="font-condensed text-xl text-[#171916] font-bold uppercase tracking-wide mb-5 border-b border-[#171916]/10 pb-3">
                Key Travel Details
              </h3>
              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                    Best Time to Visit
                  </span>
                  <span className="font-semibold text-[#171916] font-sans">
                    {dest.bestTimeToVisit}
                  </span>
                </div>
                <div>
                  <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                    Travel Style
                  </span>
                  <span className="font-semibold text-[#171916] font-sans">
                    Private Chauffeured & Curated
                  </span>
                </div>
                {dest.capital && (
                  <div>
                    <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                      Capital City
                    </span>
                    <span className="font-semibold text-[#171916] font-sans">
                      {dest.capital}
                    </span>
                  </div>
                )}
                {dest.currency && (
                  <div>
                    <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                      Currency
                    </span>
                    <span className="font-semibold text-[#171916] font-sans">
                      {dest.currency}
                    </span>
                  </div>
                )}
                {dest.language && (
                  <div>
                    <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                      Official Language
                    </span>
                    <span className="font-semibold text-[#171916] font-sans">
                      {dest.language}
                    </span>
                  </div>
                )}
                {dest.timeDifference && (
                  <div>
                    <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                      Time Zone
                    </span>
                    <span className="font-semibold text-[#171916] font-sans">
                      {dest.timeDifference}
                    </span>
                  </div>
                )}
                <div>
                  <span className="text-[#171916]/50 block uppercase tracking-wider text-[11px] font-condensed font-bold">
                    Tailor-made Options
                  </span>
                  <span className="font-semibold text-[#171916] font-sans">
                    Custom lengths (5 to 21+ days)
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsPlanDrawerOpen(true)}
                className="w-full btn-gold py-3.5 rounded-sm text-xs tracking-[0.14em] font-bold uppercase transition-colors mt-8 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Plan a Trip to {dest.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Related Packages */}
          {relatedPackages.length > 0 && (
            <div>
              <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#171916]/10">
                <div>
                  <p className="font-eyebrow text-xs tracking-[0.25em] text-[#4E5848] mb-2">
                    SIGNATURE ITINERARIES
                  </p>
                  <h3 className="font-condensed text-3xl text-[#171916] font-bold uppercase tracking-wide">
                    Packages in {dest.title}
                  </h3>
                </div>
                <Link
                  href="/journeys"
                  className="text-xs uppercase tracking-[0.14em] font-condensed font-bold text-[#171916] hover:text-[#B79A70] transition-colors"
                >
                  View All Packages &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPackages.map((pkg) => (
                  <Link
                    key={pkg.id}
                    href={`/journeys/${pkg.slug}`}
                    className="group flex flex-col bg-[#EDE7DE] rounded-sm overflow-hidden text-[#171916] shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative w-full h-[240px] overflow-hidden">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-3 left-3">
                        <span className="bg-white text-[#171916] text-[10px] font-condensed font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-sm shadow-sm">
                          {pkg.country}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-grow">
                      <div>
                        <h4 className="font-condensed text-xl font-bold uppercase tracking-wide text-[#171916] group-hover:text-[#9E825A] transition-colors">
                          {pkg.title}
                        </h4>
                        <div className="flex items-center gap-1.5 text-xs text-[#171916]/60 mt-1 mb-2 font-sans">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{pkg.duration}</span>
                        </div>
                        <p className="text-xs text-[#171916]/75 line-clamp-2 mb-4 font-sans font-light">
                          {pkg.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#171916]/10 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-condensed font-bold text-[#171916]/50 block">
                            From
                          </span>
                          <span className="font-condensed font-bold text-base text-[#171916]">
                            {pkg.startingPrice}
                          </span>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-[#B79A70] text-[#171916] flex items-center justify-center">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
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
