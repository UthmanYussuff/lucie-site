"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const FAQS: [string, string][] = [
  ["What is Lucie?", "Lucie is a personal AI that understands your life. It remembers what matters, connects the context across your days, and helps at the right moment."],
  ["Do I need a smartwatch or wearable?", "No. You can start with a conversation. Connecting your calendar or wearable is optional and helps Lucie understand more of your life."],
  ["Will Lucie message me all day?", "No. Lucie knows when to stay quiet. It reaches out when there’s something worth your attention, rather than sending constant reminders."],
  ["Can I control what Lucie remembers?", "Yes. You choose what Lucie can remember and which sources it can access. You can edit, remove, or disconnect anything at any time."],
  ["Can I use Lucie on my computer?", "Yes. Lucie is available on iPhone and Mac, with the same context and memories. On your Mac, it can also understand what’s on your screen and help you take action."],
];

/** All questions start closed; opening one closes the others. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Reveal as="section" className="faq" id="faq" aria-labelledby="faqTitle">
      <h2 id="faqTitle">Frequently<br />asked questions</h2>
      <p className="sub">A few things you might be wondering.</p>
      <div className="qas">
        {FAQS.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div className={isOpen ? "qa open" : "qa"} key={q}>
              <button id={`qb${i}`} aria-expanded={isOpen} aria-controls={`qa${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                {q}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="ans" id={`qa${i}`} role="region" aria-labelledby={`qb${i}`}>
                <div><p>{a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
