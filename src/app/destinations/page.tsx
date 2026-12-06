"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import {
  ArrowRight,
  MapPin,
  Search,
  X,
  Compass,
  Coins,
  Clock,
  Sparkles,
} from "lucide-react";
import {
  COUNTRY_DESTINATIONS,
  DESTINATION_CATEGORIES,
  DESTINATIONS,
} from "@/data/travelData";

export default function DestinationsPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  // Category counts based on COUNTRY_DESTINATIONS
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: COUNTRY_DESTINATIONS.length };
    DESTINATION_CATEGORIES.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = COUNTRY_DESTINATIONS.filter(
          (d) => d.category === cat
        ).length;
      }
    });
    return counts;
  }, []);

  // Filtered destinations list
  const filteredDestinations = useMemo(() => {
    return COUNTRY_DESTINATIONS.filter((dest) => {
      const matchesCategory =
        selectedCategory === "All" || dest.category === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        dest.title.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.description.toLowerCase().includes(q) ||
        (dest.capital && dest.capital.toLowerCase().includes(q)) ||
        dest.featuredExperiences.some((exp) => exp.toLowerCase().includes(q));

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setMousePos(null)}
      className="min-h-screen bg-editorial-ivory text-[#171916] flex flex-col relative overflow-hidden"
    >
      {/* Interactive Mouse-Following Warm Gold Spotlight */}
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

      <main className="flex-grow pt-28 md:pt-36 pb-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <p className="font-eyebrow text-xs tracking-[0.25em] text-[#4E5848] mb-3">
              GLOBAL SANCTUARIES & EXPEDITIONS
            </p>
            <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#171916] font-bold uppercase tracking-[0.02em] leading-[1.05] mb-5">
              Explore Our Destinations
            </h1>
            <p className="text-[#171916]/75 text-base sm:text-lg leading-relaxed font-sans font-light">
              From imperial Danube capitals and sun-drenched Mediterranean
              havens to secluded Indian Ocean atolls and mist-veiled Asian
              kingdoms. Browse all {COUNTRY_DESTINATIONS.length} hand-crafted
              country escapes curated by Avoir Travel.
            </p>
          </div>

          {/* Interactive Filters & Search Bar */}
          <div className="bg-[#EDE7DE] rounded-sm p-4 sm:p-6 mb-12 border border-[#171916]/10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Region Filter Tabs */}
              <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
                {DESTINATION_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  const count = categoryCounts[cat] || 0;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-sm text-xs font-condensed font-bold tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? "bg-[#171916] text-[#F4F0E7] shadow-sm"
                          : "bg-transparent text-[#171916]/75 hover:bg-[#171916]/5 hover:text-[#171916]"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                          isActive
                            ? "bg-[#B79A70] text-[#171916]"
                            : "bg-[#171916]/10 text-[#171916]/70"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative min-w-[260px] sm:min-w-[320px]">
                <Search className="w-4 h-4 text-[#171916]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search countries, cities, experiences..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F4F0E7] border border-[#171916]/15 rounded-sm pl-9 pr-9 py-2 text-xs sm:text-sm text-[#171916] placeholder-[#171916]/40 focus:outline-none focus:border-[#B79A70] transition-colors font-sans"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#171916]/40 hover:text-[#171916] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Results Count Banner */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#171916]/10 text-xs text-[#171916]/60 font-sans">
              <span>
                Showing{" "}
                <strong className="text-[#171916] font-semibold">
                  {filteredDestinations.length}
                </strong>{" "}
                {filteredDestinations.length === 1
                  ? "destination"
                  : "destinations"}
                {selectedCategory !== "All" && ` in ${selectedCategory}`}
                {searchQuery && ` matching "${searchQuery}"`}
              </span>
              {(selectedCategory !== "All" || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-[#B79A70] hover:text-[#171916] font-condensed font-bold uppercase tracking-wider text-[11px] underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Destinations Grid */}
          {filteredDestinations.length === 0 ? (
            <div className="text-center py-20 bg-[#EDE7DE] rounded-sm border border-[#171916]/10 p-8">
              <Compass className="w-12 h-12 text-[#B79A70] mx-auto mb-4 opacity-75" />
              <h3 className="font-condensed text-2xl uppercase tracking-wide text-[#171916] font-bold mb-2">
                No Destinations Found
              </h3>
              <p className="text-[#171916]/70 text-sm max-w-md mx-auto mb-6 font-sans">
                We couldn&apos;t find any destination matching your current
                filter. Try adjusting your search keywords or browsing all
                regions.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="btn-gold px-6 py-2.5 rounded-sm text-xs font-condensed font-bold tracking-[0.14em] uppercase cursor-pointer"
              >
                View All Destinations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="group bg-[#EDE7DE]/95 backdrop-blur-sm rounded-sm overflow-hidden border border-[#171916]/10 shadow-sm hover-card-lift flex flex-col"
                >
                  {/* Card Image */}
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="relative h-[240px] sm:h-[260px] overflow-hidden block"
                  >
                    <Image
                      src={dest.image}
                      alt={dest.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 group-hover:from-black/85 transition-colors duration-300" />

                    {/* Top Region & Best Time Tags */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="text-[10px] tracking-[0.16em] uppercase font-condensed font-bold text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10">
                        {dest.category}
                      </span>
                      <span className="text-[10px] tracking-wider uppercase font-sans font-medium text-white/90 bg-black/50 backdrop-blur-md px-2 py-1 rounded-sm border border-white/10 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-[#B79A70]" />
                        <span>{dest.bestTimeToVisit}</span>
                      </span>
                    </div>

                    {/* Bottom Title Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <h3 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-wide leading-tight text-[#F4F0E7] group-hover:text-[#B79A70] transition-colors duration-300">
                        {dest.title}
                      </h3>
                      <p className="text-white/75 text-xs font-sans line-clamp-1 mt-1 font-light">
                        {dest.subtitle}
                      </p>
                    </div>
                  </Link>

                  {/* Card Content Body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                    <div>
                      {/* Metadata Chips: Capital, Currency, Time */}
                      {(dest.capital || dest.currency || dest.timeDifference) && (
                        <div className="flex flex-wrap items-center gap-2 mb-4 text-[11px] font-sans text-[#171916]/70">
                          {dest.capital && (
                            <span className="inline-flex items-center gap-1 bg-[#F4F0E7] px-2 py-1 rounded-sm border border-[#171916]/10">
                              <MapPin className="w-3 h-3 text-[#B79A70]" />
                              <span>{dest.capital}</span>
                            </span>
                          )}
                          {dest.currency && (
                            <span className="inline-flex items-center gap-1 bg-[#F4F0E7] px-2 py-1 rounded-sm border border-[#171916]/10">
                              <Coins className="w-3 h-3 text-[#B79A70]" />
                              <span>{dest.currency.split("(")[0].trim()}</span>
                            </span>
                          )}
                          {dest.timeDifference && (
                            <span className="inline-flex items-center gap-1 bg-[#F4F0E7] px-2 py-1 rounded-sm border border-[#171916]/10">
                              <Clock className="w-3 h-3 text-[#B79A70]" />
                              <span>{dest.timeDifference}</span>
                            </span>
                          )}
                        </div>
                      )}

                      {/* Editorial Description Snippet */}
                      <p className="text-xs sm:text-sm text-[#171916]/80 leading-relaxed font-sans font-light line-clamp-3 mb-5">
                        {dest.description}
                      </p>

                      {/* Signature Highlights */}
                      <div className="mb-6 space-y-1.5 pt-3 border-t border-[#171916]/10">
                        <span className="block text-[10px] font-condensed font-bold uppercase tracking-[0.16em] text-[#4E5848] mb-2">
                          Key Experiences
                        </span>
                        {dest.featuredExperiences.slice(0, 2).map((exp, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#171916]/75 font-sans"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#B79A70] mt-1.5 flex-shrink-0" />
                            <span className="line-clamp-1">{exp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="mt-auto w-full inline-flex items-center justify-between px-4 py-2.5 rounded-sm bg-[#F4F0E7] hover:bg-[#171916] text-[#171916] hover:text-[#F4F0E7] border border-[#171916]/15 hover:border-[#171916] transition-all duration-300 text-xs font-condensed font-bold uppercase tracking-[0.14em] group/btn cursor-pointer"
                    >
                      <span>Explore {dest.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B79A70] transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Regional Gateway Collections Banner */}
          <div className="mt-20 pt-16 border-t border-[#171916]/15">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="font-eyebrow text-xs tracking-[0.25em] text-[#4E5848] mb-2">
                CONTINENTAL OVERVIEWS
              </p>
              <h2 className="font-condensed text-3xl sm:text-4xl text-[#171916] font-bold uppercase tracking-wide">
                Regional Gateway Collections
              </h2>
              <p className="text-[#171916]/70 text-sm mt-2 font-sans font-light">
                Prefer multi-country explorations? Discover our regional umbrella
                portfolios across Europe, the Middle East, South Asia, and the
                Islands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: "Europe Collection",
                  slug: "europe",
                  image:
                    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop",
                  count: "20 Countries",
                },
                {
                  title: "Islands Sanctuary",
                  slug: "islands",
                  image:
                    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
                  count: "3 Island Archipelagos",
                },
                {
                  title: "Middle East Collection",
                  slug: "middle-east",
                  image:
                    "https://images.unsplash.com/photo-1568322445389-f64ac2515020?q=80&w=800&auto=format&fit=crop",
                  count: "4 Arabian Destinations",
                },
                {
                  title: "South Asia Collection",
                  slug: "south-asia",
                  image:
                    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
                  count: "6 Tropical Realms",
                },
              ].map((region) => (
                <Link
                  key={region.slug}
                  href={`/destinations/${region.slug}`}
                  className="group relative h-48 rounded-sm overflow-hidden block shadow-sm hover:shadow-lg transition-all"
                >
                  <Image
                    src={region.image}
                    alt={region.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 group-hover:from-black/90 transition-colors" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <span className="text-[10px] font-condensed font-bold uppercase tracking-wider text-[#B79A70] block mb-1">
                      {region.count}
                    </span>
                    <h3 className="font-condensed text-xl font-bold uppercase tracking-wide text-white group-hover:text-[#B79A70] transition-colors">
                      {region.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bespoke Travel Inquiry Strip */}
          <div className="mt-20 bg-[#171916] text-[#F4F0E7] rounded-sm p-8 sm:p-12 border border-[#B79A70]/30 relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#B79A70]/10 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="font-eyebrow text-xs tracking-[0.25em] text-[#B79A70] mb-3 block">
                CUSTOM INTERNATIONAL TRAVEL
              </span>
              <h2 className="font-condensed text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide leading-tight mb-4">
                Looking for a destination not listed here?
              </h2>
              <p className="text-[#F4F0E7]/80 text-sm sm:text-base font-light font-sans leading-relaxed mb-8">
                Our bespoke travel designers craft private journeys to over 40+
                countries worldwide. From private jet charters to tailored multi-country
                grand tours, tell us your vision and we will curate every detail.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setIsPlanDrawerOpen(true)}
                  className="btn-gold px-8 py-3.5 rounded-sm text-xs font-condensed font-bold tracking-[0.14em] uppercase cursor-pointer shadow-md"
                >
                  Plan a Custom Journey
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-sm text-xs font-condensed font-bold tracking-[0.14em] uppercase text-white hover:text-[#B79A70] border border-white/20 hover:border-[#B79A70] transition-colors"
                >
                  Speak with a Specialist
                </Link>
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
