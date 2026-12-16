"use client";

import { At, Head, LucieAvatar, Scene, SceneProps, Tick, useSceneLoop } from "./kit";
import { cx } from "@/lib/motion";

const STEPS = [400, 900, 900, 800, 1000, 900, 800, 2600];

/** One less thing to remember: a promise in a chat becomes a reminder. */
export default function PromiseKeeper({ active, reduce, runKey }: SceneProps) {
  const step = useSceneLoop(STEPS, active, reduce, runKey);
  return (
    <Scene active={active}>
      <At at={1} step={step} className="bubble">
        Sure, I&apos;ll send Priya the lease documents <span className={cx("hl", step >= 2 && "in")}>before the 28th</span>.
      </At>
      <At at={3} step={step} className="card">
        <Head title="Got it, I'll keep track" sub="Promise made in Messages" />
        I&apos;ll remind you on <b>Wed 26th at 9:00</b>, two days before it&apos;s due.
      </At>
      <At at={4} step={step} className="pill"><i />Wednesday 26th, 9:00</At>
      <At at={5} step={step} className="notif drop">
        <LucieAvatar />
        <div><b>Send Priya the lease documents</b><small>You promised these by the 28th</small></div>
        <Tick at={6} step={step} />
      </At>
    </Scene>
  );
}
