"use client";

import { ComponentType, CSSProperties, useEffect, useRef, useState } from "react";
import { clamp, smoothstep, useReducedMotion } from "@/lib/motion";
import type { SceneProps } from "./scenes/kit";
import Patterns from "./scenes/Patterns";
import Morning from "./scenes/Morning";
import Refund from "./scenes/Refund";
import PromiseKeeper from "./scenes/Promise";
import Inbox from "./scenes/Inbox";
import Evenings from "./scenes/Evenings";
import Goals from "./scenes/Goals";

type Feature = { title: string; body: string; Scene: ComponentType<SceneProps> };

const FEATURES: Feature[] = [
  {
    title: "See what you’ve been missing.",
    body: "Lucie connects the dots between your habits, health, calendar and daily life, revealing patterns you might never notice yourself.",
    Scene: Patterns,
  },
  {
    title: "Your day, ready before you are.",
    body: "Wake up knowing what matters today, without opening five different apps.",
    Scene: Morning,
  },
  {
    title: "Get your money back.",
    body: "A delayed train, an unfair charge or a refund that never came. Lucie helps you claim what’s yours.",
    Scene: Refund,
  },
  {
    title: "One less thing to remember.",
    body: "From important deadlines to promises you made weeks ago, Lucie helps you stay on top of the things that matter.",
    Scene: PromiseKeeper,
  },
  {
    title: "An inbox that doesn’t own your day.",
    body: "Lucie finds what needs your attention, summarises long conversations and prepares replies for you.",
    Scene: Inbox,
  },
  {
    title: "Your evenings back from your phone.",
    body: "Protect your attention, be present with the people you love and stop losing hours to endless scrolling.",
    Scene: Evenings,
  },
  {
    title: "Goals you actually keep.",
    body: "Turn your intentions into commitments. Lucie helps you make room for them, even when life gets busy.",
    Scene: Goals,
  },
];

const N = FEATURES.length;

/**
 * Pinned "What Lucie does for you" section. Scrolling through it moves the
 * list up item by item (the active one at full opacity, upcoming ones faded,
 * passed ones fading out) while the stage plays that item's animation.
 */
export default function Features() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const section = useRef<HTMLElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []) as HTMLLIElement[];
    let tops: number[] = [];

    const measure = () => {
      tops = items.map((li) => li.offsetTop);
      const last = items[N - 1];
      if (!win.current || !last) return;
      if (window.innerWidth > 860) {
        win.current.style.setProperty("--lh", `${Math.min(last.offsetTop + last.offsetHeight + 6, window.innerHeight * 0.52)}px`);
      } else {
        win.current.style.removeProperty("--lh");
      }
    };

    const onScroll = () => {
      const el = section.current;
      if (!el || !list.current) return;
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / (el.offsetHeight - window.innerHeight), 0, 1);
      const s = p * (N - 1);
      const i = Math.min(Math.floor(s), N - 1);
      // Hold on each item, then glide to the next one.
      const f = i + smoothstep(clamp((s - i - 0.3) / 0.4, 0, 1));
      const a = clamp(Math.round(f), 0, N - 1);
      const fi = Math.floor(f);
      const off = tops[fi] + (tops[Math.min(fi + 1, N - 1)] - tops[fi]) * (f - fi);
      list.current.style.transform = `translate3d(0,${-off}px,0)`;

      items.forEach((li, j) => {
        const d = j - f;
        li.style.opacity = (d < 0 ? clamp(1 + d * 1.6, 0, 1) : 1 - Math.min(d, 1) * 0.74).toFixed(3);
        const para = li.querySelector("p");
        if (para) para.style.opacity = (d < 0 ? 1 : 1 - Math.min(d, 1) * 0.5).toFixed(3);
      });

      if (a !== activeRef.current) {
        activeRef.current = a;
        setActive(a);
      }
    };

    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Restart the visible animation from the top when the section comes into view.
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setRunKey((k) => k + 1)), { threshold: 0.35 });
    if (stage.current) io.observe(stage.current);

    measure();
    onScroll();
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="feat" id="features" ref={section} aria-label="What Lucie does for you" style={{ "--n": N } as CSSProperties}>
      <div className="pin">
        <div className="wrap fgrid">
          <div className="left">
            <p className="kick">Less to remember. More to live.</p>
            <h2>What Lucie does for you.</h2>
            <div className="listwin" ref={win}>
              <ol className="list" ref={list}>
                {FEATURES.map((f) => (
                  <li className="item" key={f.title}>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="stage" ref={stage}>
            <div className="wave" />
            {FEATURES.map(({ Scene, title }, i) => (
              <Scene key={title} active={i === active} reduce={reduce} runKey={runKey} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
