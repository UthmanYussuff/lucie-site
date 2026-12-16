"use client";

import Image from "next/image";
import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import { ArrowUpIcon, LaptopIcon, PhoneIcon, SpeakAIIcon, StopIcon } from "./Icons";
import { clamp, cx, useReducedMotion } from "@/lib/motion";

const HEADLINE = [["The", "Personal", "AI"], ["for", "what", "Matters."]];

// Bar timings for the listening waveform: [duration s, delay s]
const BARS: [number, number][] = [
  [0.9, 0.0],
  [1.1, 0.2],
  [0.8, 0.4],
  [1.2, 0.1],
  [0.95, 0.3],
  [0.85, 0.5],
  [1.05, 0.15],
  [0.9, 0.35],
  [1.15, 0.05],
  [0.8, 0.45],
  [1.0, 0.25],
  [0.9, 0.55],
  [1.1, 0.1],
  [0.85, 0.3],
  [1.2, 0.4],
  [0.95, 0.2],
  [0.8, 0.5],
  [1.05, 0.0]
];

const IDEAS = [
  "Tell Lucie to get something done for you",
  "Remind me to call Mum on Sunday",
  "Claim back my delayed train fare",
  "What did I promise Priya last week?",
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const sky = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const mascot = useRef<HTMLDivElement>(null);

  // Entrance: words, buttons and mascot rise in once the page has painted.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  // The sky fades to white exactly where the mascot's own white fade starts,
  // then tucks into a rounded card while the headline drifts up as you scroll.
  useEffect(() => {
    const measure = () => {
      const m = mascot.current;
      if (m && sky.current) sky.current.style.setProperty("--sh", `${m.offsetTop + m.offsetHeight * 0.34}px`);
    };
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const h = clamp(y / (vh * 0.9), 0, 1);
      sky.current?.style.setProperty("--in", `${h * Math.min(28, window.innerWidth * 0.03)}px`);
      sky.current?.style.setProperty("--r", `${h * 44}px`);
      if (!reduce && h1.current) {
        h1.current.style.transform = `translate3d(0,${y * -0.18}px,0)`;
        h1.current.style.opacity = String(1 - clamp(y / vh, 0, 1) * 0.9);
      }
    };
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduce]);

  // Rotating, typed placeholder in the ask box.
  const input = useRef<HTMLInputElement>(null);
  const [placeholder, setPlaceholder] = useState(IDEAS[0]);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const listeningRef = useRef(false);
  listeningRef.current = listening;
  const typing = text.trim().length > 0;
  useEffect(() => {
    if (reduce) return;
    let n = 0;
    let typing: ReturnType<typeof setInterval> | undefined;
    const every = setInterval(() => {
      const el = input.current;
      if (!el || document.activeElement === el || el.value || listeningRef.current) return;
      n = (n + 1) % IDEAS.length;
      const text = IDEAS[n];
      let c = 0;
      clearInterval(typing);
      typing = setInterval(() => {
        setPlaceholder(text.slice(0, ++c));
        if (c >= text.length) clearInterval(typing);
      }, 37);
    }, 5600);
    return () => {
      clearInterval(every);
      clearInterval(typing);
    };
  }, [reduce]);

  // Escape stops listening.
  useEffect(() => {
    if (!listening) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && stopListening();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [listening]);

  const stopListening = () => {
    setListening(false);
    requestAnimationFrame(() => input.current?.focus());
  };

  // Empty field: the button starts (or stops) listening. With text: it sends.
  const onButton = (e: MouseEvent<HTMLButtonElement>) => {
    if (listening) {
      e.preventDefault();
      stopListening();
    } else if (!typing) {
      e.preventDefault();
      // TODO: start real speech capture here; this only shows the listening state.
      setListening(true);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!typing) return;
    // TODO: hand the request to the Lucie web app / onboarding flow.
    setText("");
    setPlaceholder("Lucie is on it. Get the app to finish setting up.");
  };

  let w = 0;
  return (
    <section className={cx("hero", ready && "ready")}>
      <div className="sky" ref={sky} />
      <div className="wrap">
        <h1 ref={h1}>
          {HEADLINE.map((line, l) => (
            <span key={l}>
              {l > 0 && <br />}
              {line.map((word, i) => (
                <span key={word}>
                  {i > 0 && " "}
                  <span className="w" style={{ transitionDelay: `${0.08 + w++ * 0.07}s` }}>
                    {word}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="ctas fade-up" style={{ transitionDelay: ".55s" }} id="get">
          <a className="btn pri" href="#get">
            <PhoneIcon />
            Get Lucie for iPhone
          </a>
          <a className="btn sec" href="#get">
            <LaptopIcon />
            Get Lucie for Mac
          </a>
        </div>

        <form
          className={cx("ask fade-up", listening && "listening", typing && !listening && "typing")}
          style={{ transitionDelay: ".7s" }}
          onSubmit={onSubmit}
        >
          <input
            ref={input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Tell Lucie to get something done for you"
            placeholder={placeholder}
          />
          <div className="listen" aria-live="polite" onClick={stopListening}>
            <span className="eq" aria-hidden>
              {BARS.map(([d, dl], i) => (
                <i key={i} style={{ animationDuration: `${d}s`, animationDelay: `-${dl}s` }} />
              ))}
            </span>
            {listening && <span>Lucie is listening</span>}
          </div>
          <button
            type="submit"
            onClick={onButton}
            aria-label={listening ? "Stop listening" : typing ? "Send to Lucie" : "Talk to Lucie"}
          >
            <SpeakAIIcon className="ic-speak" />
            <ArrowUpIcon className="ic-send" />
            <StopIcon className="ic-stop" />
          </button>
        </form>

        <div className="mascot" ref={mascot}>
          <div className="bob">
            <Image
              src="/mascot.webp"
              alt="Lucie, a white beluga in an orange knitted beanie, waving"
              width={1000}
              height={831}
              priority
              sizes="(max-width: 700px) 88vw, 620px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
