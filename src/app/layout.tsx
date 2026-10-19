import type { Metadata, Viewport } from "next";
import { Oswald, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_DETAILS } from "@/data/travelData";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#171916",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.avoirtravel.com"),
  title: {
    default: "Avoir Travel | Bespoke International Journeys & Luxury Escapes",
    template: "%s | Avoir Travel",
  },
  description:
    "The World, Beyond the Ordinary. Discover extraordinary destinations, exceptional stays, and journeys crafted around you. 100% tailor-made luxury travel itineraries.",
  keywords: [
    "luxury travel",
    "bespoke journeys",
    "tailor made holidays",
    "Avoir Travel",
    "luxury tours",
    "Amalfi coast luxury",
    "Lapland northern lights",
    "Turkey luxury tour",
    "Portugal private tour",
    "international travel agency Bangalore",
  ],
  authors: [{ name: "Avoir Travel" }],
  creator: "Avoir Travel",
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://www.avoirtravel.com",
    title: "Avoir Travel | The World, Beyond the Ordinary",
    description:
      "Bespoke international journeys, crafted with care, for travellers who seek more. Explore curated international packages & tailor-made itineraries.",
    siteName: "Avoir Travel",
    images: [
      {
        url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Avoir Travel - Bespoke Luxury Escapes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avoir Travel | The World, Beyond the Ordinary",
    description:
      "Bespoke international journeys, crafted with care, for travellers who seek more.",
    images: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: COMPANY_DETAILS.name,
    legalName: COMPANY_DETAILS.legalName,
    url: "https://www.avoirtravel.com",
    logo: "https://www.avoirtravel.com/logo.png",
    description: COMPANY_DETAILS.description,
    telephone: COMPANY_DETAILS.phone,
    email: COMPANY_DETAILS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "43, Residency Road, Museum Road, Shanthala Nagar, Ashok Nagar",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560025",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "12.9716",
      longitude: "77.5946",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:30",
      },
    ],
    sameAs: [
      COMPANY_DETAILS.instagram,
    ],
    priceRange: "₹₹₹₹",
  };

  return (
    <html
      lang="en"
      className={`${oswald.variable} ${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#171916] text-[#F4F0E7] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
