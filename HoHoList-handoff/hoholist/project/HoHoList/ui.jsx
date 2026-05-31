/* global React, Icon */
const { useState: useStateUI } = React;

/* avatar color from name */
const AVA_COLORS = [
  "var(--primary)", "var(--secondary)", "var(--chart-4)",
  "var(--chart-5)", "var(--accent)", "var(--primary-hover)",
];
function avatarColor(name = "") {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVA_COLORS[h % AVA_COLORS.length];
}
function initials(name = "") {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] || "") + (p[1]?.[0] || "")).toUpperCase() || "?";
}

function Avatar({ name, size = 40, color }) {
  const c = color || avatarColor(name);
  const dark = c === "var(--accent)";
  return (
    <span className="avatar" style={{
      width: size, height: size, fontSize: size * 0.4,
      background: c, color: dark ? "var(--accent-foreground)" : "#fff",
    }} title={name}>{initials(name)}</span>
  );
}

function Button({ variant = "outline", size, block, icon, iconRight, children, className = "", ...rest }) {
  const cls = [
    "btn", `btn-${variant}`,
    size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : "",
    block ? "btn-block" : "",
    className,
  ].filter(Boolean).join(" ");
  return (
    <button className={cls} {...rest}>
      {icon && <Icon name={icon} size={size === "lg" ? 22 : 18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "lg" ? 22 : 18} />}
    </button>
  );
}

function Card({ pad = true, className = "", style, children, ...rest }) {
  return (
    <div className={`card ${pad ? "card-pad" : ""} ${className}`} style={style} {...rest}>
      {children}
    </div>
  );
}

function Field({ label, helper, children, htmlFor }) {
  return (
    <div className="field">
      {label && <label className="label" htmlFor={htmlFor}>{label}</label>}
      {children}
      {helper && <span className="helper">{helper}</span>}
    </div>
  );
}

function Input(props) { return <input className="input" {...props} />; }
function Textarea(props) { return <textarea className="textarea" {...props} />; }

function Badge({ variant = "", icon, children, style }) {
  return (
    <span className={`badge ${variant ? "badge-" + variant : ""}`} style={style}>
      {icon && <Icon name={icon} size={13} stroke={2.4} />}
      {children}
    </span>
  );
}

function AdSlot({ width = 728, height = 90, label = "Publicité", note }) {
  return (
    <div className="ad-zone" style={{ width: "100%" }}>
      <span className="ad-label">{label}</span>
      <div className="ad-slot" style={{
        width: "100%", maxWidth: width, height,
        margin: "0 auto",
      }}>
        <Icon name="sparkles" size={16} />
        <span>Emplacement publicitaire&nbsp;· {note || `${width}×${height}`}</span>
      </div>
    </div>
  );
}

function StarRating({ value = 0, onChange, size = 26, readOnly }) {
  const [hover, setHover] = useStateUI(0);
  return (
    <div className="row" style={{ gap: "0.15rem" }} role="radiogroup" aria-label="Priorité">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = (hover || value) >= n;
        return (
          <button key={n} type="button"
            onClick={() => !readOnly && onChange?.(n === value ? 0 : n)}
            onMouseEnter={() => !readOnly && setHover(n)}
            onMouseLeave={() => !readOnly && setHover(0)}
            aria-label={`${n} étoile${n > 1 ? "s" : ""}`}
            style={{
              border: "none", background: "transparent", padding: 0,
              cursor: readOnly ? "default" : "pointer",
              color: active ? "var(--accent)" : "oklch(0.85 0.01 85)",
              transition: "transform 120ms, color 120ms",
              transform: active && !readOnly ? "scale(1.1)" : "none",
            }}>
            <Icon name="star" size={size} fill={active ? "var(--accent)" : "none"} stroke={2} />
          </button>
        );
      })}
    </div>
  );
}

/* Confetti burst — renders N pieces, auto-clears */
function Confetti({ count = 80, run }) {
  if (!run) return null;
  const colors = ["var(--primary)", "var(--secondary)", "var(--accent)", "var(--chart-4)", "var(--chart-5)"];
  const pieces = Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100;
    const dur = 2.4 + Math.random() * 2.2;
    const delay = Math.random() * 0.7;
    const c = colors[i % colors.length];
    const round = Math.random() > 0.6;
    const w = 8 + Math.random() * 8;
    return (
      <span key={i} className="confetti-piece" style={{
        left: `${left}vw`,
        width: w, height: round ? w : w * 1.4,
        background: c,
        borderRadius: round ? "999px" : "2px",
        animation: `confetti-fall ${dur}s linear ${delay}s forwards`,
      }} />
    );
  });
  return <div aria-hidden="true">{pieces}</div>;
}

Object.assign(window, {
  Avatar, Button, Card, Field, Input, Textarea, Badge,
  AdSlot, StarRating, Confetti, avatarColor, initials,
});
