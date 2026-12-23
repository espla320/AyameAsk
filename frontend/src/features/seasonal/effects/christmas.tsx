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

type Side = "left" | "right";

const drops: Record<Side, Partial<Record<number, number>>> = {
  left: { 2: 63, 6: 33, 10: 48 },
  right: { 2: 35, 6: 60, 10: 29 },
};

function Garland({ side, compact = false }: { side: Side; compact?: boolean }) {
  const id = `seasonal-garland-${compact ? "compact-" : ""}${side}`;
  return (
    <svg
      className="seasonal-christmas__garland"
      viewBox="0 0 407 200"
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
        d="M-8 31Q178 158 389-13"
        stroke="#675132"
        fill="none"
        strokeWidth="1.6"
      />
      {fittings.map(({ x, y }, i) => {
        const drop = compact ? undefined : drops[side][i];
        return drop ? (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path stroke="#b08646" d={`M0 0V${drop}`} />
            <use
              transform={`translate(0 ${drop})`}
              href={`#${id}-${i === 6 ? "ball" : "star"}`}
            />
          </g>
        ) : (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${Math.cos(i * 2) * 16})`}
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

// One cell per stitch. Group by thread so each motif needs only a few SVG paths.
const threads = { g: "#b68235", p: "#436b53", r: "#ac3a31", b: "#92643c" };

function embroidery(rows: string[]) {
  return Object.entries(threads).map(([thread, color]) => {
    let path = "";
    rows.forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell === thread) {
          path += `M${x}.14 ${y}.14l.72 .72m-.72 0l.72 -.72`;
        }
      });
    });
    return path && <path key={thread} stroke={color} d={path} />;
  });
}

const pine = embroidery([
  "......g......",
  ".....ggg.....",
  "......g......",
  ".....ppp.....",
  "....ppppp....",
  "...ppprppp...",
  ".....ppp.....",
  "....pgppp....",
  "...ppppppp...",
  "..pppppgrpp..",
  "....ppppp....",
  "...ppppgpp...",
  "..pprpppppp..",
  ".ppppppppgpp.",
  "ppppppppppppp",
  ".....bbb.....",
  ".....bbb.....",
]);

const snowflake = embroidery([
  "......g......",
  "...g..g..g...",
  "....g.g.g....",
  ".g...ggg...g.",
  "..g...g...g..",
  "...g.ggg.g...",
  "ggggggggggggg",
  "...g.ggg.g...",
  "..g...g...g..",
  ".g...ggg...g.",
  "....g.g.g....",
  "...g..g..g...",
  "......g......",
]);

const star = embroidery(["..g..", ".ggg.", "ggggg", ".ggg.", "..g.."]);

function Forest({ side }: { side: Side }) {
  const ridge = side === "left"
    ? "M-10 52 Q95 30 173 68 T419 109"
    : "M0 104 Q90 102 201 64 T420 58";
  const trees = side === "left"
    ? [[62, 28, 3.1, 0.59], [126, 17, 5.1, 0.77], [195, 64, 2.6, 0.48]]
    : [[243, 51, 3.1, 0.51], [314, 5, 4.8, 0.73], [375, 32, 2.7, 0.59]];

  return (
    <svg className="seasonal-christmas__forest" viewBox="0 -40 410 176" focusable="false">
      <path d={`${ridge}V140H0Z`} fill="#fffdfa" opacity=".49" />
      <path d={ridge} fill="none" stroke="#ac8850" strokeOpacity=".48" strokeDasharray="4 5" strokeWidth="1.4" />
      <g strokeWidth=".34" strokeLinecap="round">
        {trees.map(([x, y, scale, opacity]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${scale}) translate(-6.5 -8.5)`} opacity={opacity}>
            {pine}
          </g>
        ))}
      </g>
    </svg>
  );
}

function ChristmasSide({ side }: { side: Side }) {
  return (
    <div className={`seasonal-christmas__side seasonal-christmas__side--${side}`}>
      <Garland side={side} />
      <svg className="seasonal-christmas__flake" viewBox="0 0 13 13" strokeWidth=".34" strokeLinecap="round" focusable="false">
        {snowflake}
      </svg>
      <Forest side={side} />
    </div>
  );
}

// Scroll with the navbar without pushing the form down.
export function ChristmasHeader() {
  return (
    <div className="seasonal-christmas__header" aria-hidden="true">
      <Garland side="left" compact />
      <svg width="15" height="15" viewBox="0 0 5 5" strokeWidth=".34" strokeLinecap="round" focusable="false">
        {star}
      </svg>
      <Garland side="right" compact />
    </div>
  );
}

export default function Christmas({ motion, tokens }: SeasonalEffectProps) {
  return (
    <div className="seasonal-effect seasonal-christmas">
      {motion === "full" && <Snowfall opacity={tokens.opacity} accumulate={false} />}
      <ChristmasSide side="left" />
      <ChristmasSide side="right" />
    </div>
  );
}
