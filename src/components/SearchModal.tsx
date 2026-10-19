"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowRight, MapPin, Compass } from "lucide-react";
import { DESTINATIONS, PACKAGES } from "@/data/travelData";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredDestinations = DESTINATIONS.filter(
    (d) =>
      d.title.toLowerCase().includes(query.toLowerCase()) ||
      d.region.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase()) ||
      (d.capital && d.capital.toLowerCase().includes(query.toLowerCase())) ||
      (d.category && d.category.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredPackages = PACKAGES.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.country.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#171916]/95 backdrop-blur-xl flex flex-col items-center justify-start pt-20 sm:pt-28 px-6 animate-in fade-in duration-300">
      <div className="max-w-3xl w-full">
        {/* Top Bar with Close button */}
        <div className="flex items-center justify-between pb-6 border-b border-white/15">
          <div className="flex items-center gap-3 w-full">
            <Search className="w-6 h-6 text-[#B79A70]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, countries, or journeys..."
              className="w-full bg-transparent text-xl sm:text-2xl font-sans text-[#F4F0E7] placeholder:text-[#F4F0E7]/40 focus:outline-none tracking-wide"
            />
          </div>
          <button
            onClick={onClose}
            aria-label="Close search"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#F4F0E7] hover:text-[#B79A70] hover:border-[#B79A70] transition-colors ml-4"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results */}
        <div className="py-8 max-h-[65vh] overflow-y-auto space-y-8 pr-2">
          {/* Quick Recommendations when empty */}
          {!query && (
            <div>
              <p className="font-eyebrow text-xs tracking-[0.2em] text-[#B79A70] mb-4">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2.5">
                {["Amalfi Coast", "Cappadocia", "Northern Lights", "Maldives", "Switzerland", "Santorini"].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-4 py-2 rounded-full border border-white/15 hover:border-[#B79A70] hover:text-[#B79A70] text-xs text-[#F4F0E7]/80 transition-colors font-sans"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {/* Destination Results */}
          {filteredDestinations.length > 0 && (
            <div>
              <p className="font-eyebrow text-xs tracking-[0.2em] text-[#B79A70] mb-4 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Destinations ({filteredDestinations.length})</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredDestinations.map((d) => (
                  <Link
                    key={d.id}
                    href={`/destinations/${d.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 p-3 rounded-sm bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#B79A70]/30 transition-all group"
                  >
                    <div className="relative w-14 h-14 rounded-sm overflow-hidden flex-shrink-0">
                      <Image
                        src={d.image}
                        alt={d.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-condensed font-bold uppercase text-lg tracking-wide text-[#F4F0E7] group-hover:text-[#B79A70] transition-colors">
                        {d.title}
                      </h4>
                      <p className="text-xs text-[#F4F0E7]/60 truncate font-sans">
                        {d.region}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#F4F0E7]/40 group-hover:text-[#B79A70] group-hover:translate-x-1 transition-all mr-2" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Package Results */}
          {filteredPackages.length > 0 && (
            <div>
              <p className="font-eyebrow text-xs tracking-[0.2em] text-[#B79A70] mb-4 flex items-center gap-2">
                <Compass className="w-3.5 h-3.5" />
                <span>Curated Itineraries ({filteredPackages.length})</span>
              </p>
              <div className="space-y-3">
                {filteredPackages.map((p) => (
                  <Link
                    key={p.id}
                    href={`/journeys/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 p-3 rounded-sm bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#B79A70]/30 transition-all group"
                  >
                    <div className="relative w-16 h-16 rounded-sm overflow-hidden flex-shrink-0">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-condensed font-bold uppercase text-[#B79A70] tracking-[0.16em]">
                          {p.country}
                        </span>
                        <span className="text-xs text-[#F4F0E7]/40">•</span>
                        <span className="text-xs text-[#F4F0E7]/60 font-sans">
                          {p.duration}
                        </span>
                      </div>
                      <h4 className="font-condensed font-bold uppercase text-lg tracking-wide text-[#F4F0E7] group-hover:text-[#B79A70] transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-xs text-[#F4F0E7]/70 truncate font-sans font-light">
                        {p.description}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0 hidden sm:block">
                      <span className="block text-[10px] font-condensed uppercase tracking-wider text-[#F4F0E7]/50">From</span>
                      <span className="font-condensed font-bold text-base text-[#B79A70]">
                        {p.startingPrice}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#F4F0E7]/40 group-hover:text-[#B79A70] group-hover:translate-x-1 transition-all mr-2" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {query &&
            filteredDestinations.length === 0 &&
            filteredPackages.length === 0 && (
              <div className="text-center py-12 text-[#F4F0E7]/60">
                <p className="text-base">No journeys found matching “{query}”.</p>
                <p className="text-xs mt-2 text-[#F4F0E7]/40">
                  Our bespoke team crafts custom trips anywhere in the world.
                </p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
