import Script from "next/script";

// Google's standard GTM snippet, extended to several containers on one shared dataLayer.
// (@next/third-parties' GoogleTagManager uses fixed script ids, so a second copy would be deduped.)
export function GoogleTagManagers({ ids }: { ids: string[] }) {
  if (ids.length === 0) return null;
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
      </Script>
      {ids.map((id) => (
        <Script
          key={id}
          id={`gtm-${id}`}
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
        />
      ))}
    </>
  );
}

export function GoogleTagManagersNoScript({ ids }: { ids: string[] }) {
  if (ids.length === 0) return null;
  return (
    <noscript>
      {ids.map((id) => (
        <iframe
          key={id}
          src={`https://www.googletagmanager.com/ns.html?id=${id}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      ))}
    </noscript>
  );
}
