"use client";

import { useEffect, useRef, useState } from "react";
import { process as steps } from "@/data/projects";
import Reveal from "./Reveal";

/*
  A mini forklift drives along the process track as the section scrolls
  through the viewport. Progress is written to a CSS variable (--p, 0..1)
  so layout and motion live in CSS; JS only measures.
*/
export default function Process() {
  const trackRef = useRef(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the track's top hits 80% of the viewport, 1 when its bottom hits 45%.
      const start = vh * 0.8;
      const end = vh * 0.45;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      el.style.setProperty("--p", p.toFixed(4));
      // Light a stop once the forklift's nose has reached its dot.
      setReached(steps.filter((_, i) => i / steps.length <= p + 0.06).length);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="section process" id="process">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 className="display" style={{ fontSize: 36 }}>How a load moves</h2>
          <span className="label" style={{ color: "var(--muted-foreground)" }}>First call to launch</span>
        </Reveal>

        <div className="track" ref={trackRef}>
          <div className="track-line" aria-hidden="true"><span /></div>
          <div className="mini-forklift" aria-hidden="true">
            <svg viewBox="0 0 64 40" width="64" height="40">
              <rect x="40" y="2" width="3" height="32" fill="var(--ink)" />
              <path d="M42 33h20v3H42z" fill="var(--ink)" />
              <rect x="46" y="20" width="14" height="12" rx="2" fill="var(--orange)" stroke="var(--ink)" strokeWidth="1.5" />
              <path d="M4 34V24q0-4 4-4h26q4 0 5 3l1 3v8z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="1.5" />
              <path d="M12 20 14 6h18l2 14" fill="none" stroke="var(--ink)" strokeWidth="2" />
              <circle cx="12" cy="34" r="5" fill="var(--ink)" />
              <circle cx="32" cy="34" r="5" fill="var(--ink)" />
            </svg>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.verb} className={i < reached ? "on" : ""}>
                <span className="dot" aria-hidden="true" />
                <span className="label n">{String(i + 1).padStart(2, "0")} / {s.when}</span>
                <h3>{s.verb}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
