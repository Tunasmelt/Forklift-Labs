"use client";

import { useState } from "react";

/*
  The hero scene: a forklift drives in, a block of code drops onto its pallet,
  the truck takes the hit, then lifts the load. Pure CSS keyframes on SVG
  groups (see .fl-* in globals.css). Every group's resting transform is its
  final pose, so reduced-motion users simply see the finished scene.
  Replaying remounts the SVG via `key`, which restarts every animation.
*/

const CODE = [
  [["k", "const "], ["v", "load "], ["p", "= "], ["f", "you"], ["p", "."], ["f", "problem"], ["p", "();"]],
  [],
  [["k", "await "], ["v", "forklift"], ["p", "."], ["f", "lift"], ["p", "(load, {"]],
  [["p", "  "], ["v", "design"], ["p", ": "], ["s", "true"], ["p", ","]],
  [["p", "  "], ["v", "build"], ["p", ": "], ["s", "true"], ["p", ","]],
  [["p", "  "], ["v", "ship"], ["p", ": "], ["s", "true"], ["p", ","]],
  [["p", "});"]],
  [["c", "// → delivered ✓"]],
];

export default function ForkliftScene() {
  const [run, setRun] = useState(0);

  return (
    <div className="scene">
      <svg
        key={run}
        className="scene-svg"
        viewBox="0 0 560 380"
        role="img"
        aria-label="A forklift catches a falling block of code on its pallet and lifts it up"
      >
        <defs>
          <pattern id="caution" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="14" height="14" fill="var(--orange)" />
            <rect width="7" height="14" fill="var(--ink)" />
          </pattern>
          <radialGradient id="beacon-glow">
            <stop offset="0" stopColor="var(--orange)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--orange)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* floor */}
        <g className="fl-floor">
          <line x1="0" y1="352" x2="560" y2="352" stroke="var(--ink)" strokeWidth="2" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1={i * 42 + 8} y1="360" x2={i * 42 + 26} y2="360" stroke="var(--line-strong)" strokeWidth="2" />
          ))}
        </g>

        <g className="fl-truck">
          <g className="fl-body">
            {/* mast rails (fixed) */}
            <rect x="290" y="96" width="9" height="246" rx="2" fill="var(--ink)" />
            <rect x="303" y="96" width="9" height="246" rx="2" fill="var(--ink)" />
            {/* inner mast (extends half as far as the carriage) */}
            <g className="fl-mast-inner">
              <rect x="294" y="80" width="14" height="10" rx="2" fill="var(--ink)" />
              <rect x="296" y="88" width="10" height="200" fill="var(--ink-soft)" />
            </g>
            {/* tilt cylinder */}
            <line x1="262" y1="268" x2="292" y2="232" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />

            {/* overhead guard */}
            <line x1="132" y1="236" x2="140" y2="124" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
            <line x1="254" y1="236" x2="244" y2="124" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
            <rect x="124" y="114" width="134" height="12" rx="4" fill="var(--ink)" />
            {/* warning beacon */}
            <circle className="fl-beacon-glow" cx="168" cy="104" r="22" fill="url(#beacon-glow)" />
            <rect x="160" y="100" width="16" height="14" rx="7" fill="var(--orange)" stroke="var(--ink)" strokeWidth="2.5" />

            {/* seat + steering */}
            <path d="M146 238 V196 q0-10 10-10 h10 l6 52 z" fill="var(--ink)" />
            <line x1="226" y1="236" x2="214" y2="190" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="210" cy="187" rx="16" ry="4.5" fill="none" stroke="var(--ink)" strokeWidth="4" transform="rotate(-18 210 187)" />

            {/* chassis */}
            <path
              d="M74 334 V262 q0-26 26-26 H262 q14 0 20 12 l10 22 V334 z"
              fill="var(--orange)"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* counterweight with caution stripes */}
            <path d="M74 334 V262 q0-26 26-26 h8 V334 z" fill="url(#caution)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
            <line x1="120" y1="280" x2="270" y2="280" stroke="var(--ink)" strokeWidth="2" opacity="0.35" />
            <text x="150" y="304" className="fl-decal">FL-01</text>
          </g>

          {/* wheels */}
          <g className="fl-wheel">
            <circle cx="128" cy="324" r="28" fill="var(--ink)" />
            <circle cx="128" cy="324" r="11" fill="var(--paper)" />
            <path d="M128 313 V335 M117 324 H139" stroke="var(--ink)" strokeWidth="3" />
          </g>
          <g className="fl-wheel">
            <circle cx="252" cy="320" r="32" fill="var(--ink)" />
            <circle cx="252" cy="320" r="13" fill="var(--paper)" />
            <path d="M252 307 V333 M239 320 H265" stroke="var(--ink)" strokeWidth="3" />
          </g>

          {/* carriage: backrest + fork + the load riding on it */}
          <g className="fl-carriage">
            <rect x="312" y="226" width="12" height="110" rx="2" fill="var(--ink)" />
            <path d="M318 236 H330 M318 256 H330 M318 276 H330 M318 296 H330" stroke="var(--ink)" strokeWidth="3" />
            <path d="M312 336 H500 l12 6 H312 z" fill="var(--ink)" />

            <g className="fl-load">
              {/* pallet */}
              <rect x="338" y="322" width="160" height="6" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="2" />
              <rect x="344" y="328" width="16" height="8" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="2" />
              <rect x="410" y="328" width="16" height="8" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="2" />
              <rect x="476" y="328" width="16" height="8" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="2" />

              {/* the code block */}
              <g className="fl-block">
                <rect x="336" y="170" width="164" height="152" rx="9" fill="var(--ink)" />
                <rect x="336" y="170" width="164" height="22" rx="9" fill="var(--ink-2)" />
                <rect x="336" y="184" width="164" height="8" fill="var(--ink-2)" />
                <circle cx="349" cy="181" r="3.2" fill="var(--orange)" />
                <circle cx="359" cy="181" r="3.2" fill="var(--ink-3)" />
                <circle cx="369" cy="181" r="3.2" fill="var(--ink-3)" />
                <text x="490" y="184" textAnchor="end" className="fl-file">heavy_lifting.ts</text>
                <text className="fl-code" x="346" y="210">
                  {CODE.map((line, i) => (
                    <tspan key={i} x="346" dy={i === 0 ? 0 : 13.5}>
                      {line.length === 0 ? " " : line.map(([t, s], j) => (
                        <tspan key={j} className={`tk-${t}`}>{s}</tspan>
                      ))}
                    </tspan>
                  ))}
                </text>
                {/* weight tag */}
                <g className="fl-tag">
                  <rect x="436" y="150" width="58" height="16" rx="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
                  <text x="465" y="161.5" textAnchor="middle" className="fl-tagtext">2.4 T</text>
                </g>
              </g>
            </g>
          </g>
        </g>

        {/* dust on impact */}
        <g className="fl-dust" fill="var(--ink-soft)">
          <circle className="d1" cx="340" cy="330" r="5" />
          <circle className="d2" cx="352" cy="326" r="3.5" />
          <circle className="d3" cx="496" cy="330" r="5" />
          <circle className="d4" cx="484" cy="325" r="3.5" />
        </g>
      </svg>

      <button type="button" className="scene-replay" onClick={() => setRun((r) => r + 1)}>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Drop it again
      </button>
    </div>
  );
}
