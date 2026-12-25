import type { MetadataRoute } from "next";
import { events } from "@/lib/events";
import { OG_IMAGE_URL, SITE_LAST_MODIFIED_ISO, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_LAST_MODIFIED_ISO);
  const homeRasterImages = [
    OG_IMAGE_URL,
    ...events.filter((ev) => !ev.imageIsSvg).map((ev) => `${SITE_URL}${ev.image}`),
  ];

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: homeRasterImages,
    },
    ...events.map((ev) => ({
      url: `${SITE_URL}${ev.archivePath}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: ev.imageIsSvg
        ? [`${SITE_URL}${ev.archivePath}/opengraph-image`]
        : [`${SITE_URL}${ev.image}`, `${SITE_URL}${ev.archivePath}/opengraph-image`],
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
