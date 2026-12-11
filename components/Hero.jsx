"use client";

import ForkliftScene from "./ForkliftScene";
import { useContact } from "./ContactProvider";

const capabilities = [
  "Product engineering",
  "Applied AI & agents",
  "Retrieval systems",
  "Backend architecture",
  "Interface design",
  "Automation",
];

export default function Hero() {
  const openContact = useContact();

  return (
    <section className="hero wrap">
      <div className="hero-top">
        <span className="label" style={{ color: "var(--accent)" }}>Independent engineering practice</span>
        <span className="label" style={{ color: "var(--muted-foreground)" }}>Selected work / 2026</span>
      </div>

      <div className="hero-main">
        <div className="hero-copy">
          <h1>
            Let me do the
            <br />
            <em className="hl-lift">heavy lifting.</em>
          </h1>
          <div className="hero-ctas">
            <button type="button" className="hero-btn" onClick={openContact}>Start a project</button>
            <a className="label rule-link" href="#work">See the work →</a>
          </div>
        </div>
        <ForkliftScene />
      </div>

      <div className="hero-second-row">
        <p>
          Software, systems and applied intelligence — client work and self-initiated
          projects, built end to end to solve real problems and make good software feel
          inevitable.
        </p>
        <ul className="hero-tax" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {capabilities.map((c) => (
            <li key={c} className="label">{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
