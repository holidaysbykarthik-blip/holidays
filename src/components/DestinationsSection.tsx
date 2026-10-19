"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_DESTINATIONS } from "@/data/travelData";

export default function DestinationsSection() {
  return (
    <section id="destinations-section" className="bg-[#F4F0E7] text-[#171916] py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <p className="font-eyebrow text-[#4E5848] text-xs tracking-[0.25em] mb-3">
              DISCOVER
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#171916] font-bold uppercase tracking-[0.02em] leading-[1.05]">
              Our Destinations
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-6 max-w-xl">
            <p className="text-[#171916]/75 text-sm sm:text-base font-light leading-relaxed font-sans">
              Extraordinary places, carefully chosen. From pristine islands to
              cultural capitals, explore a world of possibilities.
            </p>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs md:text-sm tracking-[0.14em] uppercase font-condensed font-bold text-[#171916] hover:text-[#B79A70] transition-colors whitespace-nowrap group self-start sm:self-auto"
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#B79A70]" />
            </Link>
          </div>
        </div>

        {/* 6 Tall Editorial Columns / Grid matching reference image */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-4">
          {FEATURED_DESTINATIONS.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group relative h-[360px] sm:h-[440px] md:h-[500px] overflow-hidden rounded-sm cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 block"
            >
              {/* Destination Image */}
              <Image
                src={dest.image}
                alt={dest.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 group-hover:from-black/90 transition-colors duration-500" />

              {/* Top Region Pill (subtle) */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[10px] tracking-[0.16em] uppercase font-condensed font-bold text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10">
                  {dest.region}
                </span>
              </div>

              {/* Bottom Content Area */}
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex flex-col justify-end text-white">
                <h3 className="font-condensed text-2xl md:text-[28px] font-bold uppercase tracking-wide leading-tight text-[#F4F0E7] group-hover:text-[#B79A70] transition-colors duration-300">
                  {dest.title}
                </h3>

                <div className="pt-2 flex items-center">
                  <span className="text-white/80 group-hover:text-[#B79A70] transition-all duration-300 inline-flex items-center text-sm">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
