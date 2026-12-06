"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Opening a page at /#section: the browser jumps while the page is still hidden
    // behind app/loading.tsx, so that jump is lost. Jump once the section is laid out
    // (an element inside the hidden container has no layout boxes yet).
    let hashFrame = 0;
    const hashStart = performance.now();
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target && target.getClientRects().length > 0) {
        // Lenis caps scrolling at the page height it last measured, which may be from
        // before the content appeared, so measure again first.
        lenis.resize();
        lenis.scrollTo(target, { immediate: true, force: true });
      } else if (performance.now() - hashStart < 5000) {
        hashFrame = requestAnimationFrame(scrollToHash);
      }
    };
    if (window.location.hash) hashFrame = requestAnimationFrame(scrollToHash);

    return () => {
      cancelAnimationFrame(hashFrame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
