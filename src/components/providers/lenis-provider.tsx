"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: InstanceType<typeof Lenis> | null = null;
    let raf = 0;
    let cancelled = false;

    void import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      try {
        lenis = new LenisCtor({
          lerp: 0.1,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.2,
        });
      } catch (e) {
        console.warn("[Lenis] init failed:", e);
        return;
      }

      const tick = (time: number) => {
        if (cancelled) return;
        lenis?.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      try {
        lenis?.destroy();
      } catch {
        /* ignore */
      }
      lenis = null;
    };
  }, []);

  return <>{children}</>;
}
