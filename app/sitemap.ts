import { MetadataRoute } from "next";
import { CLINIC_PATH, SITE_URL } from "@/lib/site";

// Only pages meant to appear in search. /thank-you is left out on purpose (it's noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}${CLINIC_PATH}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
