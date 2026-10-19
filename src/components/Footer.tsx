"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon } from "@/components/Icons";
import { COMPANY_DETAILS, DESTINATIONS } from "@/data/travelData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail("");
      }, 2000);
    }
  };

  return (
    <footer className="bg-[#171916] text-[#F4F0E7] pt-20 pb-12 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6 group">
              <span className="font-serif text-3xl font-light tracking-[0.25em] text-[#F4F0E7] group-hover:text-[#B79A70] transition-colors">
                AVOIR
              </span>
              <span className="block text-[10px] tracking-[0.45em] text-[#B79A70] -mt-1 font-condensed font-bold uppercase">
                TRAVEL
              </span>
            </Link>

            <p className="text-[#F4F0E7]/70 text-sm leading-relaxed mb-6 max-w-sm font-sans font-light">
              Bespoke international journeys, crafted with care, for travellers
              who seek more.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-[#F4F0E7]/70">
              <a
                href={COMPANY_DETAILS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-[#B79A70] hover:border-[#B79A70] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-[#B79A70] hover:border-[#B79A70] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-[#B79A70] hover:border-[#B79A70] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-[#B79A70] hover:border-[#B79A70] transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-eyebrow text-xs tracking-[0.22em] text-[#F4F0E7] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-[#F4F0E7]/70 font-sans">
              <li>
                <Link
                  href="/journeys"
                  className="hover:text-[#B79A70] transition-colors"
                >
                  Journeys
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="hover:text-[#B79A70] transition-colors"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#B79A70] transition-colors"
                >
                  About Avoir
                </Link>
              </li>
              <li>
                <Link
                  href="/visa"
                  className="hover:text-[#B79A70] transition-colors"
                >
                  Visa Assistance
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#B79A70] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="#enquiry-section"
                  className="hover:text-[#B79A70] transition-colors"
                >
                  Plan Your Trip
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Destinations */}
          <div className="lg:col-span-2">
            <h4 className="font-eyebrow text-xs tracking-[0.22em] text-[#F4F0E7] mb-5">
              Popular Destinations
            </h4>
            <ul className="space-y-3 text-sm text-[#F4F0E7]/70 font-sans">
              {DESTINATIONS.slice(0, 7).map((dest) => (
                <li key={dest.id}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="hover:text-[#B79A70] transition-colors"
                  >
                    {dest.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/destinations"
                  className="text-[#B79A70] hover:text-white transition-colors font-condensed font-bold uppercase tracking-wider text-xs inline-flex items-center gap-1 pt-1"
                >
                  <span>View All 35+ Destinations</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Inspired & Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="font-eyebrow text-xs tracking-[0.22em] text-[#F4F0E7] mb-5">
              Stay Inspired
            </h4>

            {/* 3 Thumbnails matching reference mockup */}
            <div className="grid grid-cols-3 gap-2.5 mb-6">
              <div className="relative h-16 rounded-sm overflow-hidden border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=300&auto=format&fit=crop"
                  alt="New Zealand mountain lakes"
                  fill
                  sizes="100px"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="relative h-16 rounded-sm overflow-hidden border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=300&auto=format&fit=crop"
                  alt="Portugal coastline"
                  fill
                  sizes="100px"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="relative h-16 rounded-sm overflow-hidden border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=300&auto=format&fit=crop"
                  alt="Sweden northern lights"
                  fill
                  sizes="100px"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Subscribe Input */}
            <p className="text-xs text-[#F4F0E7]/60 mb-2">
              Subscribe to our updates
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-[#20241F] border border-white/15 rounded-sm pl-4 pr-12 py-3 text-sm text-[#F4F0E7] placeholder:text-[#F4F0E7]/40 focus:outline-none focus:border-[#B79A70] transition-colors"
              />
              <button
                type="submit"
                aria-label="Submit newsletter subscription"
                className="absolute right-1 top-1 bottom-1 px-3.5 bg-[#B79A70] hover:bg-[#9E825A] text-[#171916] rounded-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                {isSubscribed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
            {isSubscribed && (
              <p className="text-xs text-[#B79A70] mt-1.5 animate-in fade-in">
                Thank you for subscribing to Avoir Travel dispatches.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F4F0E7]/50 gap-4">
          <p>© 2024 Avoir Travel. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#B79A70] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-[#B79A70] transition-colors">
              Terms & Conditions
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/sitemap.xml" className="hover:text-[#B79A70] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
