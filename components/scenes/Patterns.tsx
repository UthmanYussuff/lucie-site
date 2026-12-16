"use client";

import { At, Head, PressButton, Scene, SceneProps, useSceneLoop } from "./kit";
import { cx } from "@/lib/motion";

const STEPS = [400, 500, 500, 700, 900, 1300, 700, 2600];
const WEEK: [string, number, boolean][] = [
  ["M", 52, false], ["T", 86, true], ["W", 40, false], ["T", 92, true], ["F", 46, false], ["S", 20, false], ["S", 14, false],
];

/** See what you've been missing: data sources connect into one insight. */
export default function Patterns({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  return (
    <Scene active={active}>
      <div className="chips">
        <At as="div" at={1} step={step} className="chip"><i style={{ background: "#7a5af8" }}>z</i>Sleep <span>6h 10m</span></At>
        <At as="div" at={2} step={step} className="chip"><i style={{ background: "var(--blue)" }}>31</i>Calendar <span>6 meetings</span></At>
        <At as="div" at={3} step={step} className="chip"><i style={{ background: "var(--orange)" }}>↗</i>Steps <span>3,240</span></At>
      </div>
      <svg data-at={4} className={cx("links", step >= 4 && "in")} viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden>
        <path d="M40 0 C40 20 150 14 150 34" />
        <path d="M150 0 V34" />
        <path d="M260 0 C260 20 150 14 150 34" />
      </svg>
      <At at={5} step={step} className={cx("card", step >= 5 && "grow")}>
        <Head title="Lucie noticed a pattern" sub="From the last 4 weeks" />
        On days with 5+ meetings, you sleep <b>48 minutes less</b>.
        <div className="bars">
          {WEEK.map(([d, h, hi], i) => (
            <div key={i}>
              <s className={cx(hi && "hi")} style={{ height: `${h * 0.75}%` }} />
              {d}
            </div>
          ))}
        </div>
        <PressButton at={6} step={step} label="Keep Thursday evening free" done="Thursday 6–9 pm blocked" />
      </At>
    </Scene>
  );
}
