"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-36 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <p className="font-eyebrow mb-3">
          LEGAL PRIVACY & DATA CONFIDENTIALITY
        </p>
        <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.02em] text-[#F4F0E7] mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-sm text-[#F4F0E7]/80 leading-relaxed font-sans font-light">
          <p>
            At Avoir Travel Private Limited, we hold the privacy and discretion of
            our discerning clientele with the highest regard. This Privacy
            Policy outlines how we collect, store, and utilize your personal
            details in the curation of bespoke travel itineraries.
          </p>

          <h2 className="font-condensed text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] text-[#F4F0E7] pt-4">
            Information We Collect
          </h2>
          <p>
            When you request a tailor-made travel proposal, apply for visa
            assistance, or contact our travel designers, we collect personal
            information necessary to design and confirm your journey. This
            includes passport identifiers, dietary and health preferences, flight
            preferences, billing contacts, and communication records.
          </p>

          <h2 className="font-condensed text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] text-[#F4F0E7] pt-4">
            Confidentiality & Partner Disclosures
          </h2>
          <p>
            We strictly share your journey information only with vetted five-star
            hoteliers, private aviation providers, licensed regional guides, and
            consular visa processing authorities strictly to the extent required
            to fulfill your bespoke itinerary. We never sell or distribute your
            personal data to third-party marketing entities.
          </p>

          <h2 className="font-condensed text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] text-[#F4F0E7] pt-4">
            Security Measures
          </h2>
          <p>
            All electronic submissions, payment confirmations, and passport
            uploads are protected with industry-standard 256-bit SSL encryption
            and stored within secure, access-controlled data environments.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
