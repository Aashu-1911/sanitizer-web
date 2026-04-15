import { useState, useRef, useEffect } from "react";

/* ─── Design tokens ─────────────────────────────────────────────────────── */
const C = {
  navy: "#0C2340",
  blue: "#1565C0",
  sky: "#42A5F5",
  mint: "#26A69A",
  foam: "#E3F2FD",
  pale: "#F0F9FF",
  white: "#FFFFFF",
  text: "#1A2533",
  muted: "#5A7390",
  border: "#D0E8F7",
};

/* ─── Global styles injected once ───────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #F0F9FF;
    color: #1A2533;
    min-height: 100vh;
  }

  /* Scroll-reveal animation */
  .reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Stagger children */
  .stagger > *:nth-child(1) { transition-delay: 0.05s; }
  .stagger > *:nth-child(2) { transition-delay: 0.12s; }
  .stagger > *:nth-child(3) { transition-delay: 0.19s; }
  .stagger > *:nth-child(4) { transition-delay: 0.26s; }

  /* Ingredient card hover */
  .ing-card {
    background: #fff;
    border: 1px solid #D0E8F7;
    border-radius: 16px;
    padding: 1.5rem;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    cursor: default;
  }
  .ing-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 32px rgba(21,101,192,0.13);
    border-color: #42A5F5;
  }

  /* Pour button */
  .pour-btn {
    width: 100%;
    background: #fff;
    border: 1.5px solid #D0E8F7;
    border-radius: 12px;
    padding: 0.75rem 1.1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.92rem;
    font-weight: 500;
    color: #1A2533;
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    transition: background 0.18s, border-color 0.18s, transform 0.12s;
    text-align: left;
  }
  .pour-btn:hover:not(:disabled) {
    background: #E3F2FD;
    border-color: #42A5F5;
    color: #0C2340;
  }
  .pour-btn:active:not(:disabled) { transform: scale(0.98); }
  .pour-btn:disabled { opacity: 0.38; cursor: not-allowed; }

  /* Nav link */
  .nav-link {
    color: #5A7390;
    text-decoration: none;
    font-size: 0.88rem;
    font-weight: 500;
    transition: color 0.15s;
  }
  .nav-link:hover { color: #1565C0; }

  .nav-link--cart {
    color: #1565C0;
    border: 1px solid #B3D9F7;
    background: #EAF5FF;
    border-radius: 999px;
    padding: 0.35rem 0.75rem;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    line-height: 1;
  }
  .nav-link--cart:hover {
    color: #0C2340;
    border-color: #42A5F5;
    background: #E3F2FD;
  }
  .cart-count {
    min-width: 1.1rem;
    height: 1.1rem;
    border-radius: 999px;
    background: #1565C0;
    color: #fff;
    font-size: 0.7rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 0.2rem;
  }

  .cart-card {
    background: #fff;
    border: 1px solid #D0E8F7;
    border-radius: 16px;
    padding: 1.1rem;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .cart-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(21,101,192,0.12);
  }
  .cart-btn {
    background: #1565C0;
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 0.6rem 0.95rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.86rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s, transform 0.12s;
  }
  .cart-btn:hover {
    background: #0C2340;
    transform: translateY(-1px);
  }
  .checkout-btn {
    background: #26A69A;
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 0.62rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s, transform 0.12s;
  }
  .checkout-btn:hover:not(:disabled) {
    background: #0C8A7E;
    transform: translateY(-1px);
  }
  .checkout-btn:disabled {
    cursor: wait;
    opacity: 0.7;
  }
  .payment-ok {
    color: #0C8A7E;
    font-weight: 600;
    font-size: 0.88rem;
  }

  /* Safety item */
  .safety-item {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 0.85rem 0;
    border-bottom: 1px solid #E3F2FD;
    font-size: 0.93rem;
    line-height: 1.65;
    color: #1A2533;
  }
  .safety-item:last-child { border-bottom: none; }

  /* Table */
  table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
  th {
    background: #E3F2FD;
    color: #0C2340;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    font-size: 0.8rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 0.7rem 1rem;
    text-align: left;
  }
  td { padding: 0.7rem 1rem; border-bottom: 1px solid #E8F4FD; color: #1A2533; }
  tr:last-child td { font-weight: 600; color: #1565C0; border-bottom: none; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #D0E8F7; border-radius: 3px; }

  @keyframes bubble-rise {
    0%   { transform: translateY(0) scale(1); opacity: 0.7; }
    100% { transform: translateY(-80px) scale(0.4); opacity: 0; }
  }
  @keyframes pour-splash {
    0%   { transform: scaleX(1); opacity: 1; }
    60%  { transform: scaleX(1.15); opacity: 0.7; }
    100% { transform: scaleX(1); opacity: 1; }
  }
  @keyframes hero-float {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-8px); }
  }
  @keyframes pulse-ring {
    0%   { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(66,165,245,0.5); }
    70%  { transform: scale(1);    box-shadow: 0 0 0 12px rgba(66,165,245,0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(66,165,245,0); }
  }
`;

/* ─── useReveal hook ─────────────────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─── Navbar ─────────────────────────────────────────────────────────────── */
function Navbar({ cartCount = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navItems = [
    { label: "Ingredients", href: "#ingredients" },
    { label: "Simulator", href: "#simulator" },
    { label: "Formula", href: "#formula" },
    { label: "Safety", href: "#safety" },
    { label: "Add to Cart", href: "#cart", isCart: true },
  ];

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? "rgba(240,249,255,0.92)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    borderBottom: scrolled ? "1px solid #D0E8F7" : "none",
    transition: "all 0.3s ease",
    padding: "0 2rem",
  };

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1080, margin: "0 auto", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: C.blue, letterSpacing: "-0.02em" }}>
          Sanitize<span style={{ color: C.mint }}>Lab</span>
        </span>
        <div style={{ display: "flex", gap: "1.75rem" }}>
          {navItems.map(item => (
            <a
              key={item.label}
              className={item.isCart ? "nav-link nav-link--cart" : "nav-link"}
              href={item.href}
            >
              {item.label}
              {item.isCart && <span className="cart-count">{cartCount}</span>}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: `radial-gradient(ellipse 80% 70% at 50% 10%, #BBDEFB 0%, #E3F2FD 40%, #F0F9FF 100%)`,
      padding: "6rem 2rem 4rem",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative blobs */}
      <div style={{ position: "absolute", top: 80, left: "8%", width: 220, height: 220, borderRadius: "50%", background: "rgba(66,165,245,0.08)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 60, right: "6%", width: 160, height: 160, borderRadius: "50%", background: "rgba(38,166,154,0.1)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 640, position: "relative" }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "#fff", border: "1px solid #B3D9F7", borderRadius: 100,
          padding: "0.35rem 1rem", marginBottom: "1.75rem",
          fontSize: "0.78rem", fontWeight: 500, color: C.blue,
          boxShadow: "0 2px 12px rgba(21,101,192,0.08)",
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.mint, animation: "pulse-ring 2s infinite", display: "inline-block" }} />
          WHO-Inspired Formulation
        </div>

        {/* Beaker graphic */}
        <div style={{ animation: "hero-float 4s ease-in-out infinite", marginBottom: "1.5rem" }}>
          <BeakerGraphic size={90} fillPct={0.72} color="#42A5F5" />
        </div>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
          color: C.navy, lineHeight: 1.12, marginBottom: "1rem",
          letterSpacing: "-0.03em",
        }}>
          Build Your Own<br />
          <span style={{ color: C.blue }}>Hand Sanitizer</span>
        </h1>

        <p style={{ fontSize: "1.05rem", color: C.muted, lineHeight: 1.75, marginBottom: "2.25rem", fontWeight: 300 }}>
          A step-by-step, science-backed guide to mixing a 75 ml batch using only 4 ingredients — following the WHO's recommended formulation.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => document.getElementById("simulator").scrollIntoView({ behavior: "smooth" })}
            style={{
              background: C.blue, color: "#fff", border: "none",
              borderRadius: 12, padding: "0.85rem 2rem", fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.97rem", fontWeight: 500, cursor: "pointer",
              boxShadow: "0 4px 16px rgba(21,101,192,0.3)",
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={e => { e.target.style.background = C.navy; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.background = C.blue; e.target.style.transform = "translateY(0)"; }}
          >
            Start Mixing →
          </button>
          <a
            href="#ingredients"
            style={{
              background: "transparent", color: C.blue, border: "1.5px solid #B3D9F7",
              borderRadius: 12, padding: "0.85rem 2rem", fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.97rem", fontWeight: 500, textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => e.target.style.background = "#E3F2FD"}
            onMouseLeave={e => e.target.style.background = "transparent"}
          >
            View Ingredients
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Small beaker SVG used in Hero ─────────────────────────────────────── */
function BeakerGraphic({ size = 80, fillPct = 0.6, color = "#42A5F5" }) {
  const h = size * 1.6;
  const bodyH = h * 0.7;
  const bodyY = h * 0.15;
  const fillH = bodyH * fillPct;
  const fillY = bodyY + bodyH - fillH;

  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} style={{ display: "inline-block" }}>
      <defs>
        <clipPath id="hero-clip">
          <rect x={size * 0.1} y={bodyY} width={size * 0.8} height={bodyH} rx={4} />
        </clipPath>
      </defs>
      <rect x={size * 0.1} y={fillY} width={size * 0.8} height={fillH} clipPath="url(#hero-clip)" fill={color} opacity={0.35} rx={4} />
      <rect x={size * 0.1} y={bodyY} width={size * 0.8} height={bodyH} rx={4} fill="none" stroke={color} strokeWidth={2} />
      <path d={`M${size * 0.78} ${bodyY} Q${size * 0.88} ${bodyY * 0.6} ${size * 0.92} ${bodyY * 0.3}`} stroke={color} strokeWidth={2} fill="none" />
    </svg>
  );
}

/* ─── Ingredients ────────────────────────────────────────────────────────── */
const INGREDIENTS_DATA = [
  { emoji: "🧪", name: "Ethanol (96%)", qty: "60 ml", pct: "80%", color: "#1565C0", bg: "#E3F2FD", desc: "The core antimicrobial agent. Kills bacteria, viruses, and fungi by denaturing proteins on contact." },
  { emoji: "💧", name: "Glycerol (98%)", qty: "3 ml", pct: "4%", color: "#26A69A", bg: "#E0F2F1", desc: "A humectant that keeps the skin from drying out after repeated application." },
  { emoji: "⚗️", name: "Hydrogen Peroxide", qty: "3 drops", pct: "<1%", color: "#F57C00", bg: "#FFF3E0", desc: "Inactivates residual bacterial spores in the mixture. Not a preservative." },
  { emoji: "🌊", name: "Distilled Water", qty: "15 ml", pct: "20%", color: "#0288D1", bg: "#E1F5FE", desc: "Dilutes the ethanol to the optimal working concentration for efficacy." },
];

function Ingredients() {
  const ref = useReveal();
  return (
    <section id="ingredients" style={{ padding: "5rem 2rem", maxWidth: 1080, margin: "0 auto" }}>
      <div ref={ref} className="reveal">
        <SectionLabel>Ingredients</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.navy, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          What you'll need
        </h2>
        <p style={{ color: C.muted, fontSize: "0.97rem", marginBottom: "2.5rem", maxWidth: 480, lineHeight: 1.7 }}>
          Four simple ingredients, precisely measured for a 75 ml batch.
        </p>
        <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {INGREDIENTS_DATA.map(ing => (
            <div key={ing.name} className="ing-card reveal visible">
              <div style={{ width: 48, height: 48, borderRadius: 14, background: ing.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: "1rem" }}>
                {ing.emoji}
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: C.navy, marginBottom: 4 }}>{ing.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: "0.65rem" }}>
                <span style={{ fontSize: "1.4rem", fontWeight: 700, color: ing.color }}>{ing.qty}</span>
                <span style={{ fontSize: "0.78rem", color: C.muted, background: ing.bg, padding: "2px 8px", borderRadius: 100 }}>{ing.pct}</span>
              </div>
              <p style={{ fontSize: "0.83rem", color: C.muted, lineHeight: 1.65 }}>{ing.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Mixing Simulator ───────────────────────────────────────────────────── */
const SIM_INGREDIENTS = [
  { key: "ethanol",  label: "Ethanol",            qty: "60 ml", ml: 60,   dot: "#1565C0" },
  { key: "glycerol", label: "Glycerol",            qty: "3 ml",  ml: 3,    dot: "#26A69A" },
  { key: "h2o2",     label: "Hydrogen Peroxide",   qty: "3 drops", ml: 0.15, dot: "#F57C00" },
  { key: "water",    label: "Distilled Water",     qty: "15 ml", ml: 15,   dot: "#0288D1" },
];
const TOTAL = 75;

// Beaker SVG component
function Beaker({ volume, isReady }) {
  const BW = 120, BH = 200;
  const bodyX = 20, bodyY = 30, bodyW = 80, bodyH = 150;
  const pct = Math.min(volume / TOTAL, 1);
  const fillH = Math.round(pct * bodyH);
  const fillY = bodyY + bodyH - fillH;
  const liquidColor = isReady ? "#1DE9B6" : "#42A5F5";

  return (
    <svg width={BW} height={BH} viewBox={`0 0 ${BW} ${BH}`} style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <clipPath id="beaker-body">
          <rect x={bodyX} y={bodyY} width={bodyW} height={bodyH} rx={6} />
        </clipPath>
      </defs>

      {/* Liquid fill */}
      <rect
        x={bodyX} y={fillY} width={bodyW} height={fillH}
        clipPath="url(#beaker-body)"
        fill={liquidColor}
        opacity={0.55}
        style={{ transition: "y 0.7s ease, height 0.7s ease, fill 0.9s ease" }}
      />

      {/* Graduation marks */}
      {[25, 50, 75].map((ml, i) => {
        const lineY = bodyY + bodyH - (ml / TOTAL) * bodyH;
        return (
          <g key={ml}>
            <line x1={bodyX} y1={lineY} x2={bodyX + 14} y2={lineY} stroke="#B3D9F7" strokeWidth={1} />
            <text x={bodyX + 17} y={lineY + 4} fontSize={8} fill="#5A7390">{ml}</text>
          </g>
        );
      })}

      {/* Beaker outline */}
      <rect x={bodyX} y={bodyY} width={bodyW} height={bodyH} rx={6} fill="none" stroke={liquidColor} strokeWidth={2} style={{ transition: "stroke 0.9s ease" }} />

      {/* Spout */}
      <path d={`M${bodyX + bodyW - 5} ${bodyY} Q${bodyX + bodyW + 10} ${bodyY - 8} ${bodyX + bodyW + 15} ${bodyY - 16}`}
        stroke="#B3D9F7" strokeWidth={2} fill="none" />

      {/* Bubbles when ready */}
      {isReady && [40, 60, 50].map((cx, i) => (
        <circle key={i} cx={cx} cy={fillY + fillH * 0.3 + i * 10} r={3 - i * 0.5}
          fill={liquidColor} opacity={0.6}
          style={{ animation: `bubble-rise ${1.2 + i * 0.4}s ease-in ${i * 0.3}s infinite` }}
        />
      ))}

      {/* Volume text */}
      <text x={BW / 2} y={BH - 6} textAnchor="middle" fontSize={9} fill="#5A7390" fontFamily="'DM Sans', sans-serif">
        {volume.toFixed(1)} / {TOTAL} ml
      </text>
    </svg>
  );
}

function Simulator() {
  const [added, setAdded] = useState({});
  const ref = useReveal();

  const volume = SIM_INGREDIENTS.reduce((s, i) => s + (added[i.key] ? i.ml : 0), 0);
  const pct = Math.min(Math.round((volume / TOTAL) * 100), 100);
  const isReady = pct >= 100;

  function addIng(key) {
    if (added[key]) return;
    setAdded(prev => ({ ...prev, [key]: true }));
  }

  function reset() { setAdded({}); }

  return (
    <section id="simulator" style={{ padding: "5rem 2rem", background: "#EBF5FF" }}>
      <div ref={ref} className="reveal" style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel>Simulator</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.navy, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          Interactive mixing simulator
        </h2>
        <p style={{ color: C.muted, fontSize: "0.97rem", marginBottom: "2.5rem", lineHeight: 1.7 }}>
          Click each ingredient to add it to the beaker and watch your sanitizer come together.
        </p>

        <div style={{ display: "flex", gap: "2.5rem", alignItems: "flex-start", flexWrap: "wrap" }}>

          {/* Beaker */}
          <div style={{ flex: "0 0 160px", textAlign: "center" }}>
            <Beaker volume={volume} isReady={isReady} />
            <div style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: C.muted }}>
              {isReady
                ? <span style={{ color: C.mint, fontWeight: 600 }}>Complete ✓</span>
                : `${pct}% complete`}
            </div>
          </div>

          {/* Controls */}
          <div style={{ flex: 1, minWidth: 260 }}>
            {/* Progress bar */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: C.muted, marginBottom: 6 }}>
                <span>Mixture progress</span><span>{pct}%</span>
              </div>
              <div style={{ background: "#D0E8F7", borderRadius: 100, height: 8, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 100,
                  background: isReady ? C.mint : C.blue,
                  width: `${pct}%`,
                  transition: "width 0.6s ease, background 0.8s ease",
                }} />
              </div>
            </div>

            {/* Ingredient buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {SIM_INGREDIENTS.map(ing => (
                <button
                  key={ing.key}
                  className="pour-btn"
                  disabled={!!added[ing.key]}
                  onClick={() => addIng(ing.key)}
                  style={added[ing.key] ? { background: "#F0F9FF", borderColor: "#B3D9F7" } : {}}
                >
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: added[ing.key] ? "#A5D6A7" : ing.dot, flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>Add {ing.label}</span>
                  <span style={{ fontSize: "0.82rem", color: C.muted, fontWeight: 400 }}>{ing.qty}</span>
                  {added[ing.key] && <span style={{ fontSize: "0.78rem", color: "#43A047", fontWeight: 600 }}>Added ✓</span>}
                </button>
              ))}
            </div>

            {/* Ready badge */}
            {isReady && (
              <div style={{
                marginTop: "1.25rem", background: "#E0F2F1", border: "1px solid #80CBC4",
                borderRadius: 12, padding: "0.85rem 1.1rem",
                display: "flex", alignItems: "center", gap: 10,
                animation: "hero-float 0s", // reset
              }}>
                <span style={{ fontSize: 20 }}>✅</span>
                <div>
                  <div style={{ fontWeight: 600, color: "#00695C", fontSize: "0.92rem" }}>Sanitizer Ready!</div>
                  <div style={{ fontSize: "0.78rem", color: "#26A69A" }}>75 ml batch — WHO formulation complete.</div>
                </div>
              </div>
            )}

            {/* Reset */}
            <button
              onClick={reset}
              style={{
                marginTop: "1rem", background: "none", border: "1px solid #D0E8F7",
                borderRadius: 10, padding: "0.5rem 1.1rem", fontSize: "0.82rem",
                color: C.muted, cursor: "pointer", transition: "border-color 0.15s, color 0.15s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "#42A5F5"; e.target.style.color = C.blue; }}
              onMouseLeave={e => { e.target.style.borderColor = "#D0E8F7"; e.target.style.color = C.muted; }}
            >
              ↺ Reset beaker
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Video Section ──────────────────────────────────────────────────────── */
function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const ref = useReveal();

  return (
    <section id="video" style={{ padding: "5rem 2rem", maxWidth: 1080, margin: "0 auto" }}>
      <div ref={ref} className="reveal">
        <SectionLabel>Watch</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.navy, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          See it in action
        </h2>
        <p style={{ color: C.muted, fontSize: "0.97rem", marginBottom: "2rem", lineHeight: 1.7 }}>
          A step-by-step production walkthrough of the WHO hand sanitizer formula.
        </p>

        <div
          onClick={() => !playing && setPlaying(true)}
          style={{
            position: "relative",
            borderRadius: 20,
            overflow: "hidden",
            aspectRatio: "16 / 9",
            background: "#0C2340",
            cursor: playing ? "default" : "pointer",
            boxShadow: "0 20px 60px rgba(12,35,64,0.18)",
          }}
        >
          {playing ? (
            <iframe
              width="100%" height="100%"
              src="https://www.youtube.com/embed/IisgnbMfKvI?autoplay=1"
              title="WHO hand sanitizer walkthrough"
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ border: "none", display: "block" }}
            />
          ) : (
            <>
              {/* Thumbnail placeholder */}
              <div style={{
                width: "100%", height: "100%",
                background: "linear-gradient(135deg, #0C2340 0%, #1565C0 60%, #0288D1 100%)",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.75rem",
              }}>
                <BeakerGraphic size={60} fillPct={0.8} color="#fff" />
                <div style={{ color: "#B3D9F7", fontSize: "0.88rem", fontWeight: 300 }}>WHO Hand Sanitizer — Production Guide</div>
              </div>
              {/* Play overlay */}
              <div style={{
                position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(12,35,64,0.3)", transition: "background 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(12,35,64,0.5)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(12,35,64,0.3)"}
              >
                <div style={{
                  width: 68, height: 68, borderRadius: "50%",
                  background: "rgba(255,255,255,0.92)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
                  transition: "transform 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >
                  <svg width={22} height={22} viewBox="0 0 24 24" fill={C.blue}>
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Formula Table ──────────────────────────────────────────────────────── */
function FormulaTable() {
  const ref = useReveal();
  const rows = [
    ["Ethanol (96%)",           "60 ml",      "80%",  "Antimicrobial", "Rs 60.00"],
    ["Glycerol (98%)",          "3 ml",       "4%",   "Skin conditioning", "Rs 8.00"],
    ["Hydrogen Peroxide (3%)",  "3 drops",    "<1%",  "Spore inactivation", "Rs 2.00"],
    ["Distilled Water",         "15 ml",      "20%",  "Diluent / concentration control", "Rs 5.00"],
    ["Total",                   "75 ml",      "100%", "—", "Rs 75.00"],
  ];

  return (
    <section id="formula" style={{ padding: "5rem 2rem", background: "#EBF5FF" }}>
      <div ref={ref} className="reveal" style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel>Formula</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.navy, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          Complete formula summary
        </h2>
        <p style={{ color: C.muted, fontSize: "0.97rem", marginBottom: "2rem", lineHeight: 1.7 }}>
          Quantities and estimated ingredient costs for a single 75 ml batch.
        </p>
        <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #D0E8F7", background: "#fff" }}>
          <table>
            <thead>
              <tr><th>Ingredient</th><th>Quantity</th><th>% of total</th><th>Role</th><th>Cost</th></tr>
            </thead>
            <tbody>
              {rows.map(([ing, qty, pct, role, cost]) => (
                <tr key={ing}><td>{ing}</td><td>{qty}</td><td>{pct}</td><td>{role}</td><td>{cost}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ─── Add To Cart ───────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: "single-bottle",
    name: "SanitizeLab Bottle (75 ml)",
    details: "Single ready-mix bottle using the WHO formulation.",
    price: 75,
  },
  {
    id: "starter-pack",
    name: "Starter Pack (3 x 75 ml)",
    details: "Bundle for family use with extra safety labels.",
    price: 225,
  },
  {
    id: "lab-kit",
    name: "Lab Refill Kit (10 batches)",
    details: "Ingredient set and measuring guide for repeat prep.",
    price: 750,
  },
];

function CartSection({ cartCount, cartTotal, paymentStatus, onAddToCart, onProceedToPayment }) {
  const ref = useReveal();

  return (
    <section id="cart" style={{ padding: "5rem 2rem", maxWidth: 1080, margin: "0 auto" }}>
      <div ref={ref} className="reveal">
        <SectionLabel>Add to Cart</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.navy, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          Buy your sanitizer kit
        </h2>
        <p style={{ color: C.muted, fontSize: "0.97rem", marginBottom: "2rem", lineHeight: 1.7 }}>
          Pick a pack and add it to cart. Your summary updates instantly.
        </p>

        <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14, marginBottom: "1rem" }}>
          {PRODUCTS.map(product => (
            <article key={product.id} className="cart-card reveal visible">
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", color: C.navy, marginBottom: "0.35rem" }}>{product.name}</div>
              <div style={{ color: C.muted, fontSize: "0.84rem", lineHeight: 1.65, marginBottom: "0.9rem" }}>{product.details}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span style={{ color: C.blue, fontWeight: 700, fontSize: "1.1rem" }}>Rs {product.price.toFixed(2)}</span>
                <button className="cart-btn" onClick={() => onAddToCart(product)}>Add to cart</button>
              </div>
            </article>
          ))}
        </div>

        <div style={{
          background: "#EAF5FF",
          border: "1px solid #C7E3F8",
          borderRadius: 14,
          padding: "0.9rem 1rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 10,
          color: C.navy,
        }}>
          <span style={{ fontSize: "0.9rem", color: C.muted }}>Items in cart: <strong style={{ color: C.blue }}>{cartCount}</strong></span>
          <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>Estimated total: Rs {cartTotal.toFixed(2)}</span>
          {cartCount > 0 && paymentStatus !== "success" && (
            <button
              className="checkout-btn"
              onClick={onProceedToPayment}
              disabled={paymentStatus === "processing"}
            >
              {paymentStatus === "processing" ? "Processing payment..." : "Proceed to payment"}
            </button>
          )}
          {paymentStatus === "success" && (
            <span className="payment-ok">Payment successful! Order confirmed.</span>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Safety ─────────────────────────────────────────────────────────────── */
const SAFETY_TIPS = [
  { icon: "💨", text: "Mix only in a well-ventilated space. Ethanol vapour is flammable and harmful to inhale in high concentrations." },
  { icon: "🔥", text: "Keep all materials away from open flames, sparks, and heat sources during mixing and storage." },
  { icon: "🥽", text: "Wear gloves and eye protection when handling hydrogen peroxide concentrate." },
  { icon: "🏷️", text: "Store in clearly labelled, sealed containers. Never use food or beverage containers." },
  { icon: "🚫", text: "For external use only. Keep out of reach of children and avoid contact with eyes and mucous membranes." },
];

function Safety() {
  const ref = useReveal();
  return (
    <section id="safety" style={{ padding: "5rem 2rem", maxWidth: 1080, margin: "0 auto" }}>
      <div ref={ref} className="reveal">
        <SectionLabel>Safety</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.navy, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          Safety guidelines
        </h2>
        <p style={{ color: C.muted, fontSize: "0.97rem", marginBottom: "2rem", lineHeight: 1.7 }}>
          Follow these precautions every time you prepare a batch.
        </p>
        <div style={{ background: "#fff", border: "1px solid #D0E8F7", borderRadius: 16, padding: "0.5rem 1.5rem" }}>
          {SAFETY_TIPS.map(({ icon, text }) => (
            <div key={text} className="safety-item">
              <span style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }}>{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background: C.navy, color: "#B3D9F7",
      padding: "2.5rem 2rem", textAlign: "center",
    }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.3rem", color: "#fff", marginBottom: "0.35rem", letterSpacing: "-0.02em" }}>
        Sanitize<span style={{ color: C.mint }}>Lab</span>
      </div>
      <div style={{ fontSize: "0.85rem", marginBottom: "0.4rem" }}>
        Made by <span style={{ color: "#fff", fontWeight: 600 }}> Ashish | Aditya | Vikas </span>
      </div>
      <div style={{ fontSize: "0.78rem", opacity: 0.55 }}>
        © 2026 SanitizeLab · Educational purposes only · Not a substitute for professional medical advice
      </div>
    </footer>
  );
}

/* ─── Utility: section label ─────────────────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <div style={{
      display: "inline-block",
      fontSize: "0.72rem", fontWeight: 600,
      letterSpacing: "0.1em", textTransform: "uppercase",
      color: C.blue, background: "#E3F2FD",
      borderRadius: 100, padding: "4px 12px",
      marginBottom: "0.75rem",
    }}>
      {children}
    </div>
  );
}

/* ─── App root ───────────────────────────────────────────────────────────── */
export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [paymentStatus, setPaymentStatus] = useState("idle");

  // Inject global CSS once
  useEffect(() => {
    const tag = document.createElement("style");
    tag.textContent = GLOBAL_CSS;
    document.head.appendChild(tag);
    return () => document.head.removeChild(tag);
  }, []);

  function handleAddToCart(product) {
    setCartItems(prev => [...prev, product]);
    if (paymentStatus === "success") {
      setPaymentStatus("idle");
    }
  }

  function handleProceedToPayment() {
    if (!cartItems.length || paymentStatus === "processing") return;
    setPaymentStatus("processing");
    window.setTimeout(() => {
      setPaymentStatus("success");
      setCartItems([]);
    }, 1200);
  }

  const cartCount = cartItems.length;
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Hero />
      <Ingredients />
      <Simulator />
      <VideoSection />
      <FormulaTable />
      <CartSection
        cartCount={cartCount}
        cartTotal={cartTotal}
        paymentStatus={paymentStatus}
        onAddToCart={handleAddToCart}
        onProceedToPayment={handleProceedToPayment}
      />
      <Safety />
      <Footer />
    </>
  );
}
