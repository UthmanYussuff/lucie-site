"use client";

import { At, Head, Initials, PressButton, Scene, SceneProps, Typewriter, useSceneLoop } from "./kit";
import { cx } from "@/lib/motion";

const STEPS = [400, 900, 1100, 900, 2600, 800, 700, 2600];
const MAIL = [
  { from: "Kids' school", sub: "Trip consent form, 23 replies", av: "KS", color: "#7a5af8", need: true },
  { from: "Weekly newsletter", sub: "Ten reads for your weekend", av: "NL", color: "#94a3b8", need: false },
  { from: "Jordan, landlord", sub: "Boiler service on Thursday?", av: "JL", color: "#0ea5e9", need: true },
  { from: "Shop order", sub: "Your parcel has been dispatched", av: "SH", color: "#94a3b8", need: false },
];

/** An inbox that doesn't own your day: triage, summary, drafted reply. */
export default function Inbox({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  return (
    <Scene active={active}>
      <At at={1} step={step} className={cx("card inbox", step >= 2 && "dim")}>
        <Head title="Inbox" sub="Lucie sorted 46 new emails" />
        {MAIL.map((m) => (
          <div key={m.from} className={cx("row", m.need && "need")}>
            <Initials text={m.av} color={m.color} />
            <div><b>{m.from}</b><small>{m.sub}</small></div>
            {m.need && <span className="tag">Needs you</span>}
          </div>
        ))}
      </At>
      <At at={3} step={step} className="card">
        <Head title="23 messages, in short" sub="Kids' school thread" />
        <ul className="sum">
          <li>Museum trip on Friday 6th</li>
          <li>Consent form due Wednesday</li>
          <li>Packed lunch needed</li>
        </ul>
        <div className="draft">
          <Typewriter text="Signed and attached. Ada will bring a packed lunch. Thanks!" run={step >= 4} />
        </div>
        <PressButton at={5} step={step} label="Send reply" done="Reply sent" />
      </At>
    </Scene>
  );
}
