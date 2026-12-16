import Image from "next/image";
import Reveal from "./Reveal";

// TODO: point these at the real pages.
const COLUMNS: [string, string[]][] = [
  ["Company", ["About us", "Careers", "Become a partner", "Blog"]],
  ["Integrations", ["Google ecosystem", "Microsoft ecosystem", "Payment processors", "Apple ecosystem", "All integrations"]],
  ["Resources", ["Create your account", "Pricing and plans", "Getting started guide", "What’s new", "Developer tools"]],
  ["Solutions", ["For individual", "For teams", "For large companies"]],
];
const LEGAL = ["Privacy Policy", "Legal", "Status", "Cookie settings"];

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
  </svg>
);

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="fgrid2">
        <Reveal>
          <h2>The only lifestyle AI that you need</h2>
          {/* TODO: this QR points to getlucie.ai; replace with the App Store link. */}
          <div className="qr"><Image src="/qr.png" alt="QR code to download Lucie" width={270} height={270} /></div>
          <p className="scan">Scan to download - setup takes under 60 seconds</p>
          <div className="stars" aria-label="5 out of 5 stars"><Star /><Star /><Star /><Star /><Star /></div>
          <p className="trusted">Trusted by millions</p>
          <a className="wordmark" href="#top"><Image src="/icon.png" alt="" width={80} height={80} />Lucie</a>
        </Reveal>
        <Reveal as="nav" className="flinks" aria-label="Footer">
          {COLUMNS.map(([title, links]) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul>{links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
            </div>
          ))}
        </Reveal>
      </div>
      <div className="legal">{LEGAL.map((l) => <a key={l} href="#top">{l}</a>)}</div>
    </footer>
  );
}
