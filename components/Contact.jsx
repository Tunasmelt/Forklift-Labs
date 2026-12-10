"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { useContact } from "./ContactProvider";

const EMAIL = "hello@forkliftlabs.dev";
const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-slug/intro-call";

export default function Contact() {
  const openContact = useContact();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  function bookCall() {
    if (window.Calendly) window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    else window.open(CALENDLY_URL, "_blank", "noopener");
  }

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
            <a className="rule-link" href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="rule-link" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
          <div className="foot-card">
            <p className="foot-card-title">Have questions?</p>
            <p className="foot-card-sub">Happy to chat — no pitch deck required.</p>
            <button type="button" className="foot-row" onClick={copy}>
              <span>{EMAIL}</span>
              <span className="label" aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
            <button type="button" className="foot-row" onClick={bookCall}>
              <span>Book a 30-min call</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <footer className="site-footer">
          <span className="label">Forklift Labs / Engineering practice</span>
          <span className="label">{new Date().getFullYear()}</span>
          <a className="label rule-link" href="#top">Back to top ↑</a>
        </footer>

        <p className="wordmark" aria-hidden="true">Forklift Labs</p>
      </div>
    </section>
  );
}
