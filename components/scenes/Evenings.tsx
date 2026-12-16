"use client";

import { At, LucieAvatar, Scene, SceneProps, useSceneLoop } from "./kit";
import { MoonIcon } from "../Icons";
import { cx } from "@/lib/motion";

const STEPS = [400, 800, 900, 700, 700, 700, 1300, 1200, 2600];
const PINGS = [
  ["Group chat", "34 new messages"],
  ["News alert", "Markets update"],
  ["Video app", "You might like these"],
];

/** Your evenings back: focus switches on and notifications get held. */
export default function Evenings({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  return (
    <Scene active={active}>
      <At at={1} step={step} className="pill"><i />7:00 PM · Evening mode</At>
      <At at={2} step={step} className="card">
        <div className="row" style={{ border: 0, padding: 0, alignItems: "center" }}>
          <span className="ic" style={{ background: "#fff0e6", color: "var(--orange)" }}><MoonIcon /></span>
          <div><b>Family time until 10 pm</b><small>Only Mum and school can reach you</small></div>
          <span data-at={3} className={cx("sw", step >= 3 && "in")} />
        </div>
      </At>
      <div className={cx("stack", step >= 7 && "held")}>
        {PINGS.map(([t, s], k) => (
          <At key={t} at={4 + k} step={step} className="notif" style={{ ["--k" as string]: k }}>
            <LucieAvatar />
            <div><b>{t}</b><small>{s}</small></div>
          </At>
        ))}
        <div className="heldmsg"><span className="pill"><i style={{ background: "var(--blue)" }} />12 notifications held until 10 pm</span></div>
      </div>
      <At at={8} step={step} className={cx("card", step >= 8 && "grow")}>
        <b>Evening screen time</b>
        <div className="cmp">
          <div>Last week<s style={{ width: "100%" }} />2h 30m</div>
          <div>This week<s className="hi" style={{ width: "26%" }} />38m</div>
        </div>
      </At>
    </Scene>
  );
}
