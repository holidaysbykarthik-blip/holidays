"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface JourneyCategoryCard {
  id: string;
  title: string;
  image: string;
  link: string;
}

interface TabData {
  id: string;
  label: string;
  cards: JourneyCategoryCard[];
}

const TABS: TabData[] = [
  {
    id: "by-traveller",
    label: "BY TRAVELLER",
    cards: [
      {
        id: "family",
        title: "FAMILY",
        image:
          "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "couples",
        title: "COUPLES",
        image:
          "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "groups",
        title: "GROUPS",
        image:
          "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "honeymoon",
        title: "HONEYMOON",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
        link: "/destinations/islands",
      },
      {
        id: "solo",
        title: "SOLO",
        image:
          "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
    ],
  },
  {
    id: "most-popular",
    label: "MOST POPULAR",
    cards: [
      {
        id: "amalfi",
        title: "AMALFI COAST",
        image:
          "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1000&auto=format&fit=crop",
        link: "/destinations/europe",
      },
      {
        id: "lapland",
        title: "LAPLAND AURORA",
        image:
          "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys/sweden-northern-lights",
      },
      {
        id: "swiss-alps",
        title: "SWISS ALPS",
        image:
          "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys/switzerland-alpine-luxury",
      },
      {
        id: "turkey",
        title: "TURKEY IN-DEPTH",
        image:
          "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys/turkey-in-depth",
      },
      {
        id: "maldives",
        title: "MALDIVES RETREAT",
        image:
          "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys/maldives-overwater-sanctuary",
      },
    ],
  },
  {
    id: "by-month",
    label: "BY MONTH",
    cards: [
      {
        id: "oct-nov",
        title: "OCT — NOV",
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "dec-jan",
        title: "DEC — JAN",
        image:
          "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "feb-mar",
        title: "FEB — MAR",
        image:
          "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "apr-may",
        title: "APR — MAY",
        image:
          "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
      {
        id: "jun-aug",
        title: "JUN — AUG",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys",
      },
    ],
  },
  {
    id: "in-the-spotlight",
    label: "IN THE SPOTLIGHT",
    cards: [
      {
        id: "island-escapes",
        title: "ISLAND RETREATS",
        image:
          "https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=1000&auto=format&fit=crop",
        link: "/destinations/islands",
      },
      {
        id: "arctic-safari",
        title: "ARCTIC SAFARI",
        image:
          "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys/sweden-northern-lights",
      },
      {
        id: "wine-gastronomy",
        title: "WINE & CULINARY",
        image:
          "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1000&auto=format&fit=crop",
        link: "/journeys/portugal-explorer",
      },
      {
        id: "yacht-charters",
        title: "YACHT CHARTERS",
        image:
          "https://images.unsplash.com/photo-1569263979104-865ab7cd8d17?q=80&w=1000&auto=format&fit=crop",
        link: "/destinations/europe",
      },
      {
        id: "cultural-gems",
        title: "CULTURAL GEMS",
        image:
          "https://images.unsplash.com/photo-1503152394-c571994fd383?q=80&w=1000&auto=format&fit=crop",
        link: "/destinations/middle-east",
      },
    ],
  },
];

export default function StartYourJourneySection() {
  const [activeTabId, setActiveTabId] = useState("by-traveller");

  const currentTab = TABS.find((t) => t.id === activeTabId) || TABS[0];

  return (
    <section className="relative w-full bg-[#FAF8F5] text-[#171916] py-20 md:py-28 overflow-hidden border-b border-[#171916]/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Section Heading & Category Tabs matching reference image */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.03em] text-[#171916] mb-7">
            START YOUR JOURNEY
          </h2>

          {/* Interactive Filter Tabs */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-7 md:gap-9">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`font-condensed text-xs sm:text-[13px] uppercase tracking-[0.16em] font-bold pb-1.5 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#171916] border-b-2 border-[#B79A70]"
                      : "text-[#171916]/50 hover:text-[#171916] border-b-2 border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5-Column Portrait Cards matching reference image layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {currentTab.cards.map((card) => (
            <Link
              key={card.id}
              href={card.link}
              className="group relative block w-full h-[460px] sm:h-[500px] lg:h-[560px] overflow-hidden rounded-xs bg-[#171916] shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              {/* Card Background Image */}
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Cinematic Vignette Overlay for Crisp Typography Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15 transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/35" />

              {/* Centered Title Positioned in Lower-Middle Area (matching reference image) */}
              <div className="absolute inset-0 flex flex-col justify-end items-center text-center p-5 z-10 pb-20 sm:pb-24">
                <h3 className="font-condensed text-xl sm:text-2xl font-bold uppercase tracking-[0.22em] text-[#F4F0E7] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-105">
                  {card.title}
                </h3>
                <div className="mt-2.5 w-7 h-[2px] bg-[#B79A70] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </div>

              {/* Discreet luxury hover arrow badge */}
              <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#F4F0E7] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                <ArrowUpRight className="w-4 h-4 text-[#B79A70]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
