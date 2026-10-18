"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-36 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#B79A70] font-sans font-semibold mb-3">
          TERMS OF SERVICE & BOOKING CONDITIONS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F4F0E7] mb-8">
          Terms & Conditions
        </h1>

        <div className="space-y-6 text-sm text-[#F4F0E7]/80 leading-relaxed font-light">
          <p>
            Welcome to Avoir Travel. By accessing our bespoke travel portal or
            engaging our travel design team for international holidays, tour
            packages, and visa assistance, you agree to comply with the following
            booking conditions and policies.
          </p>

          <h2 className="font-serif text-2xl text-[#F4F0E7] pt-4">
            Custom Itinerary Deposits
          </h2>
          <p>
            Due to the bespoke nature of our private journeys and exclusive
            lodges, reservations are secured upon receipt of an initial itinerary
            commitment deposit. Balance disbursements are scheduled according to
            individual boutique hotel cancellation terms.
          </p>

          <h2 className="font-serif text-2xl text-[#F4F0E7] pt-4">
            Passports, Visas & Health
          </h2>
          <p>
            While Avoir Travel provides end-to-end guidance and document
            preparation, granting of entry visas remains under the sole authority
            of respective foreign consulates and governments. Travellers must hold
            passports valid for at least 6 months beyond travel conclusion.
          </p>

          <h2 className="font-serif text-2xl text-[#F4F0E7] pt-4">
            Comprehensive Travel Insurance
          </h2>
          <p>
            To guarantee complete peace of mind, all international travellers
            undertaking our signature itineraries are strongly advised to hold
            comprehensive luxury travel insurance covering trip cancellations,
            medical emergencies, and baggage protection.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
