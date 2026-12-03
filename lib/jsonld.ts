import { events } from "@/lib/events";
import {
  DEPT_URL, IG_URL, OG_IMAGE_URL, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, UNIVERSITY_URL,
} from "@/lib/seo";

const LANG = "zh-Hant-TW";

export function buildJsonLd() {
  const eventId = (url: string) => `${url}/#event`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "THUiD 35",
        alternateName: ["THUiD35", "東海工設35屆", "東海大學工業設計學系第35屆"],
        url: `${SITE_URL}/`,
        inLanguage: LANG,
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "THUiD 35 — 東海大學工業設計學系第35屆",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/apple-icon`,
        sameAs: [IG_URL, ...events.map((e) => e.url)],
        parentOrganization: {
          "@type": "EducationalOrganization",
          name: "東海大學工業設計學系",
          url: DEPT_URL,
          parentOrganization: {
            "@type": "CollegeOrUniversity",
            name: "東海大學",
            url: UNIVERSITY_URL,
          },
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#org` },
        inLanguage: LANG,
        primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE_URL },
        mainEntity: { "@id": `${SITE_URL}/#events` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#events`,
        itemListElement: events.map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@id": eventId(e.url) },
        })),
      },
      ...events.map((e) => ({
        "@type": "ExhibitionEvent",
        "@id": eventId(e.url),
        name: e.title,
        alternateName: e.subtitle,
        description: e.slogan,
        startDate: e.dateISO,
        endDate: e.endISO,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        isAccessibleForFree: true,
        inLanguage: LANG,
        image: e.image,
        url: e.url,
        organizer: { "@id": `${SITE_URL}/#org` },
        location: {
          "@type": "Place",
          name: e.venue,
          address: {
            "@type": "PostalAddress",
            streetAddress: "台灣大道四段1727號 東海大學工業設計系館",
            addressLocality: "西屯區",
            addressRegion: "臺中市",
            postalCode: "407224",
            addressCountry: "TW",
          },
        },
      })),
    ],
  };
}
