"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import "./culture-journey.css";

const values = [
  { image: "culture.webp", alt: "The Drivio team on a mountain retreat", title: "We're thoughtfully selective", text: "We work with companies we genuinely believe we can transform. When we take on your project, it's because we see the potential for something exceptional." },
  { image: "culture-2.webp", alt: "Drivio teammates enjoying a river outing", title: "We give you the straight story", text: "No corporate-speak, no telling you what we think you want to hear. We'll show you exactly what's working, what isn't, and what it'll take to get there." },
  { image: "culture-3.webp", alt: "A moment together at a Drivio team event", title: "We're committed to excellence", text: "Your website isn't just another project in our pipeline. We're building something that needs to perform at the highest level—because your business depends on it." },
];

export default function CultureJourney() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current!;
    const stage = section.querySelector<HTMLElement>(".culture-journey-stage")!;
    const track = section.querySelector<HTMLElement>(".culture-journey-track")!;
    const panels = [...section.querySelectorAll<HTMLElement>(".culture-journey-panel")];
    const media = matchMedia("(min-width: 801px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;
    let current = 0;
    let target = 0;
    let frame = 0;
    let resizeFrame = 0;
    let lastTime = 0;
    const paint = () => {
      track.style.transform = `translate3d(${-current}px,0,0)`;
      section.style.setProperty("--culture-progress", String(distance ? current / distance : 0));
      const index = Math.min(panels.length - 1, Math.floor((distance ? current / distance : 0) * panels.length));
      panels.forEach((panel, i) => panel.classList.toggle("is-active", i === index));
    };
    const animate = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 16;
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-elapsed / 180));
      paint();
      if (Math.abs(target - current) > .1) frame = requestAnimationFrame(animate);
      else { current = target; paint(); frame = 0; lastTime = 0; }
    };
    const update = () => {
      if (!media.matches) return;
      target = Math.max(0, Math.min(distance, 64 - section.getBoundingClientRect().top));
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      section.removeAttribute("data-pinned");
      section.style.removeProperty("height");
      track.style.removeProperty("transform");
      panels.forEach(panel => panel.classList.remove("is-active"));
      if (!media.matches) return;
      section.dataset.pinned = "true";
      distance = Math.max(0, track.scrollWidth - stage.clientWidth);
      section.style.height = `${stage.offsetHeight + distance}px`;
      current = target = Math.max(0, Math.min(distance, 64 - section.getBoundingClientRect().top));
      paint();
    };
    const resize = () => { cancelAnimationFrame(resizeFrame); resizeFrame = requestAnimationFrame(measure); };
    measure();
    const observer = new ResizeObserver(resize);
    observer.observe(track);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    media.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      media.removeEventListener("change", resize);
    };
  }, []);

  return (
    <section ref={root} className="culture-journey" aria-labelledby="culture-journey-title">
      <div className="culture-journey-stage">
        <div className="culture-journey-track">
          <header className="culture-journey-heading"><h2 id="culture-journey-title">Our <span>culture<br />&amp; values</span></h2><p>As a company, we live by a few principles</p></header>
          {values.map(value => (
            <article className="culture-journey-panel" key={value.title}>
              <div className="culture-journey-photo"><Image src={`/assets/about/${value.image}`} alt={value.alt} fill sizes="(max-width: 800px) 90vw, 34vw" /></div>
              <div className="culture-journey-copy"><h3>{value.title}</h3><p>{value.text}</p><div className="culture-journey-line" aria-hidden="true"><span /></div></div>
            </article>
          ))}
        </div>
        <div className="culture-journey-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
