"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import assets from "./content/home-assets.json";
import "./home-process.css";

const media = assets as Record<string, { src: string; alt: string }[]>;
function Picture({ group, index = 0, alt = "", className = "" }: { group: string; index?: number; alt?: string; className?: string }) {
  return <Image loading={group === "home_testimonial_wrap" ? "eager" : "lazy"} className={className} src={media[group][index].src} alt={alt || media[group][index].alt} width={800} height={600} unoptimized />;
}
function Actions() {
  return <div className="tc-actions"><a className="tc-button" href="/contact-us">Plan your project <span aria-hidden="true">↗</span></a><a className="tc-text-link" href="/work">Explore our work <span aria-hidden="true">→</span></a></div>;
}
function Label({ children }: { children: React.ReactNode }) { return <p className="tc-label">{children}</p>; }
const services = [
  ["Positioning", "Make your value clear", "Give your product a story buyers understand, from the first headline to the final conversation."],
  ["Identity", "A brand built for your next chapter", "Create a connected visual language that feels distinctive wherever customers find you."],
  ["Experience", "Give every visit a clear next step", "Bring your product, customer stories, and calls to action together in an intuitive experience."],
  ["Engineering", "Ready for what comes next", "Launch a responsive website with a flexible content system your team can make its own."],
];
const projects = [
  ["Factors", "B2B marketing intelligence", "https://www.factors.ai/"],
  ["Roommaster", "Technology for better hospitality", "https://www.roommaster.com/"],
  ["Amazon", "Tools for digital storefronts", "https://www.amazon.com/"],
  ["Zamp", "Simplifying sales tax", "https://zamp.com/"],
];
const phases = [
  ["Kickoff", "0-2", "Product", "Clarity Audit"],
  ["Strategy", "2-4", "Strategic", "Positioning"],
  ["Design", "3-6", "Premium", "Design"],
  ["Development", "5-8", "Website", "Development"],
  ["Launch", "9-10", "Launch &", "Performance"],
];
const reviews = [
  {
    "company": "ClearlyRated",
    "name": "Stephen",
    "role": "CMO at Clearlyrated",
    "image": 6,
    "text": "A big thank you to the whole team\nThe entire team were a pleasure to work with and understood our vision quickly. It was a super collaborative effort - no egos and everyone was open to feedback.\n\nHappy to recommend the team anytime for B2B Design."
  },
  {
    "company": "Shopline",
    "name": "Marianne Morrison",
    "role": "Senior Marketing Manager AT Shopline",
    "image": 9,
    "text": "The Team played a key role in our UK expansion - helping us bring our vision to life across events, GTM, and marketing. Their team was incredibly responsive, even with last-minute changes, and handled every challenge with ease.\n\nThe quality of work was exceptional, and their ability to execute a complex project seamlessly made all the difference. Looking forward to working together again!"
  },
  {
    "company": "Dropit",
    "name": "Rachel Arscott",
    "role": "Creative Lead, Dropit",
    "image": 12,
    "text": "They got Dropit fast and delivered a clean, modern explainer with an easy, collaborative process."
  },
  {
    "company": "Overpass",
    "name": "Matt Cope",
    "role": "Co-founder, Overpass Studio",
    "image": 15,
    "text": "Reliable, fast execution and great quality. Transparent communication, always on time."
  },
  {
    "company": "Storylane",
    "name": "Anand Vatsya",
    "role": "Product Marketing (Outbound), Storylane",
    "image": 18,
    "text": "They elevated our brand with a smooth revamp; great with feedback, flawless execution, strong dev support."
  }
];
const articles = [
  ["Website strategy", "Planning a website redesign around your business goals", "website-redesign-process"],
  ["Brand strategy", "Using your brand story to help buyers connect", "brand-storytelling-to-close-b2b-deals"],
  ["Brand identity", "Knowing when your SaaS brand is ready for change", "rebranding-agency-can-boost-b2b-pipeline"],
];

export function ConnectedApproach() {
  return <div className="tc-home">
    <section className="tc-solutions tc-section" aria-labelledby="solution-heading"><div className="tc-container">
      <Label>A connected approach</Label><h2 id="solution-heading">Bring your story, brand, and<br /><span>website into the same chapter.</span></h2><p className="tc-intro">One team to connect the strategy with the details that customers see.</p>
      <div className="tc-services">{services.map(([tag, title, description], i) => <article key={tag}><div className="tc-service-art"><Label>{tag}</Label><Picture group="home_solution_section" index={i} /></div><div className="tc-service-copy"><h3>{title}</h3><p>{description}</p></div></article>)}</div><Actions />
    </div></section>
  </div>;
}

export function SelectedProjects() {
  return <div className="tc-home">
    <section className="tc-work tc-section tc-container" id="selected-work" aria-labelledby="work-heading"><Label>Selected projects</Label><h2 id="work-heading">Good ideas.<br /><span>Even better in the real world.</span></h2>
      <div className="tc-projects">{projects.map(([name, description, url], i) => <a key={name} href={url} target="_blank" rel="noopener noreferrer"><div className="tc-project-image"><Picture group="home_work_section" index={i} alt={`${name} website project`} /><span className="tc-project-tag">SaaS</span><span className="tc-project-arrow" aria-hidden="true">↗</span></div><div className="tc-project-caption"><h3>{name}</h3><p>{description}</p></div></a>)}</div>
      <div className="tc-work-bottom"><a className="tc-button" href="/work">All projects <span aria-hidden="true">→</span></a></div>
    </section>
  </div>;
}

export function ResultsSection() {
  return <div className="tc-home">
    <section className="home-results" aria-label="Results">
      <div className="home-results-grid" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <div key={i} className={`home-results-tile${[5, 14, 39, 60, 83, 84, 90, 91, 97].includes(i) ? " is-filled" : ""}`} />)}</div>
      <div className="home-results-panel">
        <div className="home-results-metrics">
          <div className="home-results-metric"><strong>144+</strong><p>B2B websites launched</p></div>
          <div className="home-results-metric"><strong>50%</strong><p>increase in demo requests</p></div>
          <div className="home-results-metric"><strong>60%</strong><p>increase in user engagement</p></div>
        </div>
        <div className="home-results-action">
          <div className="home-results-portraits">{[0, 1, 2, 3].map(index => <Picture key={index} group="home_stats_section" index={index} />)}</div>
          <a className="home-results-link" href="/work">View more<span className="home-results-arrow" aria-hidden="true"><span>&rarr;</span><span>&rarr;</span></span></a>
        </div>
      </div>
    </section>
  </div>;
}

export function TenWeekProgram() {
  const timeline = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = timeline.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const animations = [...element.querySelectorAll(".program-card")].map((card, index) => {
      const animation = card.animate(
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
        { duration: 800, delay: index * 400, easing: "cubic-bezier(.215,.61,.355,1)", fill: "both" },
      );
      animation.pause();
      return animation;
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animations.forEach(animation => animation.play());
      observer.disconnect();
    }, { rootMargin: "0px 0px -25% 0px", threshold: 0 });
    observer.observe(element);
    const stopMotion = () => {
      if (motion.matches) {
        observer.disconnect();
        animations.forEach(animation => animation.cancel());
      }
    };
    motion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      motion.removeEventListener("change", stopMotion);
    };
  }, []);

  return <div className="tc-home">
    <section className="tc-process tc-section tc-container" id="our-process" aria-labelledby="process-heading">
      <Label>Process</Label>
      <div className="tc-heading-row"><h2 id="process-heading">A 10&#8209;week program built to<br /><span>ship (and convert).</span></h2><p>No vague timelines. No endless iterations. Every week ships a clear output, so you go from kickoff to a launched, conversion-ready website in 10 weeks.</p></div>
      <ol ref={timeline} className="program-timeline" aria-label="10-week project timeline">
        {phases.map(([phase, weeks, firstLine, secondLine], i) => <li key={phase} className={`program-phase program-phase-${i}`}>
          <span className="program-label">{phase}</span>
          <div className="program-card">
            <span className="program-week">Week {weeks}</span>
            <h3>{firstLine}<br className="program-title-break" />{` ${secondLine}`}</h3>
            <Picture className="program-icon" group="home_process_section" index={i * 2 + 1} />
          </div>
        </li>)}
      </ol>
      <div className="tc-actions"><a className="tc-button" href="/contact-us">Plan your project <span aria-hidden="true">↗</span></a></div>
    </section>
  </div>;
}

export default function HomeSections() {
  const [review, setReview] = useState(0);
  const reviewLayout = useRef<HTMLDivElement>(null);
  const [reviewVisible, setReviewVisible] = useState(false);
  const [reviewPaused, setReviewPaused] = useState(false);

  useEffect(() => {
    const element = reviewLayout.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setReviewVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const menu = reviewLayout.current?.querySelector(".tc-review-tabs");
    const tab = menu?.children[review] as HTMLElement | undefined;
    if (menu && tab && menu.scrollWidth > menu.clientWidth) {
      menu.scrollTo({ left: tab.offsetLeft - (menu.clientWidth - tab.clientWidth) / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }, [review]);
  return <div className="tc-home">
    <section className="tc-reviews tc-section" aria-labelledby="reviews-heading">
      <div className="tc-container">
        <Label>Client perspectives</Label>
        <h2 id="reviews-heading">The people behind<br /><span>the projects have a say.</span></h2>
        <div ref={reviewLayout} className="tc-review-layout" data-playing={reviewVisible && !reviewPaused}
          onMouseEnter={() => setReviewPaused(true)} onMouseLeave={() => setReviewPaused(false)}
          onFocusCapture={() => setReviewPaused(true)}
          onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setReviewPaused(false); }}>
          <div className="tc-review-tabs" role="tablist" aria-label="Client feedback">
            {reviews.map((r, i) => <button key={r.company} id={`review-tab-${i}`} type="button" role="tab"
              aria-label={r.company} aria-selected={review === i} aria-controls={`review-panel-${i}`}
              tabIndex={review === i ? 0 : -1} onClick={() => setReview(i)}
              onKeyDown={event => {
                if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(event.key)) {
                  event.preventDefault();
                  const next = event.key === "Home" ? 0 : event.key === "End" ? reviews.length - 1 :
                    (i + (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) + reviews.length) % reviews.length;
                  setReview(next);
                  document.getElementById(`review-tab-${next}`)?.focus();
                }
              }}>
              <Picture group="home_testimonial_wrap" index={i} alt={r.company} />
              {review === i && <span key={review} className="tc-review-progress" aria-hidden="true"
                onAnimationEnd={() => setReview(index => (index + 1) % reviews.length)} />}
            </button>)}
          </div>
          <div className="tc-review-panels">
            {reviews.map((r, i) => <div key={r.company} className="tc-review-panel" id={`review-panel-${i}`}
              role="tabpanel" aria-labelledby={`review-tab-${i}`} aria-hidden={review !== i} inert={review !== i}
              data-active={review === i} tabIndex={review === i ? 0 : -1}>
              <div className="tc-review-copy">
                <Picture group="home_testimonial_wrap" index={5} className="tc-review-quote" />
                <blockquote>{r.text}</blockquote>
                <div className="tc-review-author"><Picture group="home_testimonial_wrap" index={r.image} alt="" className="tc-review-mobile-portrait" /><strong>{r.name}</strong><span>{r.role}</span></div>
              </div>
              <Picture group="home_testimonial_wrap" index={r.image} alt={r.name} className="tc-review-portrait" />
            </div>)}
          </div>
        </div>
      </div>
    </section>
    <section className="tc-insights tc-section tc-container" aria-labelledby="insights-heading"><Label>Ideas and perspectives</Label><h2 id="insights-heading">A little inspiration<br /><span>for your next move.</span></h2><div className="tc-article-grid">{articles.map(([tag, title, slug], i) => <a key={slug} href={`https://www.thethunderclap.com/blog/${slug}`} target="_blank" rel="noopener noreferrer"><Picture group="insights" index={i} alt={title} /><Label>{tag}</Label><h3>{title}<span aria-hidden="true">↗</span></h3></a>)}</div></section>
    <section className="tc-callout tc-final" aria-labelledby="final-heading"><div className="tc-final-frame"><div className="tc-final-tiles" aria-hidden="true">{Array.from({ length: 140 }, (_, index) => <span key={index} className={`tc-final-tone-${Math.floor(((index % 20) + Math.floor(index / 20) * 2) / 3) % 4}`} />)}</div><div className="tc-container tc-callout-inner"><div><Label>Your next chapter</Label><h2 id="final-heading">Let’s build a website<br />that works as hard<br /><span>as your business.</span></h2><a className="tc-button tc-button-white" href="/contact-us">Start a conversation <span aria-hidden="true">↗</span></a></div><Picture group="g_cta_section-final" alt="Green three-dimensional blocks" /></div></div></section>
  </div>;
}
