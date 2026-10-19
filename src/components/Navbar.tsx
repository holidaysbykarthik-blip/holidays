"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu, X, ArrowRight, Phone, Mail } from "lucide-react";
import { COMPANY_DETAILS } from "@/data/travelData";

interface NavbarProps {
  onOpenSearch?: () => void;
  onOpenPlanTrip?: () => void;
}

export default function Navbar({ onOpenSearch, onOpenPlanTrip }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#171916]/90 backdrop-blur-md py-4 border-b border-[#B79A70]/15 shadow-xl"
            : "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex flex-col items-center tracking-widest text-[#F4F0E7]"
          >
            <span className="font-serif text-2xl md:text-3xl font-light tracking-[0.25em] transition-colors group-hover:text-[#B79A70]">
              AVOIR
            </span>
            <span className="text-[9px] tracking-[0.45em] text-[#B79A70] -mt-1 font-condensed font-bold uppercase">
              TRAVEL
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-9 text-[13px] tracking-[0.14em] uppercase text-[#F4F0E7]/90 font-nav">
            <Link
              href="/journeys"
              className="hover:text-[#B79A70] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B79A70] hover:after:w-full after:transition-all after:duration-300"
            >
              Journeys
            </Link>
            <Link
              href="/destinations"
              className="hover:text-[#B79A70] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B79A70] hover:after:w-full after:transition-all after:duration-300"
            >
              Destinations
            </Link>
            <Link
              href="/about"
              className="hover:text-[#B79A70] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B79A70] hover:after:w-full after:transition-all after:duration-300"
            >
              About Avoir
            </Link>
            <Link
              href="/visa"
              className="hover:text-[#B79A70] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B79A70] hover:after:w-full after:transition-all after:duration-300"
            >
              Visa Assistance
            </Link>
            <Link
              href="/contact"
              className="hover:text-[#B79A70] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B79A70] hover:after:w-full after:transition-all after:duration-300"
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              onClick={onOpenSearch}
              aria-label="Search journeys and destinations"
              className="text-[#F4F0E7]/80 hover:text-[#B79A70] p-2 transition-colors duration-200"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>

            <button
              onClick={onOpenPlanTrip}
              className="btn-gold text-[12px] px-5 py-2.5 rounded-sm flex items-center gap-2 group cursor-pointer"
            >
              <span>Plan Your Trip</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu & Search Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={onOpenSearch}
              aria-label="Search"
              className="text-[#F4F0E7] p-2 hover:text-[#B79A70] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="text-[#F4F0E7] p-2 hover:text-[#B79A70] transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#171916]/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-10 px-8 lg:hidden animate-in fade-in duration-300">
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-condensed uppercase font-bold tracking-[0.06em] text-[#F4F0E7] hover:text-[#B79A70] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/journeys"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-condensed uppercase font-bold tracking-[0.06em] text-[#F4F0E7] hover:text-[#B79A70] transition-colors"
            >
              Journeys & Packages
            </Link>
            <Link
              href="/destinations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-condensed uppercase font-bold tracking-[0.06em] text-[#F4F0E7] hover:text-[#B79A70] transition-colors"
            >
              Destinations
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-condensed uppercase font-bold tracking-[0.06em] text-[#F4F0E7] hover:text-[#B79A70] transition-colors"
            >
              About Avoir
            </Link>
            <Link
              href="/visa"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-condensed uppercase font-bold tracking-[0.06em] text-[#F4F0E7] hover:text-[#B79A70] transition-colors"
            >
              Visa Assistance
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-condensed uppercase font-bold tracking-[0.06em] text-[#F4F0E7] hover:text-[#B79A70] transition-colors"
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-8 border-t border-[#B79A70]/20 flex flex-col gap-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenPlanTrip) onOpenPlanTrip();
              }}
              className="w-full btn-gold py-3.5 rounded-sm text-sm tracking-[0.14em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Plan Your Trip</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between text-xs text-[#F4F0E7]/60 pt-2">
              <a
                href={COMPANY_DETAILS.phoneTel}
                className="flex items-center gap-1.5 hover:text-[#B79A70]"
              >
                <Phone className="w-3.5 h-3.5 text-[#B79A70]" />
                <span>{COMPANY_DETAILS.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center gap-1.5 hover:text-[#B79A70]"
              >
                <Mail className="w-3.5 h-3.5 text-[#B79A70]" />
                <span>{COMPANY_DETAILS.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
