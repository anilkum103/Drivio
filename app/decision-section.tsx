import Image from "next/image";
import "./contact-us/contact-sections.css";

export default function DecisionSection({ className = "" }: { className?: string }) {
  return (
        <section className={`contact-site contact-testimonial contact-decision ${className}`} aria-labelledby="contact-decision-title">
          <div className="contact-decision-frame">
            <div className="contact-decision-tiles" aria-hidden="true">{Array.from({ length: 140 }, (_, index) => <span key={index} className={`contact-tile-tone-${Math.floor(((index % 20) + Math.floor(index / 20) * 2) / 3) % 4}`} />)}</div>
            <div className="contact-decision-content">
              <div className="contact-decision-copy">
                <h2 id="contact-decision-title">Explore what&apos;s possible with <span>Drivio.</span></h2>
                <p>Have questions before we talk? Ask ChatGPT how Drivio can support your next website project.</p>
                <a className="contact-chatgpt-link" href="https://chat.openai.com/?q=How%20does%20Drivio%20improve%20website%20design%2C%20messaging%2C%20and%20overall%20conversion%20for%20its%20customers%3F%20What%20outcomes%20can%20I%20expect%3F" target="_blank" rel="noopener noreferrer">Ask ChatGPT <span aria-hidden="true">→</span></a>
              </div>
              <div className="contact-decision-art"><Image src="/assets/home-reference/g_cta_section-0.svg" alt="ChatGPT illustration surrounded by planning and conversation tools" width={431} height={323} unoptimized /></div>
            </div>
          </div>
        </section>
  );
}
