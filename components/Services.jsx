import { services } from "@/data/projects";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 className="display" style={{ fontSize: 36 }}>What I lift</h2>
          <span className="label" style={{ color: "var(--muted-foreground)" }}>Three kinds of load</span>
        </Reveal>
        <div className="service-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 110} className="service">
              <div className="service-chrome label">
                <span>{s.file}</span>
                <span>{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
              </div>
              <div className="service-card">
                <p>{s.body}</p>
                <h3>{s.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
