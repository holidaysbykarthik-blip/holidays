"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import { ArrowRight, Sparkles, Clock, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { Destination, PackageTour } from "@/data/travelData";
import { EUROPE_CSV_PACKAGES } from "@/data/europeCsvPackages";

export default function DestinationDetailClient({
  dest,
  relatedPackages,
}: {
  dest: Destination;
  relatedPackages: PackageTour[];
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  const csvPackages = EUROPE_CSV_PACKAGES.filter(
    (pkg) => dest.slug === "europe" || pkg.destinations.includes(dest.slug)
  );

  return (
    <div
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setMousePos(null)}
      className="min-h-screen bg-editorial-ivory text-[#171916] flex flex-col relative overflow-hidden"
    >
      {mousePos && (
        <div
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(183, 154, 112, 0.14), transparent 70%)`,
          }}
        />
      )}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow relative z-10">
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

          {/* CSV Packages: Pricing, Places to Visit & Itinerary */}
          {csvPackages.length > 0 && (
            <div className="border-t border-[#171916]/10 pt-16 mt-16">
              <div className="mb-10">
                <p className="font-eyebrow text-xs tracking-[0.25em] text-[#4E5848] mb-2">
                  PRICING & ITINERARIES
                </p>
                <h3 className="font-condensed text-3xl text-[#171916] font-bold uppercase tracking-wide">
                  Available Packages for {dest.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {csvPackages.map((pkg) => {
                  const isOpen = expandedCode === pkg.code;
                  return (
                    <div
                      key={pkg.code}
                      className="bg-[#EDE7DE] rounded-sm border border-[#171916]/10 p-6 flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-[11px] font-condensed font-bold uppercase tracking-[0.16em] bg-[#171916] text-[#F4F0E7] px-2.5 py-1 rounded-sm">
                            {pkg.code}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-[#171916]/70 font-sans">
                            <Clock className="w-3.5 h-3.5 text-[#B79A70]" />
                            {pkg.nights}
                          </span>
                        </div>

                        <h4 className="font-condensed text-xl font-bold uppercase tracking-wide text-[#171916] mb-3">
                          {pkg.title}
                        </h4>

                        <div className="mb-4">
                          <span className="text-[11px] uppercase font-condensed font-bold tracking-wider text-[#4E5848] block mb-1.5">
                            Places to Visit
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {pkg.places.map((place) => (
                              <span
                                key={place}
                                className="inline-flex items-center gap-1 text-xs bg-[#F4F0E7] text-[#171916] px-2.5 py-1 rounded-sm border border-[#171916]/10 font-sans"
                              >
                                <MapPin className="w-3 h-3 text-[#B79A70]" />
                                {place}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#171916]/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-condensed font-bold text-[#171916]/50 block">
                              Tour Cost (Per Pax)
                            </span>
                            <span className="font-condensed font-bold text-lg text-[#171916]">
                              {pkg.price}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCode(isOpen ? null : pkg.code)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-condensed font-bold uppercase tracking-[0.12em] bg-[#B79A70] text-[#171916] px-3.5 py-2 rounded-sm hover:bg-[#a6895f] transition-colors cursor-pointer"
                          >
                            <span>{isOpen ? "Hide Itinerary" : "View Itinerary"}</span>
                            {isOpen ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        {isOpen && (
                          <div className="mt-4 pt-4 border-t border-[#171916]/10 space-y-2.5">
                            {pkg.itinerary.map((item) => (
                              <div
                                key={item.day}
                                className="text-xs font-sans bg-[#F4F0E7] p-3 rounded-sm border border-[#171916]/5"
                              >
                                <span className="font-condensed font-bold uppercase tracking-wider text-[#9E825A] block">
                                  Day {item.day}: {item.title}
                                </span>
                                <p className="text-[#171916]/75 mt-0.5">
                                  {item.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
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
