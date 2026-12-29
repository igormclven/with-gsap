import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

const ROUTES = [
  { path: "", priority: 1, changeFrequency: "monthly" as const },
  { path: "/recetas", priority: 0.9, changeFrequency: "monthly" as const },
  {
    path: "/laboratorio",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/como-funciona",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}/`.replace(/(?<!:)\/{2,}/g, "/"),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
