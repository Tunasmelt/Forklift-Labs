"use client";

import Reveal from "./Reveal";
import { useContact } from "./ContactProvider";

export default function Contact() {
  const openContact = useContact();

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal>
          <p className="label" style={{ color: "var(--accent)" }}>Have something difficult to build?</p>
          <button type="button" className="contact-trigger" onClick={openContact}>
            <h2>
              Let&apos;s make
              <br />
              it work.
            </h2>
          </button>
          <p>
            Client work, product builds, AI systems, or a technically awkward problem
            that needs a builder.
          </p>
        </Reveal>

        <div className="site-footer-grid">
          <div className="foot-col">
            <span className="label">Services</span>
            <a className="rule-link" href="#services">Product engineering</a>
            <a className="rule-link" href="#services">Applied AI systems</a>
            <a className="rule-link" href="#services">Websites for brands</a>
          </div>
          <div className="foot-col">
            <span className="label">Studio</span>
            <a className="rule-link" href="#work">Work</a>
            <a className="rule-link" href="#process">How I work</a>
            <a className="rule-link" href="#faq">FAQ</a>
          </div>
          <div className="foot-col">
            <span className="label">Social</span>
            <a className="rule-link" href="https://github.com/Tunasmelt" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="rule-link" href="https://www.linkedin.com/in/ismh" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <p className="wordmark" aria-hidden="true">Forklift Labs</p>

        <footer className="site-footer">
          <a className="label rule-link" href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
