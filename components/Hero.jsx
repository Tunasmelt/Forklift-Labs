"use client";

import ForkliftScene from "./ForkliftScene";

const capabilities = [
  "Product engineering",
  "Applied AI & agents",
  "Retrieval systems",
  "Backend architecture",
  "Interface design",
  "Automation",
];

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-main">
        <div className="hero-copy">
          <h1>
            Let me do the
            <br />
            <em>heavy lifting.</em>
          </h1>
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
