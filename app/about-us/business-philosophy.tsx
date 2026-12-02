import "./business-philosophy.css";
import PhilosophyScroll from "./philosophy-scroll";

import { principles } from "./philosophy-data";

function Illustration({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 300 240" fill="none" aria-hidden="true" className="philosophy-illustration">
      <ellipse cx="150" cy="220" rx="105" ry="9" fill="currentColor" opacity=".07" />
      {kind === "mission" && <>
        <circle cx="154" cy="121" r="91" fill="currentColor" opacity=".12" />
        <g transform="rotate(-15 154 121)"><circle cx="154" cy="121" r="73" fill="#fffdf6" stroke="currentColor" strokeWidth="2" /><circle cx="154" cy="121" r="51" stroke="currentColor" strokeWidth="17" /><circle cx="154" cy="121" r="21" fill="currentColor" /><path d="M154 121 243 40" stroke="#25392f" strokeWidth="7" strokeLinecap="round" /><path d="m222 59 1-27 24-15-4 27 28-1-17 23-27-2" fill="#d9ed8b" stroke="#25392f" strokeWidth="2" /></g>
        <path d="M43 55v20m-10-10h20M245 167v16m-8-8h16" stroke="currentColor" strokeWidth="2" />
      </>}
      {kind === "vision" && <>
        <circle cx="159" cy="102" r="80" fill="currentColor" opacity=".1" />
        <path d="M48 210h63v-54H48z" fill="currentColor" opacity=".25" /><path d="M111 210h63V116h-63z" fill="currentColor" opacity=".5" /><path d="M174 210h63V73h-63z" fill="currentColor" opacity=".85" />
        <path d="m58 131 67-48 35 13 67-62m-38 0h38v38" stroke="#283443" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m91 28 5 13 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fffdf6" />
      </>}
      {kind === "values" && <>
        <circle cx="150" cy="120" r="91" fill="currentColor" opacity=".1" />
        <g transform="rotate(-24 150 120)"><rect x="54" y="64" width="122" height="101" rx="48" stroke="currentColor" strokeWidth="25" /><rect x="127" y="79" width="122" height="101" rx="48" stroke="#fffaf3" strokeWidth="25" /><path d="M125 79c23 0 39 15 39 37" stroke="currentColor" strokeWidth="25" /></g>
        <path d="m231 33 5 14 15 5-15 5-5 14-5-14-14-5 14-5zM59 175l4 10 11 4-11 4-4 11-4-11-10-4 10-4z" fill="currentColor" />
      </>}
      {kind === "goals" && <>
        <circle cx="150" cy="120" r="91" fill="currentColor" opacity=".1" />
        <g transform="rotate(-7 150 120)"><rect x="51" y="54" width="199" height="141" rx="15" fill="#fffdf6" stroke="currentColor" strokeWidth="2" /><path d="M52 84h197" stroke="currentColor" strokeWidth="2" /><circle cx="68" cy="69" r="3" fill="currentColor" /><circle cx="80" cy="69" r="3" fill="currentColor" /><circle cx="92" cy="69" r="3" fill="currentColor" /><path d="M77 166h24v-32H77zm42 0h24v-51h-24zm42 0h24v-72h-24z" fill="currentColor" opacity=".65" /><circle cx="226" cy="167" r="31" fill="#263d36" /><path d="m212 167 10 10 18-22" stroke="#ddf4a0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      </>}
    </svg>
  );
}

export default function BusinessPhilosophy() {
  return (
    <PhilosophyScroll>
      <div className="philosophy-inner">
        <header className="philosophy-heading">
          <div><p className="about-eyebrow"><span /> What drives us</p><h2 id="philosophy-title">Our business philosophy<span>.</span></h2></div>
          <p>Big ideas. Clear intentions. A shared belief that better websites start with better thinking.</p>
        </header>
        <div className="philosophy-grid" tabIndex={0} role="region" aria-label="Our mission, vision, values, and goals">
          {principles.map((principle, index) => (
            <article className={`philosophy-card philosophy-${principle.key}`} key={principle.key}>
              <div className="philosophy-card-top"><span className="philosophy-label">{principle.label}</span><span className="philosophy-number">0{index + 1}</span></div>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
              <div className="philosophy-art"><Illustration kind={principle.key} /></div>
              <div className="philosophy-note"><span>{principle.note}</span><span aria-hidden="true">↗</span></div>
            </article>
          ))}
        </div>
      </div>
    </PhilosophyScroll>
  );
}
