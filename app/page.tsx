import Ticker from "@/components/Ticker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ReviewPanel from "@/components/ReviewPanel";
import IndexPreview from "@/components/IndexPreview";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export default function Page() {
  return (
    <>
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
