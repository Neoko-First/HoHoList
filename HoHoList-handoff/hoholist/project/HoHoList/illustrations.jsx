/* global React */
const { useState, useEffect, useRef } = React;

/* ============================================================
   Icons — soft-pop, stroke 2, round caps (lucide-flavoured)
   ============================================================ */
function Icon({ name, size = 22, stroke = 2, fill = "none", style, ...rest }) {
  const paths = {
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    x: <><path d="M18 6 6 18"/><path d="M6 6l12 12"/></>,
    check: <path d="M20 6 9 17l-5-5"/>,
    gift: <><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M12 8S10.5 3 8 4.5 9.5 8 12 8Zm0 0s1.5-5 4-3.5S14.5 8 12 8Z"/></>,
    calendar: <><rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18"/><path d="M8 2.5v4M16 2.5v4"/></>,
    users: <><circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16.5 5.3a3.2 3.2 0 0 1 0 5.4"/><path d="M16 14.2A6 6 0 0 1 21 20"/></>,
    euro: <><path d="M16 6.5A6 6 0 1 0 16 17.5"/><path d="M4 10.5h9M4 13.5h7"/></>,
    star: <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9 6.7 19.7l1-5.8-4.2-4.1 5.9-.9Z"/>,
    sparkles: <><path d="M12 3l1.6 4.2L18 9l-4.4 1.8L12 15l-1.6-4.2L6 9l4.4-1.8Z"/><path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/></>,
    share: <><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.4M8.3 13.2l7.4 4.4"/></>,
    heart: <path d="M12 20s-7-4.6-7-9.4A3.9 3.9 0 0 1 12 7.5 3.9 3.9 0 0 1 19 10.6C19 15.4 12 20 12 20Z"/>,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>,
    chevronRight: <path d="M9 5l7 7-7 7"/>,
    chevronDown: <path d="M5 9l7 7 7-7"/>,
    arrowRight: <><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></>,
    arrowLeft: <><path d="M19 12H5"/><path d="M11 5l-7 7 7 7"/></>,
    trash: <><path d="M4 7h16"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></>,
    link: <><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></>,
    bell: <><path d="M18 9a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></>,
    lock: <><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6 8.5-6"/></>,
    shuffle: <><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    pencil: <><path d="M16.5 4.5l3 3L8 19l-4 1 1-4Z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flex: "none", display: "block", ...style }} {...rest}>
      {paths[name] || null}
    </svg>
  );
}

/* ============================================================
   Christmas illustrations — original inline SVG
   ============================================================ */

function Snowman({ size = 140, style }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 120 150" style={style} fill="none">
      <ellipse cx="60" cy="142" rx="40" ry="6" fill="#000" opacity="0.08"/>
      {/* body */}
      <circle cx="60" cy="108" r="32" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/>
      <circle cx="60" cy="62" r="24" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/>
      {/* buttons */}
      <circle cx="60" cy="98" r="2.6" fill="#2a2a2a"/>
      <circle cx="60" cy="110" r="2.6" fill="#2a2a2a"/>
      <circle cx="60" cy="122" r="2.6" fill="#2a2a2a"/>
      {/* scarf */}
      <path d="M40 78 q20 10 40 0 l0 8 q-20 10 -40 0 Z" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M62 86 l8 22 -10 0 -4 -20 Z" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/>
      {/* arms */}
      <path d="M30 100 l-20 -8 m6 -5 l-6 5 6 7" stroke="#7a4a25" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M90 100 l20 -8 m-6 -5 l6 5 -6 7" stroke="#7a4a25" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      {/* face */}
      <circle cx="53" cy="58" r="2.8" fill="#2a2a2a"/>
      <circle cx="67" cy="58" r="2.8" fill="#2a2a2a"/>
      <path d="M60 63 l14 4 -14 3 Z" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M51 70 q9 6 18 0" stroke="#2a2a2a" strokeWidth="2.4" strokeLinecap="round"/>
      {/* hat */}
      <path d="M44 44 q16 -8 32 0 l-3 -22 -26 0 Z" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/>
      <rect x="42" y="40" width="36" height="7" rx="3" fill="#2a2a2a"/>
      <circle cx="60" cy="20" r="5" fill="#fff" stroke="#2a2a2a" strokeWidth="2.5"/>
    </svg>
  );
}

function GiftStack({ size = 150, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" style={style} fill="none">
      <ellipse cx="75" cy="142" rx="55" ry="7" fill="#000" opacity="0.08"/>
      {/* big green box */}
      <rect x="22" y="78" width="62" height="58" rx="6" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="3"/>
      <rect x="48" y="78" width="10" height="58" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="3"/>
      <rect x="18" y="68" width="70" height="16" rx="5" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="3"/>
      <rect x="46" y="68" width="14" height="16" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="3"/>
      <path d="M53 68 q-14 -18 -2 -20 q8 0 2 20 q14 -18 2 -20 q-8 0 -2 20" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="2.5" strokeLinejoin="round"/>
      {/* red box */}
      <rect x="84" y="92" width="48" height="44" rx="6" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="3"/>
      <rect x="103" y="92" width="9" height="44" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/>
      <rect x="80" y="84" width="56" height="13" rx="5" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="3"/>
      <rect x="101" y="84" width="13" height="13" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/>
      <path d="M107 84 q-11 -14 -1.5 -16 q6 0 1.5 16 q11 -14 1.5 -16 q-6 0 -1.5 16" fill="#fff" stroke="#2a2a2a" strokeWidth="2.3" strokeLinejoin="round"/>
    </svg>
  );
}

function TreeMini({ size = 60, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={style} fill="none">
      <path d="M30 6 L44 26 L36 26 L48 44 L12 44 L24 26 L16 26 Z" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="2.6" strokeLinejoin="round"/>
      <rect x="26" y="44" width="8" height="9" fill="#7a4a25" stroke="#2a2a2a" strokeWidth="2.4"/>
      <circle cx="30" cy="22" r="2.4" fill="var(--primary)"/>
      <circle cx="24" cy="34" r="2.4" fill="var(--accent)"/>
      <circle cx="37" cy="36" r="2.4" fill="var(--primary)"/>
      <path d="M30 4 l1.6 3.4 3.4.4-2.6 2.4.7 3.4L30 12.4 26.9 14l.7-3.4L25 8.2l3.4-.4Z" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  );
}

function Bauble({ size = 54, color = "var(--primary)", style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" style={style} fill="none">
      <path d="M27 10 v-5" stroke="#2a2a2a" strokeWidth="2.4" strokeLinecap="round"/>
      <rect x="23" y="6" width="8" height="6" rx="2" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="2.2"/>
      <circle cx="27" cy="32" r="18" fill={color} stroke="#2a2a2a" strokeWidth="3"/>
      <path d="M11 28 q16 8 32 0" stroke="#2a2a2a" strokeWidth="2" opacity="0.45" fill="none"/>
      <ellipse cx="20" cy="25" rx="4" ry="6" fill="#fff" opacity="0.45"/>
    </svg>
  );
}

function SantaHat({ size = 70, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={style} fill="none">
      <path d="M14 56 q4 -44 52 -28 q-18 6 -28 28 Z" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/>
      <rect x="10" y="52" width="52" height="12" rx="6" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/>
      <circle cx="66" cy="26" r="9" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/>
    </svg>
  );
}

/* Big openable gift for the reveal */
function RevealGift({ open, size = 230 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 230 230" fill="none" style={{ overflow: "visible" }}>
      <ellipse cx="115" cy="214" rx="78" ry="11" fill="#000" opacity="0.10"/>
      {/* box body */}
      <rect x="50" y="98" width="130" height="108" rx="10" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="4"/>
      <rect x="104" y="98" width="22" height="108" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="4"/>
      {/* glow lines when open */}
      {open && (
        <g style={{ animation: "burst 500ms ease-out both" }}>
          <path d="M115 96 V40" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" opacity="0.9"/>
          <path d="M88 100 L58 56" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.7"/>
          <path d="M142 100 L172 56" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.7"/>
        </g>
      )}
      {/* lid */}
      <g style={ open ? { animation: "lid-off 700ms cubic-bezier(0.3,0.9,0.4,1) forwards", transformOrigin: "115px 90px" } : {} }>
        <rect x="40" y="74" width="150" height="30" rx="9" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="4"/>
        <rect x="104" y="74" width="22" height="30" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="4"/>
        <path d="M115 74 q-26 -34 -4 -40 q14 2 4 40 q26 -34 4 -40 q-14 2 -4 40" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="3.5" strokeLinejoin="round"/>
      </g>
    </svg>
  );
}

/* product placeholder thumbnail */
function ProductThumb({ kind = "gift", style }) {
  const palettes = {
    gift:   ["var(--primary)", "var(--accent)"],
    mug:    ["var(--secondary)", "#fff"],
    book:   ["var(--chart-4)", "var(--accent)"],
    candle: ["var(--accent)", "var(--primary)"],
    socks:  ["var(--chart-5)", "#fff"],
    plant:  ["var(--secondary)", "var(--accent)"],
  };
  const [a, b] = palettes[kind] || palettes.gift;
  return (
    <div style={{
      width: "100%", aspectRatio: "1 / 1", borderRadius: "1rem 1rem 0 0",
      background: `radial-gradient(circle at 30% 28%, ${b}, ${a})`,
      borderBottom: "2.5px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden", ...style,
    }}>
      <span style={{ position: "absolute", top: 8, left: 10, fontSize: "0.6rem", letterSpacing: "0.1em",
        textTransform: "uppercase", color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>Visuel</span>
      {kind === "mug" && <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect x="14" y="18" width="28" height="30" rx="6" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/><path d="M42 24 h7 a6 6 0 0 1 0 14 h-7" stroke="#2a2a2a" strokeWidth="3" fill="none"/><path d="M22 12 v-5 M30 12 v-5" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></svg>}
      {kind === "book" && <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M12 14 q12 -5 20 0 v36 q-8 -5 -20 0 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/><path d="M52 14 q-12 -5 -20 0 v36 q8 -5 20 0 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/></svg>}
      {kind === "candle" && <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect x="22" y="22" width="20" height="30" rx="5" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/><path d="M32 22 v-6" stroke="#2a2a2a" strokeWidth="2.5"/><path d="M32 8 q5 4 0 8 q-5 -4 0 -8" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="2"/></svg>}
      {kind === "socks" && <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M26 12 v22 l-10 12 a8 8 0 0 0 12 8 l12 -14 V12 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/><path d="M26 20 h14" stroke="#2a2a2a" strokeWidth="3"/></svg>}
      {kind === "plant" && <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M20 50 h24 l-3 -14 H23 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round"/><path d="M32 36 q-12 -2 -10 -16 q10 0 10 16 q12 -2 10 -16 q-10 0 -10 16" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="2.5" strokeLinejoin="round"/></svg>}
      {(kind === "gift") && <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect x="16" y="30" width="32" height="22" rx="4" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/><rect x="14" y="24" width="36" height="10" rx="3" fill="#fff" stroke="#2a2a2a" strokeWidth="3"/><path d="M32 24 V52 M32 24 q-9 -12 -2 -14 q5 1 2 14 q9 -12 2 -14 q-5 1 -2 14" stroke="#2a2a2a" strokeWidth="3" fill="none"/></svg>}
    </div>
  );
}

Object.assign(window, { Icon, Snowman, GiftStack, TreeMini, Bauble, SantaHat, RevealGift, ProductThumb });
