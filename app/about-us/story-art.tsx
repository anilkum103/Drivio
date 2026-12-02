"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function StoryArt({ name }: { name: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let progress = 0;
    let target = 0;
    let previousTime = 0;

    const paint = () => {
      // Move upward and turn clockwise as the image travels through the viewport.
      const eased = 1 - Math.pow(1 - progress, 3);
      element.style.setProperty("--story-turn", `${eased * 24 - 8}deg`);
      element.style.setProperty("--story-rise", `${48 - eased * 72}px`);
    };

    const animate = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16;
      previousTime = time;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 220));
      paint();
      if (Math.abs(target - progress) > 0.0001) {
        frame = requestAnimationFrame(animate);
      } else {
        progress = target;
        paint();
        frame = 0;
        previousTime = 0;
      }
    };

    const update = () => {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        element.style.removeProperty("--story-turn");
        element.style.removeProperty("--story-rise");
        return;
      }
      // Measure the stationary wrapper so the transform cannot affect progress.
      const bounds = element.getBoundingClientRect();
      target = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
      if (!frame) frame = requestAnimationFrame(animate);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="about-story-art" ref={container} aria-hidden="true">
      <Image src={`/assets/about/story-${name}.webp`} alt="" fill sizes="(max-width: 700px) 85vw, 36vw" />
    </div>
  );
}
