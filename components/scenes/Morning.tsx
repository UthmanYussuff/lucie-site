"use client";

import { At, Head, Scene, SceneProps, Tick, useSceneLoop } from "./kit";
import { CalendarIcon, CardIcon, GiftIcon, RainIcon } from "../Icons";

const STEPS = [400, 700, 600, 600, 600, 600, 900, 2600];

/** Your day, ready before you are: the morning brief builds itself. */
export default function Morning({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  return (
    <Scene active={active}>
      <At at={1} step={step} className="pill"><i />7:00 AM · Your day is ready</At>
      <At at={2} step={step} className="card">
        <Head title="Good morning, Amara" sub="Tuesday · 3 things need you today" />
        <At at={3} step={step} className="row">
          <span className="ic" style={{ background: "#e7efff", color: "var(--blue)" }}><CalendarIcon /></span>
          <div><b>Dentist at 9:30</b><small>Leave by 9:05, traffic is heavy</small></div>
          <Tick at={7} step={step} />
        </At>
        <At at={4} step={step} className="row">
          <span className="ic" style={{ background: "#eef2f7", color: "#4b5563" }}><RainIcon /></span>
          <div><b>Rain from 5 pm</b><small>Take the umbrella to the gym</small></div>
        </At>
        <At at={5} step={step} className="row">
          <span className="ic" style={{ background: "#fff0e6", color: "var(--orange)" }}><GiftIcon /></span>
          <div><b>Mum&apos;s birthday is Friday</b><small>Three gift ideas saved for you</small></div>
        </At>
        <At at={6} step={step} className="row">
          <span className="ic" style={{ background: "#eafaf0", color: "#17a34a" }}><CardIcon /></span>
          <div><b>Council tax due today</b><small>£142, ready to pay</small></div>
        </At>
      </At>
    </Scene>
  );
}
