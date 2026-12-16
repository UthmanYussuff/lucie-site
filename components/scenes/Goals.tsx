"use client";

import { At, Head, LucieAvatar, Scene, SceneProps, useSceneLoop } from "./kit";

const STEPS = [400, 900, 600, 600, 600, 1200, 1300, 900, 2600];

/** Goals you actually keep: runs get scheduled and rescheduled around life. */
export default function Goals({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  const moved = step >= 6;
  return (
    <Scene active={active}>
      <At at={1} step={step} className="card">
        <Head title="Run a 10K by March" sub="Three runs a week, made to fit" />
        <div className="week">
          <div className="d">Mon<div className="cell"><span className="blk mtg">Work</span></div></div>
          <div className="d">Tue<div className="cell"><At as="span" at={2} step={step} className="blk">Run</At></div></div>
          <div className="d">Wed<div className="cell"><span className="blk mtg">Work</span></div></div>
          <div className="d">Thu
            <div className="cell">
              <At as="span" at={3} step={step} className="blk moved" style={moved ? { transform: "translateX(calc(100% + 11px))" } : undefined}>Run</At>
              <At as="span" at={5} step={step} className="blk late">Call</At>
            </div>
          </div>
          <div className="d">Fri<div className="cell" /></div>
          <div className="d">Sat<div className="cell"><At as="span" at={4} step={step} className="blk">Run</At></div></div>
          <div className="d">Sun<div className="cell" /></div>
        </div>
      </At>
      <At at={6} step={step} className="notif">
        <LucieAvatar />
        <div><b>Thursday filled up</b><small>Your run moved to Friday, 7:00 am</small></div>
      </At>
      <At at={7} step={step} className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <b>Week 6 of 10</b>
          <small style={{ color: "var(--mute)" }}>On track</small>
        </div>
        <At at={8} step={step} className="goalbar"><i /></At>
      </At>
    </Scene>
  );
}
