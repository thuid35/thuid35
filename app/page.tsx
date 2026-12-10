import Ticker from "@/components/Ticker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ReviewPanel from "@/components/ReviewPanel";
import IndexPreview from "@/components/IndexPreview";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";

const jsonLd = serializeJsonLd(buildJsonLd());

export default function Page() {
  return (
    <>
      {/* Home-page-only structured data: WebSite (site name), Organization, WebPage, events. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip" href="#review">跳到主要內容</a>
      <Ticker />
      <Header />
      <main>
        <Hero />
        <ReviewPanel />
        <IndexPreview />
        <Timeline />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
