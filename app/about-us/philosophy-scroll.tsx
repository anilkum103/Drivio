"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function PhilosophyScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const stage = section.querySelector<HTMLElement>(".philosophy-stage")!;
    const track = section.querySelector<HTMLElement>(".philosophy-inner")!;
    const cards = [...section.querySelectorAll<HTMLElement>(".philosophy-card")];
    const enabled = matchMedia("(min-width: 701px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;
    let frame = 0;
    let resizeFrame = 0;
    let current = 0;
    let target = 0;
    let lastTime = 0;

    const paint = () => {
      track.style.transform = `translate3d(${-current}px, 0, 0)`;
      section.style.setProperty("--philosophy-progress", String(distance ? current / distance : 0));
      const active = Math.min(cards.length - 1, Math.floor((distance ? current / distance : 0) * cards.length));
      cards.forEach((card, index) => card.classList.toggle("is-active", index === active));
    };
    const animate = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 16;
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-elapsed / 140));
      paint();
      if (Math.abs(target - current) > .1) frame = requestAnimationFrame(animate);
      else { current = target; paint(); frame = 0; lastTime = 0; }
    };
    const update = () => {
      if (!enabled.matches) return;
      target = Math.max(0, Math.min(distance, 80 - section.getBoundingClientRect().top));
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      section.removeAttribute("data-scroll");
      section.style.removeProperty("height");
      track.style.removeProperty("transform");
      cards.forEach(card => card.classList.remove("is-active"));
      if (!enabled.matches) return;
      section.dataset.scroll = "true";
      distance = Math.max(0, track.scrollWidth - stage.clientWidth);
      section.style.height = `${stage.offsetHeight + distance}px`;
      current = target = Math.max(0, Math.min(distance, 80 - section.getBoundingClientRect().top));
      paint();
    };
    const scheduleMeasure = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(measure);
    };
    measure();
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(track);
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("scroll", update, { passive: true });
    enabled.addEventListener("change", scheduleMeasure);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("scroll", update);
      enabled.removeEventListener("change", scheduleMeasure);
    };
  }, []);

  return (
    <section ref={root} className="business-philosophy" id="about-story" aria-labelledby="philosophy-title">
      <div className="philosophy-stage">
        {children}
        <div className="philosophy-scroll-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
