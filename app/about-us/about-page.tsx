import Image from "next/image";
import Link from "next/link";
import TeamCollage from "./team-collage";
import ClientReviews from "./client-reviews";
import ClientBrands from "./client-brands";
import CultureJourney from "./culture-journey";
import Industries from "./industries";

export default function AboutPage() {
  return (
    <div className="about-site">
      <main>
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <p className="about-eyebrow"><span /> About Drivio</p>
            <h1 id="about-title">Bringing the art of clarity back to B2B.</h1>
            <p>Remember the last B2B website that made you think, “Finally, someone gets it”? The value was obvious, the message was clear, and you knew what to do next.</p>
            <p className="about-hero-emphasis">We’re here to fix that.</p>
            <div className="about-hero-actions">
              <Link href="/contact-us">Book a strategy call <span aria-hidden="true">↗</span></Link>
              <a href="#about-story">Why we do this <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <TeamCollage />
        </section>

        <Industries />

        <CultureJourney />

        <ClientBrands />
        <ClientReviews />

        <section className="about-cta" aria-labelledby="about-cta-title">
          <div className="about-cta-grid">
            <div className="about-cta-decoration about-cta-rocket" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 26 9 20C17 9 25 5 34 5c0 9-4 17-15 25l-4-4Zm7-13 7 7M12 16l-7 2 6 6m13 4-2 7-6-6M11 29l-4 4m3-7-4 1m8 5-1 4" /></svg>
            </div>
            <div className="about-cta-copy">
              <span className="about-cta-corners" aria-hidden="true" />
              <h2 id="about-cta-title">Ready to transform<br />your B2B brand?</h2>
              <p>100+ B2B brands have worked with us to build websites that make their product unforgettable. You next?</p>
            </div>
            <div className="about-cta-decoration about-cta-trophy" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 7h20v11a10 10 0 0 1-20 0V7Zm0 4H5v5a7 7 0 0 0 7 7m18-12h5v5a7 7 0 0 1-7 7M20 28v6m-7 0h14" /></svg>
            </div>
            <div className="about-cta-decoration about-cta-smile" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="20" cy="20" r="15" /><path d="M12 23c4 7 12 7 16 0" /><circle cx="15" cy="16" r="1" /><circle cx="25" cy="16" r="1" /></svg>
            </div>
            <div className="about-cta-portraits">
              <Image src="/assets/about/cta-ayush.webp" alt="Ayush Barnwal" width={100} height={100} />
              <Image src="/assets/about/harsh.png" alt="Harsh Barnwal" width={100} height={100} />
            </div>
            <Link className="about-cta-button" href="/contact-us">Book a Strategy Call <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h15m-7-7 7 7-7 7" /></svg></Link>
            <span className="about-cta-duration">30 min</span>
            <p className="about-cta-note">It only takes 45 seconds to schedule your free consultation</p>
          </div>
        </section>
      </main>
    </div>
  );
}
