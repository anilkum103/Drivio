"use client";

/* Reference artwork is intentionally served at its original aspect ratio. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import assets from "./assets.json";
import "./web-design.css";

const asset = (section: number, index: number) => assets.sections[section].images[index].src;
const reasons = [
  ["Explaining your software simply", "Making complex features easy to understand at a glance"],
  ["Showing value fast", "Convincing visitors your SaaS is worth it before they click away"],
  ["Standing out from the crowd", "Making your SaaS shine in a sea of similar tools"],
  ["Proving it works", "Showing off results and happy customers to build trust"],
  ["Meeting tough compliance rules", "Handling things like GDPR, CCPA, and industry standards"],
  ["Pushing visitors to convert", 'Creating a smooth journey from “just looking” to “signing up”'],
];
const needs = [
  { title: "New SaaS Websites", description: "Starting from scratch? No problem. We'll build you a site that looks great, works smoothly, and helps you sell more.", image: asset(3, 2) },
  { title: "SaaS Website Revamps", description: "Already have a site but it's not doing the job? We'll freshen it up and make it work harder for your business.", image: asset(3, 3) },
];
const services = [
  { title: "Website Design & Development", description: "We start with smart plans and turn them into websites that wow.", image: asset(6, 5), points: ["Stunning, on-brand designs that make your SaaS stand out", "User-friendly interfaces that showcase your software's value", "Optimized user flows to boost trial sign-ups and conversions", "Fast, efficient code that keeps your site running smoothly"] },
  { title: "Mobile-First Design", description: "Your site will look great on phones, tablets, and computers.", image: asset(6, 10), points: ["Sleek, responsive designs that adapt seamlessly from phones to desktops", "Lightning-fast load times, even on slower mobile connections", "Simplified navigation that puts your key features front and center", "Touch-friendly interfaces for smooth mobile interactions"] },
  { title: "Maintenance & Support", description: "We don't just build and run. We stick around to help.", image: asset(6, 15), points: ["Proactive monitoring to catch and fix issues before they impact your users", "Quick response times for any urgent problems", "Ongoing optimization based on user data and feedback", "Scalable solutions that grow with your SaaS business"] },
  { title: "SEO & Performance Boost", description: "We make sure people can find and use your site easily.", image: asset(6, 20), points: ["SaaS-focused keyword research and optimization", "Technical SEO to improve your site's search engine visibility", "Page speed optimization for better user experience and search rankings", "Regular performance audits and improvements"] },
];
const process = [
  { title: "Understanding Your Goals", text: "We begin by diving deep into your market and objectives, setting the foundation for success.", images: [0, 1] },
  { title: "Strategy and Messaging", text: "We craft a narrative that sets you apart, with focused messaging that speaks directly to your ideal customer.", images: [4, 2, 3] },
  { title: "Branding", text: "Our team creates designs that tell your brand's personality, and leave a lasting impression on your audience.", images: [5, 6, 7] },
  { title: "Conversion Copywriting", text: "We develop irresistible copy that captures attention, sparks desire, and compels action.", images: [9, 8] },
  { title: "SaaS Web Design", text: "We design user-centric experiences with intuitive flows that guide users effortlessly through your website.", images: [12, 13, 10, 11] },
  { title: "Full Stack Webflow Development", text: "We build high-performance websites optimized for scale, accessibility, and search engine visibility.", images: [14] },
  { title: "CRO and Ongoing Support", text: "We uncover hidden conversion opportunities and provide continuous support to keep your site running smoothly.", images: [] },
];
const benefits = [
  ["24/7 Support", "We're here to help you around the clock. If you encounter any issues, our team is ready to help, regardless of the time."],
  ["Updated Stack", "We use current technologies to build your site, ensuring your SaaS website is efficient, secure, and future-ready."],
  ["Reliable Team", "You can depend on us to deliver quality work. We're committed to meeting our deadlines and keeping our promises."],
  ["Dedicated Project Manager", "You'll have a single point of contact managing your project, ensuring smooth communication."],
  ["Senior Designers & Developers", "Our experienced team brings years of expertise to create a high-quality website that showcases your SaaS effectively."],
  ["Support Chat", "We'll establish a direct communication channel for quick updates and feedback."],
];

function CTA() { return <a className="wd-button" href="/contact-us">Book a strategy call <span aria-hidden="true">↗</span></a>; }

function PortraitOrbit() {
  return <div className="wd-orbit" aria-hidden="true"><div className="wd-orbit-ring" /><div className="wd-orbit-ring" /><img className="wd-orbit-center" src={asset(7, 0)} alt="" />{assets.sections[7].images.slice(1, 7).map((image, i) => <div className="wd-orbit-person" key={image.src} style={{ "--angle": `${i * 60}deg` } as CSSProperties}><img src={image.src} alt="" loading="lazy" /></div>)}</div>;
}

function Quote({ variant = "storylane" }: { variant?: "shopline" | "storylane" | "roi" }) {
  const shop = variant === "shopline";
  return <figure className={`wd-quote wd-quote-${variant}`} data-reveal>
    <div className="wd-quote-top"><img src={shop ? asset(1, 0) : asset(4, 8)} alt={shop ? "Shopline" : "Storylane"} loading="lazy" /><span className="wd-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
    <blockquote>{shop ? "“Drivio dove deep into the research for our product, from strategy to design and development, all with a sharp focus on CRO. We couldn't have asked for better partners.”" : variant === "roi" ? "“Drivio is a solid partner for any B2B company looking to scale their brand. Their ability to understand our needs, take feedback constructively, and execute flawlessly made the entire process smooth.”" : "“Drivio played a key role in elevating our brand’s maturity and professionalism with the website revamp. They are a solid partner for any B2B company looking to scale their brand.”"}</blockquote>
    <figcaption><img src={shop ? asset(1, 1) : asset(4, 11)} alt="" loading="lazy" /><div><strong>{shop ? "Ankita Chaturvedi" : "Anand Vatsya"}</strong><span>{shop ? "GTM Lead, Shopline" : "Product Marketing"}</span></div></figcaption>
  </figure>;
}

function Tabs({ kind, motionPaused }: { kind: "needs" | "services"; motionPaused: boolean }) {
  const items = kind === "needs" ? needs : services;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .3 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || motionPaused || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => { if (!document.hidden) setActive(index => (index + 1) % items.length); }, kind === "needs" ? 5000 : 20000);
    return () => window.clearInterval(timer);
  }, [active, paused, motionPaused, inView, items.length, kind]);
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const movement = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0;
    if (!movement && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + movement + items.length) % items.length;
    setActive(next);
    root.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next].focus();
  }
  return <div ref={root} className={`wd-tabs wd-tabs-${kind}`} data-paused={paused || !inView} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div className="wd-tab-list" role="tablist" aria-label={kind === "needs" ? "Website needs" : "Web design services"} aria-orientation={kind === "needs" ? "vertical" : "horizontal"}>
      {items.map((item, index) => <button key={item.title} id={`${kind}-tab-${index}`} role="tab" aria-selected={index === active} aria-controls={`${kind}-panel-${index}`} tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => onKey(event, index)}>
        <span className="wd-tab-title">{item.title}{kind === "needs" && <span aria-hidden="true">{active === index ? "−" : "+"}</span>}</span>
        {kind === "needs" && <span className="wd-tab-description">{item.description}</span>}
        {active === index && <span key={`${kind}-${active}`} className="wd-tab-progress" aria-hidden="true" />}
      </button>)}
    </div>
    {items.map((item, index) => <div className="wd-tab-panel" key={item.title} id={`${kind}-panel-${index}`} role="tabpanel" aria-labelledby={`${kind}-tab-${index}`} hidden={active !== index} tabIndex={0}>
      {kind === "services" && <div><h3>{item.title}</h3><p>{item.description}</p><ul>{services[index].points.map(point => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul></div>}
      <img src={item.image} alt={`${item.title} illustration`} loading="lazy" />
    </div>)}
  </div>;
}

export default function WebDesignPage() {
  const root = useRef<HTMLElement>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  useEffect(() => {
    const main = root.current;
    if (!main) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frames = new Set<number>();
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target as HTMLElement;
      element.classList.add("wd-visible");
      const count = Number(element.dataset.count);
      if (count && !preference.matches) {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1500, 1);
          element.textContent = `${Math.round(count * (1 - Math.pow(1 - progress, 3)))}${element.dataset.suffix || ""}`;
          if (progress < 1) frames.add(requestAnimationFrame(tick));
        };
        frames.add(requestAnimationFrame(tick));
      }
      observer.unobserve(element);
    }), { threshold: .12 });
    main.querySelectorAll<HTMLElement>("[data-reveal], [data-count]").forEach(element => {
      if (!preference.matches && element.getBoundingClientRect().top > window.innerHeight) element.classList.add("wd-awaiting");
      observer.observe(element);
    });
    return () => { observer.disconnect(); frames.forEach(cancelAnimationFrame); };
  }, []);
  useEffect(() => {
    const main = root.current;
    if (!main) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = Array.from(main.querySelectorAll("video"));
    const visible = new Set<HTMLVideoElement>();
    const sync = () => videos.forEach(video => {
      if (visible.has(video) && !motionPaused && !preference.matches && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    });
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { const video = entry.target as HTMLVideoElement; if (entry.isIntersecting) visible.add(video); else visible.delete(video); }); sync(); }, { threshold: .2 });
    videos.forEach(video => observer.observe(video));
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); videos.forEach(video => video.pause()); preference.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [motionPaused]);

  return <main id="geist-skip-nav" className="wd-page" ref={root} data-motion-paused={motionPaused}>
    <section className="wd-hero wd-section">
      <div className="wd-container">
        <div className="wd-hero-copy"><p className="wd-eyebrow">SaaS Website Design Agency</p><h1>We design beautiful websites that help your <span>SaaS stand out</span></h1><p>We craft websites that demand attention and explain your SaaS clearly. The websites we build look good, work well, and help you sell more. It&apos;s that simple.</p><CTA /></div>
        <div className="wd-hero-art" aria-label="Website design previews">
          <div className="wd-hero-preview wd-hero-left"><img src={asset(0, 2)} alt="Storylane website design" /><img className="wd-hero-overlay" src={asset(0, 0)} alt="" /><img className="wd-hero-decor" src={asset(0, 1)} alt="" /></div>
          <div className="wd-hero-preview wd-hero-middle"><img src={asset(0, 3)} alt="Deductive website design" /></div>
          <div className="wd-hero-preview wd-hero-right"><img src={asset(0, 6)} alt="ClearlyRated website design" /><img className="wd-hero-overlay" src={asset(0, 4)} alt="" /><img className="wd-hero-decor" src={asset(0, 5)} alt="" /></div>
        </div>
      </div>
    </section>

    <section className="wd-proof wd-section"><div className="wd-container">
      <div className="wd-proof-grid"><div className="wd-stat" data-reveal><strong data-count="140" data-suffix="+">140+</strong><p>Websites managed</p><img src={asset(1, 2)} alt="" loading="lazy" /></div><div className="wd-stat" data-reveal><strong data-count="50" data-suffix="%">50%</strong><p>Average increase in leads</p><img src={asset(1, 3)} alt="" loading="lazy" /></div><Quote variant="shopline" /></div>
      <div className="wd-trust"><p>100+ teams trust us with<br /><strong>Webflow development</strong></p><div className="wd-marquee"><div className="wd-marquee-track">{[0, 1].map(copy => <div className="wd-logo-group" key={copy} aria-hidden={copy === 1}>{assets.sections[1].images.slice(4, 21).map((logo, i) => <img src={logo.src} alt={copy === 0 ? ["Amazon", "Razorpay", "Storylane", "Factors.ai", "ClearlyRated", "Zamp", "Roommaster", "Z47", "Veefin", "Native", "101GenAI", "Elevation", "FillHQ", "Plivo", "Spotdraft", "WizCommerce", "Dropit"][i] : ""} key={logo.src} loading="lazy" />)}</div>)}</div></div><button className="wd-motion-control" onClick={() => setMotionPaused(value => !value)} aria-label={motionPaused ? "Play animations" : "Pause animations"} aria-pressed={motionPaused}>{motionPaused ? "▶" : "Ⅱ"}</button></div>
    </div></section>

    <section className="wd-section"><div className="wd-container"><h2 className="wd-heading" data-reveal><span>High-Growth B2B SaaS Companies</span> have transformed their websites with Drivio</h2><div className="wd-transformations">{assets.sections[2].videos.map((video, i) => <figure key={video.src} data-reveal><div className="wd-browser"><span aria-hidden="true">● ● ●</span><video muted loop playsInline preload="none" poster={video.poster} aria-label={`${i === 0 ? "Roommaster" : "Factors.ai"} website before and after redesign`}><source src={video.src} type="video/mp4" /></video></div><figcaption><h3>{i === 0 ? "Roommaster" : "Factors.ai"}</h3><span>SaaS</span></figcaption></figure>)}</div></div></section>

    <section className="wd-section"><div className="wd-container"><h2 className="wd-heading" data-reveal>We&apos;ve got all your <span>SaaS website design needs covered</span></h2><Tabs kind="needs" motionPaused={motionPaused} /></div></section>

    <section className="wd-section"><div className="wd-container"><h2 className="wd-heading" data-reveal>What can a <span>SaaS design agency</span> do for your website?</h2><div className="wd-reasons">{reasons.map(([title, text], i) => <article key={title} data-reveal><div className="wd-icon-box"><img src={asset(4, i + 2)} alt="" loading="lazy" /></div><h3>{title}</h3><p>{text}</p></article>)}</div><Quote /></div></section>

    <section className="wd-section"><div className="wd-container wd-focus"><div data-reveal><p className="wd-eyebrow">We Get You – Your Needs, Our Priority!</p><h2>We handle the heavy lifting, so you can <span>focus on scaling your SaaS</span></h2><p>We take care of your design, development, and optimization, crafting powerful, conversion-driven websites that let you concentrate on what you do best – building amazing software.</p></div><div className="wd-focus-art" data-reveal><div className="wd-focus-orbit" /><img src={asset(5, 0)} alt="A helping hand illustration" loading="lazy" />{[1, 3, 4, 5].map((index, i) => <img className={`wd-floating-icon wd-floating-icon-${i}`} key={index} src={asset(5, index)} alt="" loading="lazy" />)}</div></div></section>

    <section className="wd-section"><div className="wd-container"><div className="wd-heading" data-reveal><h2>Our <span>Services</span></h2><p>At the heart of every successful SaaS is a website that looks great and works hard to convert right-fit visitors into customers. That&apos;s where we come in. We&apos;re not just designers – we&apos;re SaaS growth partners.</p></div><Tabs kind="services" motionPaused={motionPaused} /></div></section>

    <section className="wd-section"><div className="wd-container wd-partner" data-reveal><div><h2>Offload your website stress to a trusted Design Partner</h2><CTA /></div><PortraitOrbit /></div></section>

    <section className="wd-section"><div className="wd-container"><h2 className="wd-heading" data-reveal>See Us <span>in Action</span></h2><div className="wd-process">{process.map((step, i) => <article className={`wd-process-card wd-process-${i}`} key={step.title} data-reveal><h3>{step.title}</h3><p>{step.text}</p>{step.images.length ? <div className="wd-process-art">{step.images.map((index, layer) => <img key={index} className={`wd-art-layer wd-art-layer-${layer}`} src={asset(8, index)} alt="" loading="lazy" />)}</div> : <PortraitOrbit />}</article>)}</div></div></section>

    <section className="wd-section"><div className="wd-container"><div className="wd-heading" data-reveal><p className="wd-eyebrow">Get the best ROI</p><h2>Look what we&apos;ve done for <span>Storylane</span></h2></div><div className="wd-comparison"><figure data-reveal><span>Before</span><div><img src={asset(9, 0)} alt="Storylane website before its redesign" loading="lazy" /></div></figure><span className="wd-comparison-arrow" aria-hidden="true">↗</span><figure data-reveal><span>After</span><div><img src={asset(9, 2)} alt="Storylane website after its redesign" loading="lazy" /></div></figure></div><Quote variant="roi" /></div></section>

    <section className="wd-section"><div className="wd-container"><h2 className="wd-heading" data-reveal><span>What You Get</span> by Working With Us</h2><div className="wd-benefits">{benefits.map(([title, text], i) => <article key={title} data-reveal><img src={asset(10, i)} alt="" loading="lazy" /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="wd-section"><div className="wd-container"><div className="wd-heading" data-reveal><p className="wd-eyebrow">Featured Webflow Projects</p><h2>Explore our curated selection of <span>top-performing Webflow websites</span></h2></div><div className="wd-projects">{assets.projects.map(project => <a href={project.href} target={project.href.startsWith("https:") ? "_blank" : undefined} rel={project.href.startsWith("https:") ? "noopener noreferrer" : undefined} key={project.name} data-reveal><div><img src={project.src} alt={`${project.name} website design project`} loading="lazy" /></div><h3>{project.name}<span aria-hidden="true">↗</span></h3></a>)}</div></div></section>

    <section className="wd-section"><div className="wd-container wd-faq"><div data-reveal><p className="wd-eyebrow">A little more clarity</p><h2>Frequently asked <span>questions</span></h2><p>For any further questions,<br /><a href="/contact-us">contact us here ↗</a></p></div><div>{assets.faq.map((faq, i) => <details key={faq.question} name="web-design-faq"><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}{i === 2 && <> <a href="/work">Explore our work ↗</a></>}</p></details>)}</div></div></section>

    <section className="wd-section wd-closing"><div className="wd-container"><div className="wd-closing-grid" data-reveal><img className="wd-closing-icon" src={asset(11, 2)} alt="" loading="lazy" /><div className="wd-closing-copy"><h2>Ready to turn your website into a <span>sales engine?</span></h2></div><div className="wd-closing-row"><div className="wd-closing-people"><img src={asset(11, 6)} alt="" loading="lazy" /><img src={asset(11, 7)} alt="" loading="lazy" /></div><a href="/contact-us">Talk to us <span aria-hidden="true">↗</span></a><span className="wd-duration">30 min</span></div><p>It only takes 45 seconds to schedule your free consultation</p></div></div></section>
  </main>;
}
