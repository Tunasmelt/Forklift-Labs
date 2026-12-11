"use client";

import { useEffect, useState } from "react";
import { useContact } from "./ContactProvider";

const ITEMS = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "labs", label: "Labs" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
];

/** Floating pill nav: appears once the hero is scrolled past, tracks the current section. */
export default function DockNav() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState("top");
  const openContact = useContact();

  useEffect(() => {
    const onScroll = () => {
      // Visible between the hero and the closing CTA (which has its own buttons).
      const cta = document.getElementById("contact");
      const ctaVisible = cta && cta.getBoundingClientRect().top < window.innerHeight * 0.75;
      setShow(window.scrollY > window.innerHeight * 0.6 && !ctaVisible);
      const mid = window.innerHeight * 0.4;
      let current = "top";
      for (const { id } of ITEMS) {
        const el = document.getElementById(id === "top" ? "top" : id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`dock ${show ? "show" : ""}`} aria-hidden={!show}>
      <nav className="dock-pill" aria-label="Section">
        {ITEMS.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            className={active === it.id ? "on" : ""}
            tabIndex={show ? 0 : -1}
          >
            {it.label}
          </a>
        ))}
      </nav>
      <button type="button" className="btn btn-dark" onClick={openContact} tabIndex={show ? 0 : -1}>
        Start a project
      </button>
    </div>
  );
}
