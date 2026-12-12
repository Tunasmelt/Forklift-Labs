"use client";

import { useEffect, useRef, useState } from "react";

const CLOSE_MS = 350;

export default function ProjectModal({ project, onClose }) {
  const [mounted, setMounted] = useState(null);
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (project) {
      setMounted(project);
      const raf = requestAnimationFrame(() => setOpen(true));
      return () => cancelAnimationFrame(raf);
    }
    setOpen(false);
    const t = setTimeout(() => setMounted(null), CLOSE_MS);
    return () => clearTimeout(t);
  }, [project]);

  useEffect(() => {
    if (!mounted) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    // Lock the page behind the dialog and start keyboard users on Close.
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
    };
  }, [mounted, onClose]);

  if (!mounted) return null;
  const { kind, tag, title, desc, why, arch, image, imageAlt, tools } = mounted;

  return (
    <div
      className={`modal-overlay project-overlay ${open ? "open" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-card project-card" role="dialog" aria-modal="true" aria-labelledby="project-title">
        <button ref={closeRef} className="modal-close" type="button" onClick={onClose} aria-label="Close">✕</button>

        <div className="project-media">
          <figure className="browser">
            <div className="browser-bar" aria-hidden="true">
              <span className="browser-dots"><i /><i /><i /></span>
              <span className="browser-url">{title}</span>
            </div>
            <img src={image} alt={imageAlt} onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
          </figure>
        </div>

        <div className="project-body">
          <p className="label modal-tag">{tag}</p>
          <h2 id="project-title">{title}</h2>
          <p className="project-lede">{desc}</p>

          <dl className="project-meta">
            <div>
              <dt className="label">Type</dt>
              <dd>{kind}</dd>
            </div>
            {tools?.length > 0 && (
              <div>
                <dt className="label">Scope</dt>
                <dd>{tools.join(" · ")}</dd>
              </div>
            )}
          </dl>

          <section className="project-block">
            <h3>Why it matters</h3>
            <p>{why}</p>
          </section>

          <section className="project-block">
            <h3>How it&apos;s built</h3>
            <ol className="project-steps">
              {arch.map((step, i) => (
                <li key={step}>
                  <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
