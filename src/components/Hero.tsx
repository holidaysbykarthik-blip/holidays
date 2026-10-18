"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/travelData";

interface HeroProps {
  onOpenPlanTrip?: () => void;
}

export default function Hero({ onOpenPlanTrip }: HeroProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[currentSlideIndex];

  // Auto-advance slide smoothly every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1100px] overflow-hidden flex items-center bg-[#171916]">
      {/* Background Images with smooth crossfade */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlideIndex ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          } transition-transform duration-[8000ms]`}
        >
          <Image
            src={slide.image}
            alt={`${slide.location}, ${slide.country}`}
            fill
            priority={index === 0}
            quality={90}
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Multi-layered cinematic gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#171916] via-black/35 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        </div>
      ))}

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-16">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Subheadline Tag */}
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#B79A70]" />
            <p className="text-[#D6C29D] text-xs md:text-[13px] tracking-[0.25em] uppercase font-sans font-medium">
              {currentSlide.subheadline}
            </p>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[1.04] text-[#F4F0E7] font-normal tracking-[-0.02em] mb-6">
            {currentSlide.headlineLine1}
            <br />
            <span className="italic font-light text-[#F4F0E7]/95">
              {currentSlide.headlineLine2}
            </span>
          </h1>

          {/* Subtitle / Paragraph */}
          <p className="text-[#F4F0E7]/85 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-xl mb-9">
            {currentSlide.description}
          </p>

          {/* Action Buttons matching reference image */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              href="/journeys"
              className="bg-[#B79A70] hover:bg-[#9E825A] text-[#171916] text-[14px] font-medium tracking-[0.05em] px-7 py-3.5 rounded-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:translate-y-[-1px] flex items-center gap-2.5 group cursor-pointer"
            >
              <span>Explore Our Journeys</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <button
              onClick={() => {
                if (onOpenPlanTrip) {
                  onOpenPlanTrip();
                } else {
                  scrollToSection("enquiry-section");
                }
              }}
              className="border border-[#F4F0E7]/40 hover:border-[#B79A70] text-[#F4F0E7] hover:text-[#B79A70] hover:bg-white/5 text-[14px] font-medium tracking-[0.05em] px-7 py-3.5 rounded-sm transition-all duration-300 cursor-pointer"
            >
              Plan Your Escape
            </button>
          </div>
        </div>
      </div>

      {/* Left Vertical "SCROLL" Indicator */}
      <div className="hidden md:flex absolute left-8 bottom-16 z-20 flex-col items-center gap-3">
        <span
          className="text-[10px] tracking-[0.35em] text-[#F4F0E7]/60 uppercase font-sans"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          SCROLL
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#F4F0E7]/60 to-transparent animate-pulse" />
      </div>

      {/* Bottom Right Slide Controls & Location Tag */}
      <div className="absolute right-6 md:right-12 bottom-10 md:bottom-14 z-20 flex items-center gap-6 sm:gap-8 bg-black/30 backdrop-blur-md px-5 py-3 rounded-full border border-white/10">
        {/* Location Tag */}
        <div className="text-right">
          <p className="text-[11px] md:text-xs tracking-[0.2em] uppercase text-[#F4F0E7] font-sans font-semibold">
            {currentSlide.location}
          </p>
          <p className="text-[9px] md:text-[10px] tracking-[0.25em] uppercase text-[#B79A70] font-sans">
            {currentSlide.country}
          </p>
        </div>

        {/* Counter */}
        <span className="text-xs md:text-sm font-sans tracking-[0.2em] text-[#F4F0E7]/80 font-light border-l border-white/20 pl-5">
          {currentSlide.slideNumber}
        </span>

        {/* Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-[#F4F0E7] hover:bg-[#B79A70] hover:border-[#B79A70] hover:text-[#171916] transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-[#F4F0E7] hover:bg-[#B79A70] hover:border-[#B79A70] hover:text-[#171916] transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
