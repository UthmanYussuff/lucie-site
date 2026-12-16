"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

// 17 bars as in the design: thin and short at the edges, widest behind the film.
// [width, height] taken from the 3472px-wide artboard.
const BARS: [number, number][] = [
  [20, 69], [40, 79], [60, 88], [80, 91], [100, 97], [180, 100],
  [240, 100], [240, 100], [240, 100], [240, 100], [240, 100],
  [180, 100], [100, 97], [80, 91], [60, 88], [40, 79], [20, 69],
];

export default function Screens() {
  const section = useRef<HTMLElement>(null);
  const cols = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // The bars swell under the cursor, like an equaliser reacting to your hand,
  // and settle back to rest when the cursor leaves. They stay still otherwise.
  useEffect(() => {
    const el = section.current;
    const wrap = cols.current;
    if (!el || !wrap) return;
    const bars = Array.from(wrap.querySelectorAll<HTMLElement>("i"));
    const cur = bars.map(() => 1);
    let mx: number | null = null;
    let on = false;
    let raf = 0;

    const loop = () => {
      if (!on) return;
      bars.forEach((b, i) => {
        const r = b.getBoundingClientRect();
        const dx = mx === null ? 1e4 : mx - (r.left + r.width / 2);
        const target = 1 + 0.4 * Math.exp(-(dx * dx) / (2 * 80 * 80));
        cur[i] += (target - cur[i]) * 0.12;
        b.style.transform = `scaleY(${cur[i].toFixed(4)})`;
      });
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => { mx = e.clientX; };
    const leave = () => { mx = null; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="screens" id="devices" ref={section} aria-label="One Lucie, every screen">
      <div className="cols" ref={cols} aria-hidden>
        {BARS.map(([w, h], i) => (
          <i key={i} style={{ ["--w" as string]: `${(w / 34.72).toFixed(3)}%`, ["--h" as string]: `${h}%`, ["--r" as string]: `${(Math.min(w / 2, 40) / 34.72).toFixed(3)}vw` }} />
        ))}
      </div>

      <Reveal className="wrap">
        <h2>One Lucie,<br />every screen.</h2>
        <p className="sub">Lucie syncs on every device in real time. Start on your Mac. Pick up on your iPhone. Or the other way round.</p>
      </Reveal>

      <Reveal className={playing ? "film playing" : "film"} delay={0.1}>
        <video
          ref={video}
          preload="metadata"
          playsInline
          poster="/film/poster.jpg"
          controls={playing}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        >
          <source src="/film/lucie-film.mp4" type="video/mp4" />
          <track kind="captions" src="/film/lucie-captions.vtt" srcLang="en" label="English" />
        </video>
        <button className="playbtn" aria-label="Play the Lucie film" onClick={() => video.current?.play().catch(() => {})}>
          <i>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
          </i>
          Watch the film <small>0:49</small>
        </button>
      </Reveal>
    </section>
  );
}
