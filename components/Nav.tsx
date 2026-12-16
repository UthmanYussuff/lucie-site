"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${solid ? " solid" : ""}`}>
      <a className="brand" href="#top">
        <Image src="/icon.png" alt="" width={24} height={24} priority />
        Lucie
      </a>
      <a className="try" href="#get">
        Try Lucie
      </a>
    </header>
  );
}
