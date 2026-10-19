"use client";

import { useState, useEffect } from "react";
import { X, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { COMPANY_DETAILS, DESTINATIONS } from "@/data/travelData";

interface PlanTripDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PlanTripDrawer({ isOpen, onClose }: PlanTripDrawerProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelMonth: "",
    travellers: "2 Adults",
    tripStyle: "Luxury Relaxation",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Avoir Travel! I am planning a luxury getaway.\n\nName: ${formData.name}\nDestination: ${formData.destination || "Seeking recommendations"}\nTravel Timing: ${formData.travelMonth || "Flexible"}\nTravellers: ${formData.travellers}\nStyle: ${formData.tripStyle}\nNotes: ${formData.notes || "Looking forward to your bespoke proposal."}`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#EDE7DE] text-[#171916] h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-[#171916]/10 flex items-center justify-between sticky top-0 bg-[#EDE7DE]/95 backdrop-blur-md z-10">
          <div>
            <p className="font-eyebrow text-xs tracking-[0.25em] text-[#B79A70]">
              BESPOKE PLANNING
            </p>
            <h3 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#171916]">
              Plan Your Trip
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full border border-[#171916]/20 flex items-center justify-center text-[#171916] hover:bg-[#171916] hover:text-[#F4F0E7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 flex-grow">
          {isSubmitted ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#B79A70]/20 text-[#B79A70] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#171916] mb-2">
                Enquiry Received
              </h4>
              <p className="text-sm text-[#171916]/75 mb-6 leading-relaxed font-sans">
                Thank you, {formData.name}. Our private travel designer will
                reach out shortly via WhatsApp or email.
              </p>
              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber.replace("+", "")}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-sm font-condensed font-bold text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 mb-3"
              >
                <Phone className="w-4 h-4" />
                <span>Connect on WhatsApp Now</span>
              </a>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-xs text-[#171916]/60 underline hover:text-[#171916] font-sans"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="email@example.com"
                    className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                    Phone / WA *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91..."
                    className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                  Destination of Interest
                </label>
                <select
                  value={formData.destination}
                  onChange={(e) =>
                    setFormData({ ...formData, destination: e.target.value })
                  }
                  className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                >
                  <option value="">Select Destination</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.title}>
                      {d.title} ({d.region})
                    </option>
                  ))}
                  <option value="Turkey in Depth">Turkey in Depth</option>
                  <option value="Sweden Northern Lights">Sweden – Northern Lights</option>
                  <option value="Portugal Explorer">Portugal Explorer</option>
                  <option value="Switzerland Alpine">Switzerland Alpine</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                    Approximate Dates
                  </label>
                  <input
                    type="text"
                    value={formData.travelMonth}
                    onChange={(e) =>
                      setFormData({ ...formData, travelMonth: e.target.value })
                    }
                    placeholder="e.g. Nov 2026"
                    className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                    Travellers
                  </label>
                  <select
                    value={formData.travellers}
                    onChange={(e) =>
                      setFormData({ ...formData, travellers: e.target.value })
                    }
                    className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] font-sans"
                  >
                    <option value="Solo">1 Solo</option>
                    <option value="Couple">2 Adults (Couple)</option>
                    <option value="Family">Family (3-5)</option>
                    <option value="Group">Group (6+)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-condensed font-bold uppercase tracking-[0.14em] text-[#171916]/80 mb-1">
                  Trip Style & Desires
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Tell us about special occasions, luxury preferences, or must-see places..."
                  className="w-full bg-[#FAF8F4] border border-[#171916]/15 rounded-sm px-3.5 py-2.5 text-sm text-[#171916] focus:outline-none focus:border-[#B79A70] resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gold py-3.5 rounded-sm text-sm tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer mt-6"
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <span>Submit Travel Enquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="p-6 border-t border-[#171916]/10 text-xs text-[#171916]/60 flex items-center justify-between">
          <span>Bangalore, India</span>
          <a
            href={COMPANY_DETAILS.phoneTel}
            className="hover:text-[#B79A70] font-medium"
          >
            {COMPANY_DETAILS.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
