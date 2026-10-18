"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import { ArrowRight, Compass, HeartHandshake, ShieldCheck, Clock, Award } from "lucide-react";
import { COMPANY_DETAILS } from "@/data/travelData";

export default function AboutPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-xs uppercase tracking-[0.25em] text-[#B79A70] font-sans font-semibold mb-3">
              THE AVOIR PHILOSOPHY
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F4F0E7] mb-6">
              The World, Beyond the Ordinary
            </h1>
            <p className="text-[#F4F0E7]/80 text-base sm:text-lg leading-relaxed">
              We’re Avoir – creators of unique, perfectly-tailored travel
              experiences. We’re on a journey to transform ordinary trips into
              extraordinary ones by spending over 100 hours crafting each
              itinerary.
            </p>
          </div>

          {/* Story & Split Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            <div className="lg:col-span-6 relative h-[420px] sm:h-[500px] rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"
                alt="Luxury travel curation"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[#B79A70] font-sans font-semibold">
                OUR MISSION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F4F0E7]">
                Every trip needs to be totally unique to you.
              </h2>
              <p className="text-[#F4F0E7]/80 text-base leading-relaxed font-light">
                Travel isn’t just about seeing famous landmarks; it’s about the
                rare, quiet moments that stay with you forever. The scent of
                lemon groves above the Amalfi cliffs, the hush of Arctic snow
                beneath dancing green skies, or stepping into an ancient temple
                courtyard before the morning crowds arrive.
              </p>
              <p className="text-[#F4F0E7]/80 text-base leading-relaxed font-light">
                We spend time getting to know your rhythms, dietary preferences,
                passions, and dreams to curate trips that are 200% tailor-made,
                every single time.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => setIsPlanDrawerOpen(true)}
                  className="bg-[#B79A70] hover:bg-[#9E825A] text-[#171916] px-7 py-3.5 rounded-sm font-medium text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                >
                  <span>Begin Your Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#20241F] border border-white/10 rounded-sm p-8 sm:p-12 mb-24 text-center">
            <div>
              <p className="font-serif text-4xl sm:text-5xl text-[#B79A70] mb-1">
                40+
              </p>
              <p className="text-xs uppercase tracking-wider text-[#F4F0E7]/60">
                Handpicked Destinations
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl text-[#B79A70] mb-1">
                100+
              </p>
              <p className="text-xs uppercase tracking-wider text-[#F4F0E7]/60">
                Hours Invested per Itinerary
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl text-[#B79A70] mb-1">
                24/7
              </p>
              <p className="text-xs uppercase tracking-wider text-[#F4F0E7]/60">
                Exclusive Travel Concierge
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl text-[#B79A70] mb-1">
                4.9★
              </p>
              <p className="text-xs uppercase tracking-wider text-[#F4F0E7]/60">
                Guest Experience Rating
              </p>
            </div>
          </div>

          {/* Our Core Values */}
          <div className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs uppercase tracking-[0.25em] text-[#B79A70] font-sans font-semibold mb-2">
                OUR PROMISE
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F4F0E7]">
                The Three Pillars of Avoir
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#20241F] border border-white/10 p-8 rounded-sm">
                <Compass className="w-8 h-8 text-[#B79A70] mb-5 stroke-[1.25]" />
                <h4 className="font-serif text-xl text-[#F4F0E7] mb-3">
                  Tailored to Perfection
                </h4>
                <p className="text-sm text-[#F4F0E7]/70 leading-relaxed font-light">
                  Every itinerary is crafted from scratch, based around exactly
                  what is important to you. No cookie-cutter packages or
                  compromises.
                </p>
              </div>

              <div className="bg-[#20241F] border border-white/10 p-8 rounded-sm">
                <Award className="w-8 h-8 text-[#B79A70] mb-5 stroke-[1.25]" />
                <h4 className="font-serif text-xl text-[#F4F0E7] mb-3">
                  True Value for Money
                </h4>
                <p className="text-sm text-[#F4F0E7]/70 leading-relaxed font-light">
                  We use our insider relationships to negotiate complimentary
                  upgrades, VIP amenities, and exceptional value that elevates
                  your investment.
                </p>
              </div>

              <div className="bg-[#20241F] border border-white/10 p-8 rounded-sm">
                <HeartHandshake className="w-8 h-8 text-[#B79A70] mb-5 stroke-[1.25]" />
                <h4 className="font-serif text-xl text-[#F4F0E7] mb-3">
                  Unwavering 24/7 Care
                </h4>
                <p className="text-sm text-[#F4F0E7]/70 leading-relaxed font-light">
                  You are never alone. From takeoff to return touchdown, our
                  dedicated Bangalore concierge team is just a call or WhatsApp
                  away.
                </p>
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
