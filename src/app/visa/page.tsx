"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import {
  FileCheck,
  CalendarCheck,
  Send,
  Home,
  CheckCircle2,
  ArrowRight,
  Phone,
  Shield,
} from "lucide-react";
import { VISA_COUNTRIES, COMPANY_DETAILS } from "@/data/travelData";

export default function VisaPage() {
  const [selectedCountry, setSelectedCountry] = useState("Switzerland");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [visaType, setVisaType] = useState("Tourist / Leisure Visa");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Avoir Travel! I need Visa Assistance for ${selectedCountry}.\n\nName: ${fullName || "Traveller"}\nVisa Category: ${visaType}\nPhone: ${phone}\nPlease guide me through documentation & appointment booking.`
  );

  return (
    <div className="min-h-screen bg-[#171916] text-[#F4F0E7] flex flex-col">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanTrip={() => setIsPlanDrawerOpen(true)}
      />

      <main className="flex-grow pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="font-eyebrow text-xs tracking-[0.25em] text-[#B79A70] mb-3">
              EFFORTLESS IMMIGRATION & ADVISORY
            </p>
            <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#F4F0E7] font-bold uppercase tracking-[0.02em] leading-[1.05] mb-6">
              End-to-End Visa Assistance
            </h1>
            <p className="text-[#F4F0E7]/75 text-base sm:text-lg leading-relaxed font-sans font-light">
              We assist you with E-Visas, sticker visas, document verification,
              biometric scheduling, and interview preparation with 99.4% approval
              success.
            </p>
          </div>

          {/* 4 Steps Section matching avoirtravel.com */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                step: "01",
                title: "Book Visa Online",
                desc: "Simplest way to apply visa online. Submit basic journey information.",
                icon: FileCheck,
              },
              {
                step: "02",
                title: "Document Validation",
                desc: "Our senior visa expert verifies bank statements, cover letters & vouchers.",
                icon: Shield,
              },
              {
                step: "03",
                title: "Visa Processing",
                desc: "We schedule document submission, VFS biometric slots & embassy interviews.",
                icon: CalendarCheck,
              },
              {
                step: "04",
                title: "Visa at Doorstep",
                desc: "Stamped passport and verified approvals safely delivered to your doorstep.",
                icon: Home,
              },
            ].map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#20241F] border border-white/10 p-8 rounded-sm hover:border-[#B79A70]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#B79A70] tracking-widest">
                      {s.step}
                    </span>
                    <IconComp className="w-6 h-6 text-[#B79A70] stroke-[1.5]" />
                  </div>
                  <h3 className="font-condensed text-xl text-[#F4F0E7] font-bold uppercase tracking-wide mb-2.5">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F4F0E7]/70 leading-relaxed font-sans font-light">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Form and Countries Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-[#EDE7DE] text-[#171916] rounded-sm p-8 sm:p-12 shadow-2xl">
              {isSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-[#B79A70]/20 text-[#B79A70] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-condensed text-3xl font-bold uppercase tracking-wide mb-2 text-[#171916]">
                    Visa Request Registered
                  </h3>
                  <p className="text-sm text-[#171916]/75 max-w-md mx-auto mb-6 font-sans">
                    Our Bangalore Visa Desk has received your inquiry for{" "}
                    <strong>{selectedCountry}</strong>. An advisor will review
                    your checklist and contact you.
                  </p>
                  <a
                    href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber.replace("+", "")}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-sm text-xs uppercase tracking-[0.14em] font-condensed font-bold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Instant WhatsApp Consultation</span>
                  </a>
                </div>
              ) : (
                <>
                  <h3 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#171916] mb-2">
                    Check Visa Requirements & Apply
                  </h3>
                  <p className="text-xs text-[#171916]/65 mb-8 font-sans">
                    Select your destination country to begin swift visa advisory.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                        Which Country Are You Going To? *
                      </label>
                      <select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                      >
                        {VISA_COUNTRIES.map((group) => (
                          <optgroup key={group.region} label={group.region}>
                            {group.countries.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name as on passport"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 87542..."
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Visa Category
                        </label>
                        <select
                          value={visaType}
                          onChange={(e) => setVisaType(e.target.value)}
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        >
                          <option value="Tourist / Leisure Visa">Tourist / Leisure Visa</option>
                          <option value="Business / Conference Visa">Business / Conference Visa</option>
                          <option value="Family / Friend Visit Visa">Family / Friend Visit Visa</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-gold py-3.5 rounded-sm text-sm tracking-[0.16em] transition-colors shadow-md mt-4 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Submit Visa Application Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Why Choose Avoir Visa Desk */}
            <div className="lg:col-span-5 bg-[#20241F] border border-white/10 rounded-sm p-8 sm:p-10 space-y-6">
              <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#F4F0E7]">
                Why Avoir Visa Assistance?
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#F4F0E7]/80 leading-relaxed">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B79A70] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Complete Document Preparation:</strong> Personalized
                    checklist, sample cover letters, financial document vetting,
                    and hotel/flight confirmation vouchers.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B79A70] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Priority Appointment Slotting:</strong> Real-time
                    monitoring of VFS, TLS, and consulate appointment slots for
                    urgent and peak-season travel.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B79A70] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Biometrics & Interview Coaching:</strong> One-on-one
                    mock questions preparation for embassy visits.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B79A70] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Secure Document Logistics:</strong> Insured courier
                    handling for original passport delivery straight to your
                    home or office.
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 text-xs text-[#F4F0E7]/60">
                <p>
                  Have questions about Schengen 90-day rules or UK/US transit?
                </p>
                <a
                  href={`tel:${COMPANY_DETAILS.phone.replace(/\s+/g, "")}`}
                  className="text-[#B79A70] font-semibold hover:underline block mt-1"
                >
                  Call our Visa Desk: {COMPANY_DETAILS.phone}
                </a>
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
