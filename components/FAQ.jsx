import { faqs } from "@/data/projects";
import Reveal from "./Reveal";

export default function FAQ() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <Reveal className="faq-head">
          <h2 id="faq-title" className="display">Frequently asked</h2>
          <p>Something else on your mind? Ask it in the contact form — I read every one.</p>
        </Reveal>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
