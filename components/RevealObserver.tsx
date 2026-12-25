"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (els.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending: HTMLElement[] = [];

    // Immediately reveal elements already within or above the initial viewport to protect LCP.
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.05) {
        el.classList.add("is-in");
      } else {
        pending.push(el);
      }
    });

    if (pending.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05 },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
