"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import industries from "./industry-assets.json";
import { principles } from "./philosophy-data";
import "./industries.css";

export default function Industries() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const cards = root.current?.querySelectorAll(".about-industry");
    if (!cards) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .2 });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-industries" id="about-story" ref={root} aria-labelledby="about-industries-title">
      <div className="about-industries-inner">
        <h2 id="about-industries-title">Our <span>business philosophy.</span></h2>
        <p className="about-industries-intro">Big ideas. Clear intentions. A shared belief that better websites start with better thinking.</p>
        <div className="about-industries-grid">
          {principles.map((principle, index) => (
            <article className="about-industry" key={principle.key}>
              <div className="about-industry-art" aria-hidden="true">
                {industries[[0, 1, 3, 4][index]].images.map((image, layer) => (
                  <div className={`about-industry-layer ${layer === 0 ? "is-base" : "is-detail"}`} key={image.src} style={{ left: `${image.left}%`, top: `${image.top}%`, width: `${image.width}%`, height: `${image.height}%`, animationDelay: `${layer * 130}ms` }}>
                    <Image src={image.src} alt="" fill sizes="(max-width: 600px) 90vw, 45vw" />
                  </div>
                ))}
                {index === 1 && <svg className="about-industry-chart" viewBox="0 0 294 243" fill="none"><path pathLength="1" d="M0 242C10 244 31 225 31 188C31 140 68 120 86 159C108 206 145 184 145 118C145 57 194 59 200 97C210 159 261 152 257 72C254 15 281 1 293 0" stroke="#abe5b1" strokeWidth="1.5" /><g fill="#abe5b1"><circle cx="31" cy="189" r="4" /><circle cx="141" cy="146" r="4" /><circle cx="171" cy="70" r="4" /><circle cx="267" cy="19" r="4" /></g></svg>}
                <div className="about-industry-art-fade" />
              </div>
              <div className="about-industry-description">
                <div className="about-industry-label"><span>{principle.label}</span><span>0{index + 1}</span></div>
                <h3>{principle.title}</h3><p>{principle.text}</p>
                <p className="about-industry-note">{principle.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
