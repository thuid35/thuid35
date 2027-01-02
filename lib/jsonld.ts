import { events, type EventItem } from "@/lib/events";
import {
  DEPT_EMAIL,
  DEPT_PHONE,
  DEPT_URL,
  FAQ_ITEMS,
  IG_URL,
  LOGO_IMAGE_URL,
  OG_IMAGE_URL,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LAST_MODIFIED_ISO,
  SITE_NAME,
  SITE_PUBLISHED_ISO,
  SITE_TITLE,
  SITE_URL,
  UNIVERSITY_URL,
  UNIVERSITY_WIKI_URL,
  VENUE_COUNTRY,
  VENUE_LOCALITY,
  VENUE_NAME,
  VENUE_POSTAL_CODE,
  VENUE_REGION,
  VENUE_STREET,
} from "@/lib/seo";

/** Serializes JSON-LD for a <script> tag, escaping anything that could close the tag. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(new RegExp("\\u2028", "g"), "\\u2028")
    .replace(new RegExp("\\u2029", "g"), "\\u2029");
}

const LANG = "zh-Hant-TW";

const websiteId = `${SITE_URL}/#website`;
const orgId = `${SITE_URL}/#org`;
const deptId = `${SITE_URL}/#department`;
const universityId = `${SITE_URL}/#university`;
const venueId = `${SITE_URL}/#venue`;
const eventId = (ev: EventItem) => `${ev.url}/#event`;
const navId = (ev: EventItem) => `${SITE_URL}/#nav-${ev.id}`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: VENUE_STREET,
  addressLocality: VENUE_LOCALITY,
  addressRegion: VENUE_REGION,
  postalCode: VENUE_POSTAL_CODE,
  addressCountry: VENUE_COUNTRY,
};

const departmentContactPoint = {
  "@type": "ContactPoint",
  contactType: "department office",
  email: DEPT_EMAIL,
  telephone: DEPT_PHONE,
  url: `${SITE_URL}/contact`,
  areaServed: "TW",
  availableLanguage: ["zh-Hant", "en"],
};

function buildSharedEntities(includedEvents: EventItem[], includeNavParts = false) {
  return [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      alternateName: ["THUiD 35", "東海工設 35", "東海大學工業設計學系第35屆", "THUiD35"],
      url: `${SITE_URL}/`,
      inLanguage: LANG,
      publisher: { "@id": orgId },
      ...(includeNavParts
        ? {
            hasPart: includedEvents.map((ev) => ({ "@id": navId(ev) })),
          }
        : {}),
    },
    {
      "@type": "CollegeOrUniversity",
      "@id": universityId,
      name: "東海大學",
      alternateName: ["Tunghai University", "THU", "東海"],
      url: UNIVERSITY_URL,
      sameAs: [UNIVERSITY_WIKI_URL],
      address: postalAddress,
    },
    {
      "@type": "EducationalOrganization",
      "@id": deptId,
      name: "東海大學工業設計學系",
      alternateName: [
        "東海大學工設系",
        "東海工設",
        "東海工設系",
        "THU ID",
        "Department of Industrial Design, Tunghai University",
      ],
      url: DEPT_URL,
      email: DEPT_EMAIL,
      telephone: DEPT_PHONE,
      address: postalAddress,
      contactPoint: departmentContactPoint,
      parentOrganization: { "@id": universityId },
    },
    {
      "@type": "Place",
      "@id": venueId,
      name: VENUE_NAME,
      address: postalAddress,
      containedInPlace: { "@id": universityId },
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: `${SITE_NAME}（THUiD 35）`,
      alternateName: [
        "東海大學工設系第35屆",
        "東海大學工業設計學系第35屆",
        "東海工設第35屆",
        "東海工設 35",
        "THUiD 35",
        "THUiD35",
        "Tunghai University Industrial Design 35th",
      ],
      description: SITE_DESCRIPTION,
      knowsAbout: [
        "展覽回顧",
        "活動回顧",
        "東海工設週 IDWeek",
        "工業設計",
        "產品設計",
        "展場規劃",
        "互動藝術",
        "3D 列印",
      ],
      url: `${SITE_URL}/`,
      email: DEPT_EMAIL,
      telephone: DEPT_PHONE,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "public relations",
          url: `${SITE_URL}/contact`,
          email: DEPT_EMAIL,
          telephone: DEPT_PHONE,
          areaServed: "TW",
          availableLanguage: ["zh-Hant", "en"],
        },
      ],
      logo: {
        "@type": "ImageObject",
        url: LOGO_IMAGE_URL,
        width: 180,
        height: 180,
      },
      image: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
      },
      sameAs: [IG_URL],
      address: postalAddress,
      location: { "@id": venueId },
      parentOrganization: { "@id": deptId },
      ...(includedEvents.length > 0
        ? { event: includedEvents.map((ev) => ({ "@id": eventId(ev) })) }
        : {}),
    },
  ];
}

function buildExhibitionEventNode(ev: EventItem) {
  const archiveUrl = `${SITE_URL}${ev.archivePath}`;
  const ogImage = `${archiveUrl}/opengraph-image`;
  const localRasterImage = `${SITE_URL}${ev.image}`;
  // Google Rich Results requires raster images (PNG/JPEG/WebP), not SVG.
  const images = ev.imageIsSvg ? [ogImage, OG_IMAGE_URL] : [localRasterImage, ogImage];

  return {
    "@type": "ExhibitionEvent",
    "@id": eventId(ev),
    name: `${ev.title}（${ev.id} 東海大學工設系${ev.typeZh}）`,
    alternateName: [ev.title, ev.subtitle, `${ev.id} ${ev.typeZh}`],
    description: ev.summary,
    keywords: ev.keywords.join(", "),
    startDate: ev.dateISO,
    endDate: ev.endISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    inLanguage: LANG,
    image: images,
    url: ev.url,
    mainEntityOfPage: archiveUrl,
    sameAs: [ev.url],
    organizer: { "@id": orgId },
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "TWD",
      availability: "https://schema.org/InStock",
      url: ev.url,
    },
    location:
      ev.venue === VENUE_NAME
        ? { "@id": venueId }
        : {
            "@type": "Place",
            name: ev.venue,
            address: postalAddress,
            containedInPlace: { "@id": venueId },
          },
  };
}

export function buildJsonLd() {
  const breadcrumbId = `${SITE_URL}/#breadcrumb`;
  const eventsListId = `${SITE_URL}/#events`;
  const faqId = `${SITE_URL}/#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...buildSharedEntities(events, true),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        keywords: SITE_KEYWORDS.join(", "),
        datePublished: SITE_PUBLISHED_ISO,
        dateModified: SITE_LAST_MODIFIED_ISO,
        isPartOf: { "@id": websiteId },
        about: [{ "@id": orgId }, { "@id": deptId }, { "@id": universityId }],
        inLanguage: LANG,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": eventsListId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: `${SITE_URL}/`,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": eventsListId,
        name: "東海大學工業設計學系第35屆 2023–2026 展覽列表",
        numberOfItems: events.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: events.map((ev, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: ev.sitelinkTitle,
          url: `${SITE_URL}${ev.archivePath}`,
          item: { "@id": eventId(ev) },
        })),
      },
      ...events.map(buildExhibitionEventNode),
      ...events.map((ev, i) => ({
        "@type": "SiteNavigationElement",
        "@id": navId(ev),
        position: i + 1,
        name: ev.sitelinkTitle,
        description: ev.sitelinkDescription,
        url: `${SITE_URL}${ev.archivePath}`,
      })),
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: `${SITE_URL}/#faq`,
        inLanguage: LANG,
        isPartOf: { "@id": `${SITE_URL}/#webpage` },
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildEventJsonLd(ev: EventItem) {
  const archiveUrl = `${SITE_URL}${ev.archivePath}`;
  const pageId = `${archiveUrl}/#webpage`;
  const breadcrumbId = `${archiveUrl}/#breadcrumb`;
  const ogImage = `${archiveUrl}/opengraph-image`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...buildSharedEntities([ev], false),
      {
        "@type": "WebPage",
        "@id": pageId,
        url: archiveUrl,
        name: `${ev.sitelinkTitle}｜${SITE_NAME}`,
        description: ev.sitelinkDescription,
        keywords: ev.keywords.join(", "),
        datePublished: ev.dateISO,
        dateModified: SITE_LAST_MODIFIED_ISO,
        isPartOf: { "@id": websiteId },
        about: [{ "@id": eventId(ev) }, { "@id": deptId }, { "@id": universityId }],
        inLanguage: LANG,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImage,
          width: 1200,
          height: 630,
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": eventId(ev) },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: ev.sitelinkTitle,
            item: archiveUrl,
          },
        ],
      },
      buildExhibitionEventNode(ev),
    ],
  };
}

export function buildInfoPageJsonLd({
  type,
  path,
  title,
  description,
}: {
  type: "AboutPage" | "ContactPage" | "WebPage";
  path: string;
  title: string;
  description: string;
}) {
  const url = `${SITE_URL}${path}`;
  const pageId = `${url}/#webpage`;
  const breadcrumbId = `${url}/#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...buildSharedEntities([], false),
      {
        "@type": type,
        "@id": pageId,
        url,
        name: `${title}｜${SITE_NAME}`,
        description,
        datePublished: SITE_PUBLISHED_ISO,
        dateModified: SITE_LAST_MODIFIED_ISO,
        isPartOf: { "@id": websiteId },
        about: [{ "@id": orgId }, { "@id": deptId }, { "@id": universityId }],
        inLanguage: LANG,
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
            item: url,
          },
        ],
      },
    ],
  };
}
