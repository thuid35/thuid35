"use client";

import { useEffect, useRef, useState } from "react";

export default function EventImage({
  src,
  title,
  alt,
  eager = false,
}: {
  src: string;
  title: string;
  alt: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // image may have errored before hydration
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <>
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={800}
        height={600}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        hidden={failed}
        onError={() => setFailed(true)}
      />
      <div className="fallback" hidden={!failed}>{title}</div>
    </>
  );
}
