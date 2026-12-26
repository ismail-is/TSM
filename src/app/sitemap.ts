import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  {
    path: "/airport-taxi-mangalore",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/outstation-taxi-mangalore",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/innova-cab-mangalore",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/tempo-traveller-mangalore",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/mini-bus-hire-mangalore",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/wedding-car-rental-mangalore",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/mangalore-to-coorg-taxi",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/mangalore-to-udupi-taxi",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/mangalore-to-dharmasthala-taxi",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/mangalore-to-kukke-subramanya-taxi",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  { path: "/fleet", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return STATIC_ROUTES.map((route) => ({
    url:
      route.path === "/"
        ? BUSINESS.domain
        : `${BUSINESS.domain}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
