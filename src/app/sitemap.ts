import { MetadataRoute } from "next";
import { DESTINATIONS, PACKAGES } from "@/data/travelData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.avoirtravel.com";

  const staticRoutes = [
    "",
    "/journeys",
    "/destinations",
    "/about",
    "/visa",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const destinationRoutes = DESTINATIONS.map((d) => ({
    url: `${baseUrl}/destinations/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const packageRoutes = PACKAGES.map((p) => ({
    url: `${baseUrl}/journeys/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...destinationRoutes, ...packageRoutes];
}
