"use client";

import { RefObject, useEffect, useState } from "react";

/** Tracks whether an element is on screen. With `once`, stays true after the first time. */
export function useInView(ref: RefObject<Element | null>, threshold = 0.2, once = false): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once]);
  return inView;
}
