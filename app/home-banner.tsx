"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import "./home-banner.css";

const mosaic = [
  { image: "01-curvv_inspired_silhouette", column: 5, row: 1 },
  { image: "02-old_trafford", column: 7, row: 1 },
  { image: "03-drums", column: 5, row: 2 },
  { image: "04-vyra_pink_running_shoe", column: 6, row: 2 },
  { image: "05-kyn_energy_drink", column: 7, row: 2 },
  { image: "06-honest_digital_times_square", column: 1, row: 3 },
  { image: "07-complex_stacked_stones", column: 3, row: 3 },
  { image: "08-solaya_coastal_hospitality", column: 4, row: 3 },
  { image: "09-orbita_retail_pop_up", column: 5, row: 3 },
  { image: "10-noiru_chocolate", column: 7, row: 3 },
  { image: "11-nivor_cell_phone", column: 1, row: 4 },
  { image: "12-dynm_denim", column: 2, row: 4 },
  { image: "13-drone_flower", column: 3, row: 4 },
  { image: "14-indigo_textile", column: 1, row: 5 },
  { image: "15-orbita_ugc_unboxing", column: 2, row: 5 },
  { image: "16-morii_skincare_products", column: 3, row: 5 },
  { image: "17-bruva_coffee", column: 4, row: 5 },
];

export default function HomeBanner() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="home-banner" data-paused={paused} aria-labelledby="home-banner-title">
      <div className="home-banner-colors" aria-hidden="true"><span /><span /><span /></div>
      <div className="home-banner-layout">
        <div className="home-banner-content">
        <p className="home-banner-eyebrow">Strategy. Creativity. Measurable impact.</p>
        <h1 id="home-banner-title">Building bold B2B brands with</h1>
        <div className="home-banner-services" aria-label="Brand strategy, web design, and development">
          <div className="home-banner-service-track" aria-hidden="true">
            <span>Brand strategy.</span><span>Web design.</span><span>Development.</span><span>Brand strategy.</span>
          </div>
        </div>
        </div>
        <div className="home-banner-mosaic" aria-hidden="true">
          {mosaic.map((tile, index) => (
            <div className="home-banner-tile" key={tile.image} style={{ "--tile-column": tile.column, "--tile-row": tile.row, "--tile-delay": `${index * 45}ms` } as CSSProperties}>
              <Image src={`/assets/home-banner/${tile.image}_video_preview_3x.webp`} alt="" fill sizes="(max-width: 600px) 33vw, (max-width: 1000px) 20vw, 14vw" loading={index < 5 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>
        <div className="home-banner-details">
        <p className="home-banner-description">We bring your story, design, and technology together to build a brand people remember—and a website that moves your business forward.</p>
        <div className="home-banner-proof">
          <div className="home-banner-portraits" aria-hidden="true">
            <Image src="/assets/about/cta-ayush.webp" alt="" width={48} height={48} />
            <Image src="/assets/about/harsh.png" alt="" width={48} height={48} />
            <Image src="/assets/about/anisha.png" alt="" width={48} height={48} />
            <span>↗</span>
          </div>
          <p>A creative team behind <strong>100+ B2B brands</strong></p>
        </div>
        <Link className="home-banner-cta" href="/contact-us">Let&apos;s build your next chapter <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <button className="home-banner-motion" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume animation" : "Pause animation"}</button>
    </section>
  );
}
