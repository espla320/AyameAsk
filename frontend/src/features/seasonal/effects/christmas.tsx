"use client";

import type { SeasonalEffectProps } from "./effect-types";
import { Snowfall } from "./winter-snow";

// Place the fittings along the same quadratic Bézier as the wire.
const fittings = Array.from({ length: 15 }, (_, index) => {
  const t = 0.054 + index * 0.063;
  return {
    x: -8 + 372 * t + 25 * t * t,
    y: 31 + 254 * t - 298 * t * t,
  };
});

const compactFittings = Array.from({ length: 10 }, (_, index) => {
  const t = 0.057 + index * 0.098;
  return {
    x: -5 + 166 * t - 5 * t * t,
    y: 5 + 112 * t - 123 * t * t,
  };
});

type Side = "left" | "right";

const drops: Record<Side, Partial<Record<number, number>>> = {
  left: { 2: 63, 6: 33, 10: 48 },
  right: { 2: 35, 6: 60, 10: 29 },
};

const compactDrops: typeof drops = {
  left: { 2: 21, 6: 14 },
  right: { 2: 16, 6: 20 },
};

function Garland({ side, compact = false }: { side: Side; compact?: boolean }) {
  const id = `seasonal-garland-${compact ? "compact-" : ""}${side}`;
  const ornaments = (compact ? compactDrops : drops)[side];
  const positions = compact ? compactFittings : fittings;

  return (
    <svg
      className="seasonal-christmas__garland"
      viewBox={compact ? "0 0 156 78" : "0 0 407 200"}
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#ffffec" />
          <stop offset=".28" stopColor="#ffea8f" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffbb41" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-red`} cx=".28" cy=".25" r=".86">
          <stop stopColor="#f6aa83" />
          <stop offset=".35" stopColor="#c44e39" />
          <stop offset="1" stopColor="#7d2725" />
        </radialGradient>
        <g id={`${id}-ball`}>
          <rect x="-4" width="8" height="6" rx="2" fill="#ae8039" />
          <circle cy="17" r="13.3" fill={`url(#${id}-red)`} stroke="#995431" />
          <path d="M-11 12Q0 19 11 12M-12 17Q0 24 12 17M-10 22Q0 29 10 22" stroke="#ffdc88" fill="none" />
        </g>
        <g id={`${id}-star`}>
          <path d="M0-2L3 7H13L5 13L8 23L0 17L-8 23L-5 13L-13 7H-3Z" fill="#e2b356" stroke="#b78b42" />
          <path d="M0 0V11L-8 21L-5 13L-11 8H-3Z" fill="#fff0bb" />
        </g>
      </defs>
      <path
        d={compact ? "M-5 5Q78 61 156 -6" : "M-8 31Q178 158 389-13"}
        stroke={compact ? "#876b42" : "#675132"}
        fill="none"
        strokeWidth={compact ? 1.15 : 1.6}
      />
      {positions.map(({ x, y }, i) => {
        const drop = ornaments[i];
        return drop ? (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path stroke="#b08646" d={`M0 0V${drop}`} />
            <use
              transform={`translate(0 ${drop}) scale(${compact ? 0.56 : 1})`}
              href={`#${id}-${i === 6 ? "ball" : "star"}`}
            />
          </g>
        ) : (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${Math.cos(i * 2) * 16}) scale(${compact ? 0.65 : 1})`}
          >
            <path stroke="#654822" strokeWidth="4" d="M0 0V6" />
            <g className="seasonal-christmas__bulb" style={{ animationDelay: `-${i * 0.46}s` }}>
              <circle cy="10" r="21" fill={`url(#${id}-light)`} />
              <ellipse cy="10" rx="4" ry="6" fill="#fffee1" stroke="#e5b353" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

// In normal flow so the small-screen decorations scroll away with the navbar.
export function ChristmasHeader() {
  return (
    <div className="seasonal-christmas__header" aria-hidden="true">
      <Garland side="left" compact />
      <div className="seasonal-christmas__padoru" />
      <Garland side="right" compact />
    </div>
  );
}

export default function Christmas({ motion, tokens }: SeasonalEffectProps) {
  return (
    <div className="seasonal-effect seasonal-christmas">
      {motion === "full" && <Snowfall opacity={tokens.opacity} accumulate={false} />}
      {/* Blend a warm tint into dark outlines only, preserving the GIF’s transparency. */}
      <svg width="0" height="0" focusable="false">
        <filter id="seasonal-christmas-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix
            values="0 0 0 0 .94  0 0 0 0 .81  0 0 0 0 .64  -.67 -.55 -.22 0 .59"
            result="tint"
          />
          <feComposite in="tint" in2="SourceGraphic" operator="atop" result="light" />
          <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k2=".85" k3=".15" />
        </filter>
      </svg>
      <div className="seasonal-christmas__side seasonal-christmas__side--left">
        <Garland side="left" />
        <div className="seasonal-christmas__padoru" />
      </div>
      <div className="seasonal-christmas__side seasonal-christmas__side--right">
        <Garland side="right" />
        <div className="seasonal-christmas__wordmark" />
      </div>
    </div>
  );
}
