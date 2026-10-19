"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Calendar, Phone, Sparkles } from "lucide-react";
import { COMPANY_DETAILS, DESTINATIONS } from "@/data/travelData";

export default function EnquirySection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelDates: "",
    travellers: "2 Adults",
    budget: "₹2,00,000 - ₹5,00,000",
    requirements: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate luxury booking submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Avoir Travel! I would like to plan a bespoke luxury trip.\n\nName: ${formData.name}\nDestination: ${formData.destination || "Not decided yet"}\nTravel Dates: ${formData.travelDates || "Flexible"}\nTravellers: ${formData.travellers}\nBudget: ${formData.budget}\nNotes: ${formData.requirements || "Looking forward to your recommendations."}`
  );

  return (
    <section id="enquiry-section" className="relative min-h-[750px] py-24 md:py-32 px-6 md:px-12 flex items-center overflow-hidden">
      {/* Cinematic Drone Yacht Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury yacht cruising in turquoise coastal waters"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/75" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading & Philosophy */}
          <div className="lg:col-span-5 text-[#F4F0E7]">
            <p className="font-eyebrow text-[#B79A70] text-xs tracking-[0.25em] mb-4">
              START PLANNING
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-[0.02em] leading-[1.05] mb-6 text-[#F4F0E7]">
              Your Next Extraordinary Journey Starts Here.
            </h2>
            <p className="text-[#F4F0E7]/80 text-base sm:text-lg font-light leading-relaxed mb-8 max-w-md font-sans">
              Tell us your travel plans, and we’ll create a personalised
              itinerary just for you.
            </p>

            <div className="hidden sm:flex flex-col gap-3 pt-4 border-t border-white/15 max-w-sm font-sans">
              <div className="flex items-center gap-3 text-sm text-[#F4F0E7]/70">
                <span className="w-2 h-2 rounded-full bg-[#B79A70]" />
                <span>100% Tailor-made to your preferences</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#F4F0E7]/70">
                <span className="w-2 h-2 rounded-full bg-[#B79A70]" />
                <span>Dedicated private travel designer</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#F4F0E7]/70">
                <span className="w-2 h-2 rounded-full bg-[#B79A70]" />
                <span>Direct WhatsApp concierge support</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Ivory Card Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#EDE7DE] text-[#171916] rounded-sm p-8 sm:p-10 md:p-12 shadow-2xl relative border border-white/40">
              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#B79A70]/20 text-[#B79A70] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-condensed text-3xl font-bold uppercase tracking-wide text-[#171916] mb-3">
                    Thank You, {formData.name || "Traveller"}.
                  </h3>
                  <p className="text-[#171916]/75 text-base max-w-md mb-8 leading-relaxed font-sans">
                    Our Senior Journey Specialist has received your request and
                    will prepare a bespoke proposal within 24 hours.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber.replace("+", "")}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 rounded-sm font-condensed font-bold uppercase tracking-[0.14em] text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Chat on WhatsApp Directly</span>
                    </a>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="border border-[#171916]/30 hover:border-[#171916] text-[#171916] px-6 py-3 rounded-sm font-condensed font-bold uppercase tracking-[0.14em] text-xs transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#171916] mb-1">
                      Plan Your Journey
                    </h3>
                    <p className="text-xs sm:text-sm text-[#171916]/60 font-sans">
                      Fill out the form below to receive a bespoke itinerary.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    {/* Row 1: Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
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
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] placeholder:text-[#171916]/40 focus:outline-none focus:border-[#B79A70] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="Enter your email"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] placeholder:text-[#171916]/40 focus:outline-none focus:border-[#B79A70] transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone and Preferred Destination */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="Enter your number"
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] placeholder:text-[#171916]/40 focus:outline-none focus:border-[#B79A70] transition-colors font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                          Preferred Destination
                        </label>
                        <select
                          value={formData.destination}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              destination: e.target.value,
                            })
                          }
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] transition-colors font-sans"
                        >
                          <option value="">Select destination</option>
                          {DESTINATIONS.map((d) => (
                            <option key={d.id} value={d.title}>
                              {d.title} ({d.region})
                            </option>
                          ))}
                          <option value="Turkey">Turkey</option>
                          <option value="Sweden / Lapland">Sweden / Lapland</option>
                          <option value="Portugal">Portugal</option>
                          <option value="Switzerland">Switzerland</option>
                          <option value="Other">Other / Multiple Countries</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Travel Dates and Number of Travellers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                          Travel Dates
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.travelDates}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                travelDates: e.target.value,
                              })
                            }
                            placeholder="e.g. October 2026 or Flexible"
                            className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] placeholder:text-[#171916]/40 focus:outline-none focus:border-[#B79A70] transition-colors pr-10 font-sans"
                          />
                          <Calendar className="w-4 h-4 text-[#171916]/40 absolute right-3.5 top-3 pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                          Number of Travellers
                        </label>
                        <select
                          value={formData.travellers}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              travellers: e.target.value,
                            })
                          }
                          className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] transition-colors font-sans"
                        >
                          <option value="1 Solo Traveller">1 Solo Traveller</option>
                          <option value="2 Adults (Couple)">2 Adults (Couple)</option>
                          <option value="Family (3-4 People)">Family (3-4 People)</option>
                          <option value="Group (5+ People)">Group (5+ People)</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 4: Approximate Budget */}
                    <div>
                      <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                        Approximate Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                        className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] transition-colors font-sans"
                      >
                        <option value="₹1,20,000 - ₹2,00,000 per person">
                          ₹1,20,000 - ₹2,00,000 per person
                        </option>
                        <option value="₹2,00,000 - ₹3,50,000 per person">
                          ₹2,00,000 - ₹3,50,000 per person
                        </option>
                        <option value="₹3,50,000 - ₹6,00,000 per person">
                          ₹3,50,000 - ₹6,00,000 per person
                        </option>
                        <option value="₹6,00,000+ Ultra Luxury">
                          ₹6,00,000+ Ultra Luxury
                        </option>
                      </select>
                    </div>

                    {/* Row 5: Additional Requirements */}
                    <div>
                      <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1.5">
                        Additional Requirements
                      </label>
                      <textarea
                        rows={3}
                        value={formData.requirements}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            requirements: e.target.value,
                          })
                        }
                        placeholder="Tell us more about your trip, preferred stays, special celebrations, or activities..."
                        className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-4 py-2.5 text-sm text-[#171916] placeholder:text-[#171916]/40 focus:outline-none focus:border-[#B79A70] transition-colors resize-none font-sans"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-gold text-sm tracking-[0.16em] py-3.5 rounded-sm flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <span>Crafting Your Request...</span>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
