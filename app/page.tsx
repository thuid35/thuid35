import type { Metadata } from "next";
import Ticker from "@/components/Ticker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ReviewPanel from "@/components/ReviewPanel";
import IndexPreview from "@/components/IndexPreview";
import Timeline from "@/components/Timeline";
import AboutFaq from "@/components/AboutFaq";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "zh-Hant-TW": `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
    },
  },
};

const jsonLd = serializeJsonLd(buildJsonLd());

export default function Page() {
  return (
    <>
      {/* Home-page-only structured data: WebSite, University/Department/Organization, CollectionPage, BreadcrumbList, ItemList, ExhibitionEvents, FAQPage. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip" href="#review">跳到主要內容</a>
      <Ticker />
      <Header />
      <main>
        <Hero />
        <ReviewPanel />
        <IndexPreview />
        <Timeline />
        <AboutFaq />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
