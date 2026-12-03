import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "找不到頁面",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="wrap nf">
      <p className="mono">error / page-not-found</p>
      <div>
        <p className="slash">404<span className="px" aria-hidden="true"></span> not-found/</p>
        <p className="sub-zh">找不到這個頁面。</p>
      </div>
      <Link className="btn btn-primary" href="/"><span>回到首頁 thuid.net</span><span className="arrow" aria-hidden="true">↗</span></Link>
    </main>
  );
}
