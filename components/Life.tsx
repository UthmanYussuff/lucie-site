"use client";

import Image from "next/image";
import { ReactNode, useEffect, useRef } from "react";
import Reveal from "./Reveal";
import { At, PressButton, Scramble, useSceneLoop } from "./scenes/kit";
import { clamp, cx, useReducedMotion } from "@/lib/motion";
import { useInView } from "@/lib/useInView";
import { CalendarIcon } from "./Icons";

/** Runs a looping timeline only while its box is on screen. */
function LoopBox({ steps, children }: { steps: number[]; children: (step: number) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.4);
  const reduce = useReducedMotion();
  const step = useSceneLoop(steps, inView, reduce, 0);
  return (
    <div className="pvis" ref={ref}>
      {children(step)}
    </div>
  );
}

const Toggle = ({ at, step }: { at?: number; step: number }) => (
  <span data-at={at} className={cx("sw", at !== undefined && step >= at && "in")} />
);

const SOURCES = [
  { name: "Calendar", bg: "#e7efff", color: "var(--blue)", icon: <CalendarIcon />, at: 1 },
  { name: "Health", bg: "#ffeef0", color: "#e11d48", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>, at: 2 },
  { name: "Messages", bg: "#eafaf0", color: "#17a34a", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M4 5h16v11H8l-4 4z" /></svg>, at: 3 },
  { name: "Location", bg: "#f2f4f7", color: "#6b6f76", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" /><circle cx="12" cy="10" r="2" /></svg>, at: undefined },
];

const CARDS: { title: string; body: string; steps: number[]; visual: (step: number) => ReactNode }[] = [
  {
    title: "01 - You choose what Lucie can see.",
    body: "Every source is connected by you, on purpose.",
    steps: [600, 900, 900, 900, 2600],
    visual: (step) => (
      <div className="card">
        {SOURCES.map((s) => (
          <div className="src" key={s.name}>
            <span className="ic" style={{ background: s.bg, color: s.color }}>{s.icon}</span>
            <b>{s.name}</b>
            <Toggle at={s.at} step={step} />
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "02 - You can disconnect any source.",
    body: "At any time, without explanation.",
    steps: [600, 1200, 500, 2600],
    visual: (step) => (
      <div className={cx("card", step >= 3 && "gone")}>
        <div className="head">
          <span className="av" style={{ background: "#ea4335" }}>M</span>
          <div><b>Gmail</b><small><span className="dot" /><span className="stat" /></small></div>
        </div>
        Lucie reads your inbox to find what needs you.
        <div><PressButton className="ghost" at={2} step={step} label="Disconnect" done="Disconnected" /></div>
      </div>
    ),
  },
  {
    title: "03 - You always know why.",
    body: "Every suggestion shows the signals and context behind it.",
    steps: [600, 1000, 500, 2800],
    visual: (step) => (
      <div className="card">
        <div className="head">
          <Image src="/icon.png" alt="" width={34} height={34} />
          <div><b>Try to be in bed by 10:30</b><small>Suggestion for tonight</small></div>
        </div>
        <span className={cx("why", step === 1 && "press")}>Why this?</span>
        <At at={2} step={step} className="sigs">
          <div className="sig"><i />You slept 5h 40m last night</div>
          <div className="sig"><i />Your flight leaves at 7:05 tomorrow</div>
          <div className="sig"><i />6 meetings on your calendar</div>
        </At>
      </div>
    ),
  },
  {
    title: "04 - Your data stays private.",
    body: "Encrypted in transit and at rest, with an extra layer on the most sensitive data.",
    steps: [700, 1600, 2800],
    visual: (step) => (
      <div className={cx("card", step >= 1 && "locked")} style={{ textAlign: "center" }}>
        <div className="lock">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
            <rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor" stroke="none" />
            <path className="shackle" d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
        <div className="enc"><Scramble text="Dentist on Tuesday, 9:30" run={step >= 1} /></div>
        <small style={{ color: "var(--mute)" }}>Encrypted in transit and at rest</small>
      </div>
    ),
  },
];

export default function Life() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // The section pins while you scroll; vertical scroll slides the card row
  // sideways (and back again when you scroll up).
  useEffect(() => {
    const sec = section.current;
    const row = track.current;
    const box = pin.current;
    if (!sec || !row || !box) return;
    let dist = 0;
    const measure = () => {
      const last = row.lastElementChild as HTMLElement | null;
      if (!last) return;
      dist = Math.max(0, last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(row).paddingRight) - row.clientWidth);
      sec.style.height = `${box.offsetHeight + Math.max(dist * 1.6, window.innerHeight * 0.5)}px`;
    };
    const onScroll = () => {
      const run = sec.offsetHeight - window.innerHeight;
      const p = run > 0 ? clamp(-sec.getBoundingClientRect().top / run, 0, 1) : 0;
      const t = clamp((p - 0.06) / 0.88, 0, 1); // short hold at both ends
      row.style.transform = `translate3d(${-t * dist}px,0,0)`;
    };
    const update = () => {
      measure();
      onScroll();
    };
    const ro = new ResizeObserver(update);
    ro.observe(row);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="life" id="privacy" ref={section} aria-label="Your life remains yours">
      <div className="lpin" ref={pin}>
        <Reveal className="wrap">
          <h2>Your life<br />remains yours.</h2>
          <p className="sub">You choose what to share. You stay in control.</p>
        </Reveal>
        <div className="track" ref={track}>
          {CARDS.map((c, i) => (
            <Reveal as="article" className="pcard" key={c.title} delay={i * 0.08}>
              <LoopBox steps={c.steps}>{c.visual}</LoopBox>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
