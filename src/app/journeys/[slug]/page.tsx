import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PACKAGES } from "@/data/travelData";
import PackageDetailClient from "@/components/PackageDetailClient";

export function generateStaticParams() {
  return PACKAGES.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    return {
      title: "Journey Not Found | Avoir Travel",
    };
  }

  return {
    title: `${pkg.title} (${pkg.duration}) | Avoir Travel`,
    description: pkg.description,
    openGraph: {
      title: `${pkg.title} - ${pkg.country} | Avoir Travel`,
      description: pkg.description,
      images: [{ url: pkg.image }],
    },
  };
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return <PackageDetailClient pkg={pkg} />;
}
