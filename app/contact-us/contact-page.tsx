"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import DecisionSection from "../decision-section";
import "./contact-sections.css";

const expectations = [
  { number: "01", title: "Tell us where you’re headed", description: "Share the challenge, the opportunity, or the idea you’re ready to make real." },
  { number: "02", title: "Meet the people behind the work", description: "We’ll bring the right design and strategy minds into the conversation." },
  { number: "03", title: "Leave with a clear next move", description: "Get thoughtful direction on scope, timing, and what a partnership could look like." },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Project enquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Work email: ${data.get("email")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Project type: ${data.get("projectType") || "Not provided"}`,
      `Investment range: ${data.get("investment") || "Not provided"}`,
      "",
      String(data.get("message") || "No additional details provided."),
    ].join("\n");
    window.location.href = `mailto:hello@drivio.agency?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <div className="contact-site">
      <main id="geist-skip-nav">
        <section className="contact-hero" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="contact-eyebrow"><span /> Your next chapter starts here</p>
            <h1 id="contact-title">Good things happen when the right people <em>talk.</em></h1>
            <p className="contact-lede">Whether you’re building something new or ready for your website to do more, tell us what’s on your mind. We’ll help you find the right next step.</p>
            <div className="contact-proof">
              <div className="contact-proof-lead">
                <span className="contact-avatars" aria-hidden="true"><i>AM</i><i>SK</i><i>JR</i></span>
                <p><strong>Small team. Senior minds.</strong><br />Good people, focused on your goals.</p>
              </div>
              <div className="contact-clutch" aria-label="Clutch rating: 4.9 out of 5 stars">
                <span className="contact-clutch-logo" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M29 11a13 13 0 1 0 0 18" stroke="currentColor" strokeWidth="6" /><circle cx="20" cy="20" r="5" fill="#ef5145" /></svg></span>
                <div className="contact-clutch-details"><div className="contact-clutch-rating"><strong>Clutch</strong><span>4.9 Stars</span></div><span className="contact-stars" aria-hidden="true">★★★★★</span></div>
              </div>
            </div>

            <div className="contact-photo-story">
              <Image src="/assets/home-reference/home_team_section-2.webp" alt="The Drivio team sharing ideas around a table" fill sizes="(max-width: 900px) 100vw, 48vw" priority />
              <div className="contact-photo-caption"><span className="contact-photo-live" /> Real people, ready to listen <span>·</span> Usually reply within one business day</div>
              <span className="contact-photo-index">A GOOD PLACE TO BEGIN&nbsp; / &nbsp;01</span>
            </div>

            <section className="contact-expectations" aria-labelledby="expect-title">
              <div className="contact-section-kicker"><span>01</span><h2 id="expect-title">A first conversation, made useful.</h2></div>
              <ol>{expectations.map((item) => <li key={item.number}><span className="contact-expect-icon">{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="contact-step-arrow" aria-hidden="true">↗</span></li>)}</ol>
            </section>
          </div>

          <aside className="contact-form-panel" id="contact-form">
            <div className="contact-form-heading">
              <p className="contact-eyebrow"><span /> Let’s get to know your project</p>
              <h2>What are you working on?</h2>
              <p>Give us the short version. We’ll take it from there.</p>
            </div>
            {submitted ? (
              <div className="contact-success" role="status">
                <span aria-hidden="true">✓</span><h3>Your note is ready to go.</h3>
                <p>Your email app should open with your project details. Send it when you’re ready and our team will be in touch.</p>
                <button type="button" onClick={() => setSubmitted(false)}>Make an edit</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>Your name*<input name="name" autoComplete="name" placeholder="The name we should use" required /></label>
                <label>Work email*<input type="email" name="email" autoComplete="email" placeholder="you@company.com" required /></label>
                <label>Company or team<input name="company" autoComplete="organization" placeholder="Where you make things happen" /></label>
                <div className="contact-field-row">
                  <label>What do you need?<select name="projectType" defaultValue=""><option value="" disabled>Select a focus</option><option>Website strategy & design</option><option>Website development</option><option>Brand & digital experience</option><option>Ongoing website support</option><option>Something else</option></select></label>
                  <label>Investment range<select name="investment" defaultValue=""><option value="" disabled>Choose a range</option><option>Under $10k</option><option>$10k–$25k</option><option>$25k–$50k</option><option>$50k+</option><option>Still working it out</option></select></label>
                </div>
                <label>What would make this a win?<textarea name="message" placeholder="A little context helps us make the first conversation count." rows={4} /></label>
                <button className="contact-submit" type="submit"><span>Start the conversation</span><span aria-hidden="true">↗</span></button>
                <p className="contact-privacy">No pressure, no pitch deck. Just a thoughtful reply from a real person.</p>
              </form>
            )}
            <div className="contact-direct-line"><span>Prefer a simple note?</span><a href="mailto:hello@drivio.agency">hello@drivio.agency <span aria-hidden="true">↗</span></a></div>
          </aside>
        </section>

        <section className="contact-bottom-note" aria-label="A note from Drivio"><p>Good work begins with a good conversation.</p><span>DRIVIO&nbsp; / &nbsp;INDEPENDENT BY DESIGN</span></section>
        <DecisionSection />
      </main>
    </div>
  );
}
