import Reveal from "./Reveal";

// Placeholder quote copied from the design mockup. Replace it with real,
// approved user quotes before launch.
const QUOTES = [
  {
    text: "Lucie is built on cloud infrastructure certified and independently assessed against leading security and privacy standards.",
    name: "Mimi Dean",
    role: "Account manager, London",
  },
];

const initials = (name: string) => name.split(" ").map((p) => p[0]).join("").slice(0, 2);

export default function Voices() {
  return (
    <Reveal as="section" className="voices" aria-labelledby="voicesTitle">
      <h2 id="voicesTitle">From our users.</h2>
      {QUOTES.map((q) => (
        <figure className="quote" key={q.name}>
          <blockquote>{q.text}</blockquote>
          <figcaption>
            <span className="av" aria-hidden>{initials(q.name)}</span>
            <span><b>{q.name}</b><small>{q.role}</small></span>
          </figcaption>
        </figure>
      ))}
    </Reveal>
  );
}
