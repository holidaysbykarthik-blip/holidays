"use client";

import Image from "next/image";
import { ArrowRight, Compass, Sparkles, Users, Award, Headphones } from "lucide-react";

interface AvoirExperienceProps {
  onOpenPlanTrip?: () => void;
}

export default function AvoirExperienceSection({ onOpenPlanTrip }: AvoirExperienceProps) {
  const scrollToEnquiry = () => {
    if (onOpenPlanTrip) {
      onOpenPlanTrip();
    } else {
      const el = document.getElementById("enquiry-section");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const pillars = [
    {
      title: "Tailor-Made Itineraries",
      icon: Compass,
      desc: "Bespoke journeys built from scratch around your passions.",
    },
    {
      title: "Hand-Picked Experiences",
      icon: Sparkles,
      desc: "Exclusive access and secret locations vetted by our team.",
    },
    {
      title: "Expert Local Guides",
      icon: Users,
      desc: "Passionate historians and insiders bringing cultures alive.",
    },
    {
      title: "Value for Money",
      icon: Award,
      desc: "Transparent luxury and exceptional stays worth every penny.",
    },
    {
      title: "24/7 Travel Support",
      icon: Headphones,
      desc: "Dedicated personal concierge just one WhatsApp away.",
    },
  ];

  return (
    <section className="bg-[#F4F0E7] text-[#171916] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* Left Column: Full-Bleed Luxury Terrace Photograph */}
        <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1400&auto=format&fit=crop"
            alt="Luxury private terrace overlooking the Amalfi Coast"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Right Column: Warm Ivory Editorial Content */}
        <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col justify-center">
          <p className="text-[12px] tracking-[0.28em] uppercase text-[#4E5848] font-sans font-semibold mb-3">
            THE AVOIR EXPERIENCE
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#171916] font-normal leading-[1.15] mb-6 max-w-xl">
            Every journey should feel like it was made for you.
          </h2>

          <p className="text-[#171916]/80 text-sm sm:text-base font-light leading-relaxed mb-12 max-w-xl">
            We design tailor-made itineraries with hand-picked experiences,
            expert local guides and complete travel support, so you can explore
            the world with ease and confidence.
          </p>

          {/* 5 Luxury Pillars matching the icons in reference mockup */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-4 mb-10 pb-8 border-b border-[#171916]/10">
            {pillars.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center group">
                  <div className="w-14 h-14 rounded-full border border-[#B79A70]/40 flex items-center justify-center text-[#B79A70] mb-3 group-hover:border-[#B79A70] group-hover:bg-[#B79A70]/10 transition-all duration-300">
                    <IconComp className="w-6 h-6 stroke-[1.25]" />
                  </div>
                  <h4 className="text-xs sm:text-[13px] font-sans font-semibold text-[#171916] leading-snug">
                    {item.title}
                  </h4>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div>
            <button
              onClick={scrollToEnquiry}
              className="bg-[#B79A70] hover:bg-[#9E825A] text-[#171916] text-[14px] font-medium tracking-[0.05em] px-8 py-3.5 rounded-sm transition-all duration-300 shadow-md hover:shadow-lg inline-flex items-center gap-2 group cursor-pointer"
            >
              <span>Plan Your Trip with Us</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
