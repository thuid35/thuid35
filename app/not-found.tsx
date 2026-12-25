import type { Metadata } from "next";
import Link from "next/link";
import { events } from "@/lib/events";

export const metadata: Metadata = {
  title: "找不到頁面",
  description: "找不到此頁面，請返回東海大學工設系第35屆（THUiD 35）首頁或瀏覽 2023–2026 展覽檔案。",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="wrap nf">
      <p className="mono">error / page-not-found</p>
      <div>
        <h1 className="slash">404<span className="px" aria-hidden="true"></span> not-found/</h1>
        <p className="sub-zh">找不到這個頁面。您可以返回首頁或瀏覽東海大學工設系第35屆各場展覽檔案。</p>
        <ul className="nf-links">
          {events.map((ev) => (
            <li key={ev.id}>
              <Link className="inline-link" href={ev.archivePath}>
                {ev.id} {ev.typeZh}：《{ev.title}》
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Link className="btn btn-primary" href="/"><span>回到首頁 thuid.net</span><span className="arrow" aria-hidden="true">↗</span></Link>
    </main>
  );
}
