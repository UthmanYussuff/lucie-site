"use client";

import { At, CountUp, Head, Initials, Scene, SceneProps, useSceneLoop } from "./kit";
import { CheckIcon } from "../Icons";
import { cx } from "@/lib/motion";

const STEPS = [400, 800, 900, 500, 1900, 700, 2600];

/** Get your money back: a delay email becomes a claim and a refund. */
export default function Refund({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  return (
    <Scene active={active}>
      <At at={1} step={step} className="card">
        <Head title="Northline Rail" sub="Your journey on 12 Nov" avatar={<Initials text="NR" color="#334155" />} />
        Your 10:42 service to Leeds arrived <span className={cx("hl", step >= 2 && "in")}><b>47 minutes late</b></span>. We apologise for the delay.
      </At>
      <At at={3} step={step} className="card">
        <Head title="You're owed money back" sub="Lucie is filing your delay claim" />
        <div className="row">
          <div><small>Ticket</small><b>Return, £64.20</b></div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}><small>Delay</small><b>47 min</b></div>
        </div>
        <div className={cx("prog", step >= 4 && "in")}><i /></div>
      </At>
      <At at={5} step={step} className="card">
        <div className="ok"><CheckIcon w={2.6} />Refund received</div>
        <div className="amt" style={{ marginTop: 8 }}>£<CountUp to={32.1} run={step >= 5} /></div>
      </At>
    </Scene>
  );
}
