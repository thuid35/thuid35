import type { MetadataRoute } from "next";
import { events } from "@/lib/events";
import { OG_IMAGE_URL, SITE_LAST_MODIFIED_ISO, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_LAST_MODIFIED_ISO);

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [OG_IMAGE_URL],
    },
    ...events.map((ev) => ({
      url: `${SITE_URL}${ev.archivePath}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [`${SITE_URL}${ev.archivePath}/opengraph-image`],
    })),
  ];
}
