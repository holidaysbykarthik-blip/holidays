"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import PlanTripDrawer from "@/components/PlanTripDrawer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { COMPANY_DETAILS } from "@/data/travelData";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Avoir Travel! I am reaching out regarding a bespoke luxury trip enquiry.\nName: ${formData.name}\nMessage: ${formData.message || "I would like to speak to an advisor."}`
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
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="font-eyebrow text-xs tracking-[0.25em] text-[#B79A70] mb-3">
              GET IN TOUCH
            </p>
            <h1 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-[#F4F0E7] font-bold uppercase tracking-[0.02em] leading-[1.05] mb-6">
              Connect with Our Travel Designers
            </h1>
            <p className="text-[#F4F0E7]/75 text-base sm:text-lg leading-relaxed font-sans font-light">
              We look forward to curating your next extraordinary escape. Visit
              our Bengaluru private travel salon, or connect with us directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Details Card */}
            <div className="lg:col-span-5 bg-[#20241F] border border-white/10 rounded-sm p-8 sm:p-12 space-y-8">
              <div>
                <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#F4F0E7] mb-3">
                  Avoir Travel Bangalore
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] text-[#B79A70] font-condensed font-bold">
                  Headquarters & Consultation Salon
                </p>
              </div>

              <div className="space-y-6 text-sm text-[#F4F0E7]/80">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#B79A70] flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#F4F0E7]/50 mb-1 font-condensed font-bold">
                      Address
                    </span>
                    <p className="leading-relaxed font-sans font-light">{COMPANY_DETAILS.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#B79A70] flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#F4F0E7]/50 mb-1 font-condensed font-bold">
                      Phone & WhatsApp
                    </span>
                    <a
                      href={COMPANY_DETAILS.phoneTel}
                      className="hover:text-[#B79A70] font-medium transition-colors block font-sans"
                    >
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#B79A70] flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#F4F0E7]/50 mb-1 font-condensed font-bold">
                      Email
                    </span>
                    <a
                      href={`mailto:${COMPANY_DETAILS.email}`}
                      className="hover:text-[#B79A70] font-medium transition-colors block font-sans"
                    >
                      {COMPANY_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#B79A70] flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#F4F0E7]/50 mb-1 font-condensed font-bold">
                      Salon Hours
                    </span>
                    <p className="leading-relaxed font-sans font-light">
                      {COMPANY_DETAILS.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber.replace("+", "")}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-sm font-condensed font-bold text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>

            {/* Message Form */}
            <div className="lg:col-span-7 bg-[#EDE7DE] text-[#171916] rounded-sm p-8 sm:p-12 shadow-2xl">
              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#B79A70]/20 text-[#B79A70] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-condensed text-3xl font-bold uppercase tracking-wide mb-2 text-[#171916]">
                    Message Sent
                  </h3>
                  <p className="text-sm text-[#171916]/75 max-w-md mx-auto mb-6 leading-relaxed font-sans">
                    Thank you, {formData.name}. An Avoir luxury travel director
                    will review your note and respond within a few business
                    hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="border border-[#171916]/30 text-[#171916] px-6 py-2.5 rounded-sm text-xs uppercase tracking-[0.14em] font-condensed font-bold hover:border-[#171916]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#171916] mb-2">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-[#171916]/65 mb-8 font-sans">
                    Let us know what kind of journey you are dreaming of.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Full name"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="email@domain.com"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+91..."
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                          Topic of Inquiry
                        </label>
                        <input
                          type="text"
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({ ...formData, subject: e.target.value })
                          }
                          placeholder="e.g. Honeymoon in Europe"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                        How can we help? *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell us about your dates, preferences, number of guests, or special requirements..."
                        className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] resize-none font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-gold py-3.5 rounded-sm text-sm tracking-[0.16em] uppercase flex items-center justify-center gap-2 cursor-pointer mt-4"
                    >
                      <span>Send Direct Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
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
