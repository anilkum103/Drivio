"use client";

import Image from "next/image";
import WorkReviews from "./work-reviews";
import DecisionSection from "../decision-section";
import { useEffect, useState } from "react";
import reference from "./reference-content.json";
import "./work-reference.css";

type ProjectCategory = "E-commerce" | "FinTech" | "Food & Agriculture" | "Corporate" | "Industrial" | "Other";
type Project = {
  name: string;
  description: string;
  category: ProjectCategory;
  image: string | null;
  url: string;
};

const projects: Project[] = [
  {
    "name": "GGFT",
    "description": "Food and beverage supply for hospitality businesses across the UAE",
    "category": "Food & Agriculture",
    "image": "ggft.jpg",
    "url": "https://ggft.ae/"
  },
  {
    "name": "Flexi P2P",
    "description": "Peer-to-peer lending and invoice financing for growing businesses",
    "category": "FinTech",
    "image": "flexip2p.jpg",
    "url": "https://flexip2p.com/"
  },
  {
    "name": "H Bar C",
    "description": "Heritage Western clothing for men and women",
    "category": "E-commerce",
    "image": "hbarc.jpg",
    "url": "https://www.hbarc.com/"
  },
  {
    "name": "UnderGents",
    "description": "Comfort-focused men's underwear and loungewear",
    "category": "E-commerce",
    "image": "undergents.jpg",
    "url": "https://www.undergents.com/"
  },
  {
    "name": "ROOD",
    "description": "Expressive bodywear and activewear inspired by dance",
    "category": "E-commerce",
    "image": "roodwear.jpg",
    "url": "https://www.roodwear.com/"
  },
  {
    "name": "Daniella Shevel",
    "description": "Designer footwear combining sculptural style and everyday comfort",
    "category": "E-commerce",
    "image": "daniella.jpg",
    "url": "https://www.daniellashevel.com/"
  },
  {
    "name": "Olam Place",
    "description": "Explore the Olam Place website",
    "category": "Other",
    "image": null,
    "url": "https://olamplace.com/"
  },
  {
    "name": "IUM Advisory",
    "description": "Strategic advisory, public policy, and technology services",
    "category": "Corporate",
    "image": "ium-advisory.jpg",
    "url": "https://www.iumadvisory.com/"
  },
  {
    "name": "Musubi Farms",
    "description": "Ugandan Hass avocados and avocado oil for global markets",
    "category": "Food & Agriculture",
    "image": "musubi-farms.jpg",
    "url": "https://musubifarms.com/"
  },
  {
    "name": "Texol Energies",
    "description": "Fuel, lubricants, and retail service stations in Uganda",
    "category": "Industrial",
    "image": "texol-energies.jpg",
    "url": "https://www.texolenergies.com/"
  },
  {
    "name": "Frontier",
    "description": "Western and Victorian-inspired clothing by Lawrence Scott",
    "category": "E-commerce",
    "image": "frontier.jpg",
    "url": "https://www.frontierls.com/"
  },
  {
    "name": "Ascend Steels",
    "description": "Scaffolding, formwork, and industrial access solutions",
    "category": "Industrial",
    "image": "ascend-steels.jpg",
    "url": "https://ascendsteels.com/"
  }
];

const featuredProjects = reference.reviews;

export default function WorkPage() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFeaturedIndex((index) => (index + 1) % featuredProjects.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [featuredIndex]);

  const featured = featuredProjects[featuredIndex];


  return (
    <div className="work-site">
      <main id="geist-skip-nav">
        <div className="work-reference-top">
        <section className="work-hero" aria-labelledby="work-title">
          <div className="work-hero-main">
            <div className="work-trust-row">
              <div className="work-team" aria-label="The Drivio team">{reference.hero.slice(0, 4).map((src, i) => <Image key={src} src={src} alt={["Ayush", "Harsh", "Disha", "Richa"][i]} width={60} height={60} />)}</div>
              <div className="work-clutch"><Image src={reference.hero[4]} alt="Clutch" width={80} height={28} /><span>4.9</span><Image src={reference.hero[5]} alt="Five stars" width={100} height={20} /></div>
            </div>
            <h1 id="work-title">From Websites to<br /><span>Wow-sites</span></h1>
          </div>
          <div className="work-hero-side">
            <div className="work-partners"><span><Image src={reference.hero[6]} alt="" width={28} height={28} />Webflow Premium Partner</span><i /><span><Image src={reference.hero[7]} alt="" width={24} height={28} />Figma Partner</span></div>
            <p>Explore how Drivio turns B2B brands into unforgettable, conversion-ready digital experiences.</p>
            <a className="work-strategy-button" href="/contact-us">Book a Strategy Call</a>
          </div>
        </section>
        <section className="work-featured" aria-label="Featured projects">
          <div className="work-featured-tabs" role="tablist" aria-label="Featured projects">
            {featuredProjects.map((project, index) => (
              <button key={project.name} type="button" role="tab" id={`featured-tab-${index}`} aria-controls="featured-panel" tabIndex={featuredIndex === index ? 0 : -1} aria-selected={featuredIndex === index}
                onClick={() => setFeaturedIndex(index)}
                onKeyDown={(event) => {
                  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                  event.preventDefault();
                  const next = event.key === "Home" ? 0 : event.key === "End" ? featuredProjects.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + featuredProjects.length) % featuredProjects.length;
                  setFeaturedIndex(next);
                  document.getElementById(`featured-tab-${next}`)?.focus();
                }}>
                <Image src={project.logo} alt={project.name} width={170} height={40} />
              </button>
            ))}
          </div>
          <div id="featured-panel" className="work-featured-panel" role="tabpanel" aria-labelledby={`featured-tab-${featuredIndex}`} tabIndex={0}>
            <div className="work-featured-copy">
              <div className="work-featured-intro">
                <h2>{featured.name}</h2>
                <p className="work-project-description">{featured.description}</p>
              </div>
              <figure className="work-client-review">
                <Image className="work-review-mark" src="/assets/work-reference/quote.svg" alt="" width={34} height={32} />
                <blockquote>{featured.quote}</blockquote>
                <figcaption>
                  <Image src={featured.portrait} alt={featured.author} width={64} height={64} />
                  <div><strong>{featured.author}</strong><span>{featured.role}</span></div>
                </figcaption>
              </figure>
            </div>
            <div className="work-featured-image"><Image key={featured.image} src={featured.image} alt={`${featured.name} website design`} fill preload={featuredIndex === 0} sizes="(max-width: 900px) 100vw, 50vw" /></div>
          </div>
        </section>
        </div>

        <section className="work-results-transition" aria-label="Our results">
          <div className="work-results-strip">
            <div className="work-result"><strong>129+</strong><p>Websites<br />Launched</p></div>
            <div className="work-result"><span className="work-result-average">Avg</span><strong>50%</strong><p>Increase in<br />demo requests</p></div>
            <div className="work-result"><strong>10+</strong><p>Industry<br />Awards</p></div>
          </div>
        </section>

        <section className="work-gallery" id="projects" aria-labelledby="gallery-title">
          <div className="work-gallery-heading">
            <h2 id="gallery-title">Crafting Excellence, <span>Every Time</span></h2>
            <p>A selection of 12 websites spanning consumer brands and business services. Visit a project to explore it in full.</p>
          </div>
          <div className="work-grid" aria-live="polite">
            {projects.map((project, index) => (
              <a className="work-card" href={project.url} key={project.name} target="_blank" rel="noopener noreferrer" style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}>
                <div className="work-card-image"><div className="work-card-preview">
                  {project.image ? <Image src={`/assets/work/${project.image}`} alt={`${project.name} homepage preview`} fill loading="lazy" sizes="(max-width: 700px) 90vw, 45vw" /> : <div className="work-preview-placeholder"><span className="work-preview-monogram" aria-hidden="true">OP</span><strong>{project.name}</strong><span>Website preview unavailable</span></div>}
                  </div>
                </div>
                <div className="work-card-meta"><div><h3>{project.name}</h3><p>{project.description}</p></div><span className="work-category">{project.category}</span></div>
              </a>
            ))}
          </div>
        </section>

        <WorkReviews />
        <DecisionSection className="work-decision" />
      </main>
    </div>
  );
}
