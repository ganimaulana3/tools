import type { MetadataRoute } from "next";

// Sitemap butuh URL absolut — set SITE_URL ke domain production
// (mis. https://tools.ganii.my.id). Fallback localhost untuk development.
const BASE_URL = process.env.SITE_URL ?? "http://localhost:3000";

const STATIC_ROUTES: Array<{
  path: string;
  priority: number;
}> = [
  { path: "", priority: 1 },
  { path: "/slowed-reverb", priority: 0.8 },
  { path: "/8d-audio", priority: 0.8 },
  { path: "/pdf-merge", priority: 0.8 },
  { path: "/pdf-compress", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return STATIC_ROUTES.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}
