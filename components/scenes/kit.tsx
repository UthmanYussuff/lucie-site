"use client";

import Image from "next/image";
import { CSSProperties, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/lib/motion";

/**
 * Plays a scene as a looping timeline. `steps[k]` is how long step k is held
 * before step k+1 starts; after the last step the scene clears and loops.
 * Returns the current step number (0 = empty).
 */
export function useSceneLoop(steps: number[], active: boolean, reduce: boolean, runKey: number): number {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active) {
      const t = setTimeout(() => setStep(0), 700);
      return () => clearTimeout(t);
    }
    if (reduce) {
      setStep(99);
      return;
    }
    let k = 0;
    let t: ReturnType<typeof setTimeout>;
    setStep(0);
    const next = () => {
      k++;
      if (k > steps.length - 1) {
        k = 0;
        setStep(0);
        t = setTimeout(next, 700);
        return;
      }
      setStep(k);
      t = setTimeout(next, steps[k]);
    };
    t = setTimeout(next, steps[0]);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduce, runKey]);
  return step;
}

export type SceneProps = { active: boolean; reduce: boolean; runKey: number };

/** One animated panel inside the stage. Scales its content down to fit short screens. */
export function Scene({ active, children }: { active: boolean; children: ReactNode }) {
  const col = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const c = col.current;
    const stage = c?.closest<HTMLElement>(".stage");
    if (!c || !stage) return;
    const fit = () => c.style.setProperty("--fit", Math.min(1, (stage.clientHeight * 0.86) / c.offsetHeight).toFixed(3));
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={cx("scene", active && "on")} aria-hidden={!active}>
      <div className="col" ref={col}>
        {children}
      </div>
    </div>
  );
}

/** Any element that fades up when the timeline reaches step `at`. */
export function At({
  at,
  step,
  as: Tag = "div",
  className,
  style,
  children,
}: {
  at: number;
  step: number;
  as?: "div" | "span";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <Tag data-at={at} className={cx(className, step >= at && "in")} style={style}>
      {children}
    </Tag>
  );
}

export const LucieAvatar = ({ size = 34 }: { size?: number }) => (
  <Image src="/icon.png" alt="" width={size} height={size} />
);

export function Head({ title, sub, avatar }: { title: string; sub: string; avatar?: ReactNode }) {
  return (
    <div className="head">
      {avatar ?? <LucieAvatar />}
      <div>
        <b>{title}</b>
        <small>{sub}</small>
      </div>
    </div>
  );
}

export const Initials = ({ text, color }: { text: string; color: string }) => (
  <span className="av" style={{ background: color }}>
    {text}
  </span>
);

/** Types `text` out once `run` turns true; clears when it turns false. */
export function Typewriter({ text, run }: { text: string; run: boolean }) {
  const [n, setN] = useState(0);
  const [caret, setCaret] = useState(false);
  useEffect(() => {
    if (!run) {
      setN(0);
      setCaret(false);
      return;
    }
    setCaret(true);
    let c = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      setN(++c);
      t = c < text.length ? setTimeout(tick, 30) : setTimeout(() => setCaret(false), 600);
    };
    tick();
    return () => clearTimeout(t);
  }, [run, text]);
  return <span className={cx(caret && "type")}>{text.slice(0, n)}</span>;
}

/** Counts up to `to` with an ease-out once `run` turns true. */
export function CountUp({ to, run, decimals = 2 }: { to: number; run: boolean; decimals?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) {
      setV(0);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const f = (now: number) => {
      const t = Math.min(1, (now - t0) / 1200);
      setV(to * (1 - (1 - t) ** 3));
      if (t < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v.toFixed(decimals)}</>;
}

/** A button that gets pressed at step `at` and shows `done` afterwards. */
export function PressButton({
  at,
  step,
  label,
  done,
  className,
}: {
  at: number;
  step: number;
  label: string;
  done: string;
  className?: string;
}) {
  return <span className={cx("act", className, step === at && "press", step > at && "done")}>{step > at ? done : label}</span>;
}

export function Tick({ at, step }: { at: number; step: number }) {
  return (
    <span data-at={at} className={cx("tick", step >= at && "in")}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
        <path d="M5 12l5 5 9-10" />
      </svg>
    </span>
  );
}

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz0123456789#$%&@";

/** Scrambles `text` letter by letter into cipher text once `run` turns true. */
export function Scramble({ text, run }: { text: string; run: boolean }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!run) {
      setOut(text);
      return;
    }
    let i = 0;
    const t = setInterval(() => {
      i++;
      setOut([...text].map((c, j) => (c === " " ? " " : j < i * 1.4 ? CHARS[(Math.random() * CHARS.length) | 0] : c)).join(""));
      if (i * 1.4 > text.length + 6) clearInterval(t);
    }, 45);
    return () => clearInterval(t);
  }, [run, text]);
  return <>{out}</>;
}
