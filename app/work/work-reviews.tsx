"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import reference from "./reference-content.json";
import "./work-reviews.css";

export default function WorkReviews() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || focused) return;
    const timer = window.setInterval(() => {
      const element = track.current;
      if (!element || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      const first = element.children[0] as HTMLElement;
      const second = element.children[1] as HTMLElement;
      const step = second.offsetLeft - first.offsetLeft;
      const end = element.scrollWidth - element.clientWidth;
      const next = element.scrollLeft >= end - 2 ? 0 : Math.min(end, (Math.round(element.scrollLeft / step) + 1) * step);
      element.scrollTo({ left: next, behavior: "smooth" });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [hovered, focused]);
  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const card = element.children[index] as HTMLElement;
    element.scrollTo({ left: card.offsetLeft - (element.children[0] as HTMLElement).offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <section className="work-reviews" aria-labelledby="work-reviews-title" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="work-reviews-inner">
        <div className="work-reviews-heading">
        <h2 id="work-reviews-title"><span>Loved by</span> Global B2B Brands</h2>
        <div className="work-reviews-controls">
          <button type="button" aria-label="Previous reviews" onClick={() => goTo(active - 1)} disabled={active === 0}>&larr;</button>
          <button type="button" aria-label="Next reviews" onClick={() => goTo(Math.min(reference.reviews.length - 1, active + 1))} disabled={atEnd}>&rarr;</button>
        </div>
        </div>
        <div className="work-reviews-track" ref={track} tabIndex={0} aria-label="Customer reviews. Use arrow keys or swipe to browse."
          onScroll={() => {
            const element = track.current;
            if (!element) return;
            const first = element.children[0] as HTMLElement;
            const second = element.children[1] as HTMLElement;
            setAtEnd(element.scrollLeft + element.clientWidth >= element.scrollWidth - 2);
            setActive(Math.round(element.scrollLeft / (second.offsetLeft - first.offsetLeft)));
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              goTo(Math.max(0, Math.min(reference.reviews.length - 1, active + (event.key === "ArrowRight" ? 1 : -1))));
            }
          }}>
          {reference.reviews.map((review, index) => (
            <article className="work-review-card" key={review.name} data-active={active === index}>
              <div className="work-review-top"><Image src="/assets/work-reference/quote.svg" alt="" width={34} height={32} /><span className="work-review-stars" aria-label="5 out of 5 stars">{"\u2605".repeat(5)}</span></div>
              <blockquote>{review.quote}</blockquote>
              <div className="work-review-footer">
                <div className="work-review-person"><Image src={review.portrait} alt="" width={52} height={52} /><div><strong>{review.author}</strong><p>{review.role}</p></div></div>
                <Image className="work-review-logo" src={review.logo} alt={review.name} width={130} height={36} />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
