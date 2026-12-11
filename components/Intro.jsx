"use client";

import { useEffect, useRef, useState } from "react";

/*
  Opening sequence: a cover panel carries the wordmark; once it has typed
  in, a forklift shoves the panel off to the right in a few heavy, stuttering
  pushes, revealing the site behind it.

  The server always renders the panel. An inline script in <head> sets
  html[data-intro="seen"] before first paint for return visits (per session)
  and reduced-motion users, and CSS hides the panel in that case — no flash.
  While html[data-intro="playing"], page scroll is locked and the hero scene
  is paused so its own drop animation starts right after the reveal.
*/

const WORD = "Forklift Labs";
const TYPE_MS = 1150; // wordmark typing time before the push starts

export default function Intro() {
  const [phase, setPhase] = useState("typing"); // typing | pushing | done
  const rigRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "seen") return; // CSS already hides the panel
    // The reveal should always land on the hero, not a restored scroll position.
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const t = setTimeout(() => setPhase("pushing"), TYPE_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "pushing") return;
    const rig = rigRef.current;
    const finish = (e) => {
      if (e && e.target !== rig) return;
      document.documentElement.dataset.intro = "seen";
      try { sessionStorage.setItem("fl-intro", "1"); } catch {}
      setPhase("done");
    };
    rig?.addEventListener("animationend", finish);
    return () => rig?.removeEventListener("animationend", finish);
  }, [phase]);

  // Any click or key skips ahead to a quick final shove.
  function skip() {
    if (phase === "typing") setPhase("pushing");
    rigRef.current?.classList.add("fast");
  }
  useEffect(() => {
    if (phase === "done" || document.documentElement.dataset.intro === "seen") return;
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  });

  if (phase === "done") return null;

  return (
    <div className="intro" data-phase={phase} onClick={skip} role="status" aria-label="Loading Forklift Labs">
      <div className="intro-rig" ref={rigRef}>
        <div className="intro-panel">
          <div className="intro-stripe" aria-hidden="true" />
          <div className="intro-mark" aria-hidden="true">
            <span className="intro-word">
              {WORD.split("").map((ch, i) => (
                <span key={i} className="intro-char" style={{ "--i": i }}>
                  {ch === " " ? " " : ch}
                </span>
              ))}
            </span>
            <span className="label intro-sub">Let me do the heavy lifting</span>
          </div>
          <span className="label intro-skip" aria-hidden="true">Tap or press any key to skip</span>
        </div>

        <svg className="intro-truck" viewBox="0 0 300 220" aria-hidden="true">
          <defs>
            <pattern id="intro-caution" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="12" height="12" fill="var(--forklift)" />
              <rect width="6" height="12" fill="var(--ink)" />
            </pattern>
          </defs>
          <g className="intro-body">
            {/* mast + carriage pressed against the panel edge */}
            <rect x="236" y="30" width="8" height="166" rx="2" fill="var(--ink)" />
            <rect x="248" y="30" width="8" height="166" rx="2" fill="var(--ink)" />
            <rect x="258" y="96" width="12" height="104" rx="2" fill="var(--ink)" />
            <path d="M258 196 H300 V204 H258 z" fill="var(--ink)" />
            <line x1="214" y1="150" x2="238" y2="122" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
            {/* guard */}
            <line x1="84" y1="136" x2="92" y2="44" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
            <line x1="206" y1="136" x2="196" y2="44" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
            <rect x="76" y="34" width="134" height="12" rx="4" fill="var(--ink)" />
            <rect x="118" y="20" width="16" height="14" rx="7" fill="var(--forklift)" stroke="var(--ink)" strokeWidth="2.5" />
            {/* seat + wheel */}
            <path d="M98 138 V100 q0-10 10-10 h10 l6 48 z" fill="var(--ink)" />
            <line x1="178" y1="136" x2="166" y2="94" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
            {/* chassis */}
            <path d="M24 196 V160 q0-24 24-24 H214 q14 0 20 12 l8 18 V196 z" fill="var(--forklift)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
            <path d="M24 196 V160 q0-24 24-24 h8 V196 z" fill="url(#intro-caution)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
          </g>
          <g className="intro-wheel">
            <circle cx="76" cy="192" r="26" fill="var(--ink)" />
            <circle cx="76" cy="192" r="10" fill="var(--paper)" />
            <path d="M76 182 V202 M66 192 H86" stroke="var(--ink)" strokeWidth="3" />
          </g>
          <g className="intro-wheel">
            <circle cx="200" cy="188" r="30" fill="var(--ink)" />
            <circle cx="200" cy="188" r="12" fill="var(--paper)" />
            <path d="M200 176 V200 M188 188 H212" stroke="var(--ink)" strokeWidth="3" />
          </g>
          <g className="intro-dust" fill="var(--muted-foreground)">
            <circle cx="40" cy="212" r="5" />
            <circle cx="20" cy="208" r="3.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}
