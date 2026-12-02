"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import "./client-reviews.css";

import { reviews as existingReviews } from "../content/client-reviews";
import reference from "../work/reference-content.json";

const reviews = [
  ...existingReviews.map((review) => ({ ...review, image: `/assets/about/reviews/review-${review.asset}.webp`, logo: `/assets/about/reviews/review-${review.asset + 1}.svg`, portrait: `/assets/about/reviews/review-${review.asset + 2}.webp` })),
  { company: reference.reviews[0].name, result: "", metric: reference.reviews[0].description, quote: reference.reviews[0].quote.replace(/^"|"$/g, ""), name: reference.reviews[0].author, role: reference.reviews[0].role, image: reference.reviews[0].image, logo: reference.reviews[0].logo, portrait: reference.reviews[0].portrait },
];

export default function ClientReviews() {
  const [position, setPosition] = useState(1);
  const [moving, setMoving] = useState(false);
  const [animate, setAnimate] = useState(true);
  const viewport = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; dx: number; width: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || focused || dragging || moving) return;
    const timer = window.setInterval(() => {
      const element = viewport.current;
      if (!element || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      setAnimate(true);
      setMoving(true);
      setPosition((current) => current + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [hovered, focused, dragging, moving]);
  const [dragOffset, setDragOffset] = useState(0);
  const wheel = useRef({ delta: 0, time: 0, lockedUntil: 0 });
  const active = (position - 1 + reviews.length) % reviews.length;
  const slides = [reviews[reviews.length - 1], ...reviews, ...reviews.slice(0, 3)];
  const move = (next: number) => {
    if (moving || gesture.current) return;
    setAnimate(true);
    setMoving(true);
    setPosition(next);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (moving || !event.isPrimary || event.button !== 0) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, width: event.currentTarget.clientWidth };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
      gesture.current = null;
      setDragging(false);
      setDragOffset(0);
      return;
    }
    start.dx = Math.max(-start.width, Math.min(start.width, dx));
    setDragOffset(start.dx);
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    setDragging(false);
    setDragOffset(0);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (!cancelled && Math.abs(start.dx) > Math.max(40, start.width * .12)) move(position + (start.dx < 0 ? 1 : -1));
  };

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
      if (!horizontal || event.ctrlKey) return;
      event.preventDefault();
      const now = performance.now();
      if (moving || gesture.current || now < wheel.current.lockedUntil) return;
      if (now - wheel.current.time > 180) wheel.current.delta = 0;
      wheel.current.time = now;
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientWidth : 1;
      wheel.current.delta += (event.deltaX || event.deltaY) * units;
      if (Math.abs(wheel.current.delta) < 45) return;
      const direction = wheel.current.delta > 0 ? 1 : -1;
      wheel.current.delta = 0;
      wheel.current.lockedUntil = now + 850;
      setAnimate(true);
      setMoving(true);
      setPosition(position + direction);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [moving, position]);

  useEffect(() => {
    if (!moving) return;
    const timer = window.setTimeout(() => {
      if (position === 0 || position === reviews.length + 1) {
        setAnimate(false);
        setPosition(position === 0 ? reviews.length : 1);
      }
      setMoving(false);
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 660);
    return () => clearTimeout(timer);
  }, [moving, position]);

  useEffect(() => {
    if (animate) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setAnimate(true));
    });
    return () => { cancelAnimationFrame(firstFrame); cancelAnimationFrame(secondFrame); };
  }, [animate]);
  return (
    <section className="about-reviews" aria-labelledby="about-reviews-title" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="about-reviews-heading">
        <h2 id="about-reviews-title">Hear from our <span>customers</span></h2>
        <div className="about-reviews-controls">
          <button type="button" aria-label="Previous client review" aria-disabled={moving} onClick={() => move(position - 1)}>←</button>
          <button type="button" aria-label="Next client review" aria-disabled={moving} onClick={() => move(position + 1)}>→</button>
        </div>
      </div>
      <div className="about-reviews-window" ref={viewport} data-dragging={dragging} tabIndex={0} role="group" aria-label="Client reviews. Drag, swipe, or use left and right arrow keys to browse."
        onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(position + (event.key === "ArrowRight" ? 1 : -1)); } }}
        onPointerDown={startDrag} onPointerMove={drag} onPointerUp={(event) => endDrag(event)} onPointerCancel={(event) => endDrag(event, true)} onLostPointerCapture={(event) => endDrag(event, true)} onDragStart={(event) => event.preventDefault()}>
        <div className="about-reviews-track" data-animate={animate} style={{ transform: `translateX(calc(${position} * (-50% - 12px) + ${dragOffset}px))` }}>
          {slides.map((review, index) => (
            <article className="about-review-card" key={`${review.company}-${index}`} data-active={index === position || index === position + 1} aria-hidden={index !== position && index !== position + 1} aria-label={`${(index - 1 + reviews.length) % reviews.length + 1} of ${reviews.length}: ${review.company}`}>
              <div className="about-review-copy">
                <Image className="about-review-logo" src={review.logo} alt={review.company} width={160} height={48} />
                <div className="about-review-result">{review.result && <strong>{review.result}</strong>}<p>{review.metric}</p></div>
                <blockquote>“{review.quote}”</blockquote>
                <div className="about-review-person"><Image src={review.portrait} alt={review.name} width={64} height={64} /><div><strong>{review.name}</strong><p>{review.role}</p></div></div>
              </div>
              <div className="about-review-project"><Image src={review.image} alt={`${review.company} website redesign`} fill sizes="(max-width: 700px) 12vw, 18vw" /></div>
            </article>
          ))}
        </div>
      </div>
      <div className="about-reviews-pagination" aria-label="Choose a client review">
        {reviews.map((review, index) => <button key={review.company} type="button" aria-label={`Show ${review.company} review`} aria-current={active === index ? "true" : undefined} onClick={() => move(index + 1)} />)}
      </div>
      <p className="about-reviews-status" aria-live="polite" aria-atomic="true">Showing {reviews[active].company} and {reviews[(active + 1) % reviews.length].company} reviews</p>
    </section>
  );
}
