"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const photos = [5, 3, 1, 2, 4, 6];
// Follow the outer edge, then weave through the middle of the collage.
const positions = [1, 2, 4, 6, 5, 3];

export default function TeamCollage() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (container.current) observer.observe(container.current);
    const timer = window.setInterval(() => {
      if (!paused && visible && !document.hidden && !motion.matches) {
        setStep((value) => (value + 1) % photos.length);
      }
    }, 4500);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [paused]);

  return (
    <div className="about-photo-banner" ref={container}>
      <div className="about-hero-collage" aria-label="The Drivio team at work">
        {photos.map((photo, index) => {
          const position = positions[(positions.indexOf(index + 1) + step) % photos.length];
          return (
            <div className={`about-collage-image about-collage-image-${position}`} key={photo}>
              <Image src={`/assets/about/team-shot-${photo}.webp`} alt="Drivio teammates together on a team outing" fill priority={index < 2} sizes="(max-width: 760px) 50vw, 25vw" />
            </div>
          );
        })}
      </div>
      <button className="about-collage-pause" type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label={paused ? "Resume photo animation" : "Pause photo animation"}>
        {paused ? "Resume motion" : "Pause motion"}
      </button>
    </div>
  );
}
