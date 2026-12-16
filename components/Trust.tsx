import Image from "next/image";
import Reveal from "./Reveal";

// Badge artwork was cut from the design mockup. Swap in the official files
// from each certifier before launch.
const ROW1 = [
  { src: "iso-27001", alt: "ISO 27001 certified", w: 310, h: 313 },
  { src: "iso-27017", alt: "ISO 27017 certified", w: 314, h: 314 },
  { src: "iso-27018", alt: "ISO 27018 certified", w: 314, h: 314 },
  { src: "iso-27701", alt: "ISO 27701", w: 314, h: 310 },
  { src: "aicpa-soc", alt: "AICPA SOC", w: 308, h: 311 },
  { src: "c5", alt: "C5 Cloud Computing Compliance Criteria Catalogue", w: 306, h: 308 },
];
const ROW2 = [
  { src: "tac-esof", alt: "TAC Security ESOF verified and secured", w: 286, h: 314 },
  { src: "google-oauth2", alt: "Google OAuth2", w: 324, h: 60, cls: "wide" },
  { src: "gdpr", alt: "GDPR compliant", w: 324, h: 116, cls: "mid" },
];

export default function Trust() {
  return (
    <Reveal as="section" className="trust" aria-label="Security and privacy standards">
      <p>Lucie is built on cloud infrastructure certified and independently assessed against leading security and privacy standards.</p>
      <div className="badges">
        {ROW1.map((b) => (
          <Image key={b.src} src={`/badges/${b.src}.webp`} alt={b.alt} width={b.w} height={b.h} />
        ))}
        <span className="br" />
        {ROW2.map((b) => (
          <Image key={b.src} className={b.cls} src={`/badges/${b.src}.webp`} alt={b.alt} width={b.w} height={b.h} />
        ))}
      </div>
    </Reveal>
  );
}
