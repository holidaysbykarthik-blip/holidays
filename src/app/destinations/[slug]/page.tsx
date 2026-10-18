import { notFound } from "next/navigation";
import { Metadata } from "next";
import { DESTINATIONS, PACKAGES } from "@/data/travelData";
import DestinationDetailClient from "@/components/DestinationDetailClient";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({
    slug: d.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);

  if (!dest) {
    return {
      title: "Destination Not Found | Avoir Travel",
    };
  }

  return {
    title: `${dest.title} Luxury Escapes & Curated Journeys`,
    description: dest.description,
    openGraph: {
      title: `${dest.title} | Avoir Travel Luxury Sanctuaries`,
      description: dest.subtitle,
      images: [{ url: dest.image }],
    },
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);

  if (!dest) {
    notFound();
  }

  const relatedPackages = PACKAGES.filter(
    (p) =>
      p.destinationSlug === dest.slug || dest.popularPackages.includes(p.slug)
  );

  return <DestinationDetailClient dest={dest} relatedPackages={relatedPackages} />;
}
