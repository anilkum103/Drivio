"use client";

import Image from "next/image";
import { useState } from "react";
import "./client-marquee.css";

const brands = [
  { name: "Razorpay", asset: 1 },
  { name: "Storylane", asset: 2 },
  { name: "Factors.ai", asset: 3 },
  { name: "ClearlyRated", asset: 4 },
  { name: "Zamp", asset: 5 },
  { name: "Roommaster", asset: 6 },
  { name: "Z47", asset: 7 },
  { name: "Amazon", asset: 0 },
];

export default function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="home-client-strip" aria-label="Trusted client brands" data-paused={paused}>
      <p className="home-client-trust">Trusted by 100+ B2B brands across<br />North America, Europe &amp; India</p>
      <div className="home-client-window">
        <div className="home-client-track">
          {[0, 1].map((copy) => (
            <ul className="home-client-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {brands.map((brand) => <li key={brand.name}><Image src={`/assets/home-reference/g_marquee_section-${brand.asset}.svg`} alt={copy === 0 ? brand.name : ""} width={180} height={48} loading="eager" /></li>)}
            </ul>
          ))}
        </div>
      </div>
      <button className="home-client-pause" type="button" aria-label={paused ? "Resume client logos" : "Pause client logos"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>
    </section>
  );
}

