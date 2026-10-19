"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { PACKAGES } from "@/data/travelData";

export default function CuratedPackagesSection() {
  const [activePageIndex, setActivePageIndex] = useState(0);

  // Group packages into pages of 3
  const pageSize = 3;
  const totalPages = Math.ceil(PACKAGES.length / pageSize);
  const currentPackages = PACKAGES.slice(
    activePageIndex * pageSize,
    (activePageIndex + 1) * pageSize
  );

  return (
    <section id="journeys-section" className="bg-[#171916] text-[#F4F0E7] py-20 md:py-28 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <p className="font-eyebrow text-[#B79A70] text-xs tracking-[0.25em] mb-3">
              FEATURED JOURNEYS
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#F4F0E7] font-bold uppercase tracking-[0.02em] leading-[1.05]">
              Curated International Packages
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-6 max-w-xl">
            <p className="text-[#F4F0E7]/70 text-sm sm:text-base font-light leading-relaxed font-sans">
              Handpicked itineraries, exceptional experiences and unforgettable
              destinations around the world.
            </p>
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 text-xs md:text-sm tracking-[0.14em] uppercase font-condensed font-bold text-[#F4F0E7] hover:text-[#B79A70] transition-colors whitespace-nowrap group self-start sm:self-auto"
            >
              <span>View All Journeys</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#B79A70]" />
            </Link>
          </div>
        </div>

        {/* 3 Package Cards matching reference image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {currentPackages.map((pkg) => (
            <Link
              key={pkg.id}
              href={`/journeys/${pkg.slug}`}
              className="group flex flex-col bg-[#EDE7DE] rounded-sm overflow-hidden text-[#171916] shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              {/* Image with Tag badge */}
              <div className="relative w-full h-[260px] sm:h-[280px] overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                {/* Country Badge (bottom-left of image as in mockup) */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white text-[#171916] text-[10px] md:text-[11px] font-condensed font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-sm shadow-sm">
                    {pkg.country}
                  </span>
                </div>
              </div>

              {/* Card Body (Warm Ivory #EDE7DE) */}
              <div className="p-6 md:p-7 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#171916] group-hover:text-[#9E825A] transition-colors duration-200">
                    {pkg.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#171916]/60 mt-1 mb-3 font-sans">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{pkg.duration}</span>
                  </div>
                  <p className="text-[#171916]/75 text-sm leading-relaxed mb-6 line-clamp-2 font-sans font-light">
                    {pkg.description}
                  </p>
                </div>

                {/* Price and Circular Arrow Button */}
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

                  <div className="w-10 h-10 rounded-full bg-[#B79A70] group-hover:bg-[#9E825A] text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:scale-105">
                    <ArrowRight className="w-4 h-4 text-[#171916] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination Dots matching reference image */}
        <div className="flex items-center justify-center gap-2.5 mt-10">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setActivePageIndex(index)}
              aria-label={`Go to page ${index + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                index === activePageIndex
                  ? "w-6 h-2 bg-[#B79A70]"
                  : "w-2 h-2 bg-[#F4F0E7]/30 hover:bg-[#F4F0E7]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
