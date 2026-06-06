import React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ProgramCard {
  title: string;
  subtitle: string;
  image: string;
}

interface ConnectivityItem {
  name: string;
  distance: string;
}

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------
const programs: ProgramCard[] = [
  {
    title: "Academy",
    subtitle: "Live and train with us",
    image: "https://images.unsplash.com/photo-1545809074-59472b3f5ecc?w=600&q=80",
  },
  {
    title: "Camps",
    subtitle: "Train like a champion",
    image: "https://images.unsplash.com/photo-1526232373133-0de1de8feef2?w=600&q=80",
  },
  {
    title: "Performance",
    subtitle: "Elevate your game with us",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80",
  },
];

// Ticker: cycle through ADOPT (outline) · NURTURE (solid) · DELIVER (outline) …
// We define each word's style variant explicitly
const marqueeItems: { word: string; variant: "outline" | "solid" }[] = [
  { word: "ADOPT",   variant: "outline" },
  { word: "NURTURE", variant: "solid"   },
  { word: "DELIVER", variant: "outline" },
];

const connectivity: ConnectivityItem[] = [
  { name: "Hunter Valley Golf And Country Club", distance: "220m" },
  { name: "Rydges Resort Hunter Valley",         distance: "550m" },
  { name: "Cessnock Airport",                    distance: "17km" },
  { name: "Cessnock CBD",                        distance: "7km"  },
  { name: "Nulkaba Public School",               distance: "4.8km"},
  { name: "Cessnock Hospital",                   distance: "7.3km"},
  { name: "Mcdonalds, KFC, Oporto",              distance: "7km"  },
];

// ---------------------------------------------------------------------------
// SVG icon: flag at top of pole, semicircle base at bottom of pole
// Layout (y-axis): flag tip=1, flag bottom=5, pole runs 1→12, semicircle at y=12
// ---------------------------------------------------------------------------
function LocationFlagIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* vertical pole — runs from top (y=1) to bottom (y=12) */}
      <line
        x1="5" y1="1" x2="5" y2="12"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* flag — flies right from top of pole */}
      <path
        d="M5 1 L12 3.5 L5 6 Z"
        fill="rgba(255,255,255,0.9)"
      />
      {/* semicircle base — open arc below the pole foot */}
      <path
        d="M2 12 A3 3 0 0 0 8 12"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function ProgramCard({ card }: { card: ProgramCard }) {
  return (
    <div className="program-card">
      <img src={card.image} alt={card.title} className="program-card__img" />
      <div className="program-card__overlay">
        <h3 className="program-card__title">{card.title}</h3>
        <p className="program-card__subtitle">{card.subtitle}</p>
      </div>
    </div>
  );
}

function MarqueeStrip() {
  // Triple-repeat for seamless loop
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <span className={`marquee-word marquee-word--${item.variant}`}>
              {item.word}
            </span>
            <span className="marquee-dot">·</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function ConnectivityRow({ item }: { item: ConnectivityItem }) {
  return (
    <div className="conn-row">
      <LocationFlagIcon />
      <span className="conn-name">{item.name}</span>
      <span className="conn-dots" aria-hidden="true" />
      <span className="conn-dist">{item.distance}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function ProgramsSection() {
  return (
    <>
      <style>{`
        /* ── Reset ── */
        .ps-root *, .ps-root *::before, .ps-root *::after {
          box-sizing: border-box; margin: 0; padding: 0;
        }

        .ps-root {
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          color: #1a1a1a;
          background: #fff;
          overflow-x: hidden;
        }

        /* ─── Programs header ─── */
        .ps-programs {
          padding: 4rem 4rem 4.5rem;
          margin: 0 auto;
        }

        .ps-programs__top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 32px;
        }

        .ps-programs__left { flex: 1; max-width: 520px; }

        /* Title with green dot */
        .ps-programs__heading-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .ps-programs__heading {
          font-size: 2rem;
          font-weight: 900;
          line-height: 1.15;
          letter-spacing: -0.01em;
        }

        .programs-title-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #7ab800;
          display: inline-block;
          margin-left: 3px;
          margin-bottom: 16px;
          flex-shrink: 0;
        }

        .ps-programs__body {
          font-size: 0.875rem;
          color: #555;
          line-height: 1.6;
        }

        /* ── Register Now button — pill, outlined with dark border ── */
        .glimpse-register-btn {
          display: inline-block;
          background: #7ab800;
          color: #fff;
          border: none;
          border-radius: 50px;
          padding: 0.55rem 1.5rem;
          font-family: 'Barlow', sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.2s, transform 0.15s;
          flex-shrink: 0;
        }
        .glimpse-register-btn:hover {
          background: #6aa300;
          transform: translateY(-1px);
        }

        /* ── Program cards ── */
        .ps-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        @media (max-width: 640px) {
          .ps-cards { grid-template-columns: 1fr; }
          .ps-programs__top { flex-direction: column; }
        }

        .program-card {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          aspect-ratio: 3 / 4;
          cursor: pointer;
        }
        .program-card__img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.4s ease;
        }
        .program-card:hover .program-card__img { transform: scale(1.04); }
        .program-card__overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 45%, rgba(0,0,0,0.72) 100%);
          display: flex; flex-direction: column;
          justify-content: flex-end;
          padding: 18px 16px;
        }
        .program-card__title {
          color: #fff; font-size: 1.1rem; font-weight: 700; margin-bottom: 2px;
        }
        .program-card__subtitle { color: rgba(255,255,255,0.82); font-size: 0.75rem; }

        /* ─── Marquee strip ─── */
        .marquee-wrap {
          padding: 24px 0;
          overflow: hidden;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
          margin-top: 40px;
          background: #fff;
        }

        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }

        .marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: marquee-scroll 16s linear infinite;
        }

        /* shared word style */
        .marquee-word {
          font-size: 1.55rem;
          font-weight: 900;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 0 20px;
          white-space: nowrap;
        }

        /* ADOPT, DELIVER — thin olive outline only */
        .marquee-word--outline {
          color: transparent;
          -webkit-text-stroke: 1px #7a9a3a;
        }

        /* NURTURE — solid olive fill */
        .marquee-word--solid {
          color: #7a9a3a;
          -webkit-text-stroke: 0;
        }

        /* separator — small filled circle, olive green */
        .marquee-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #7a9a3a;
          vertical-align: middle;
          margin: 0 6px;
          flex-shrink: 0;
        }

        /* ─── Academy launch ─── */
        .ps-launch {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          min-height: 360px;
        }
        @media (max-width: 720px) {
          .ps-launch { grid-template-columns: 1fr; }
          .ps-launch__photo { min-height: 220px; }
        }

        /* Left panel — dark blue-to-green diagonal gradient */
        .ps-launch__info {
          background: linear-gradient(135deg, #0d1f3c 0%, #1a3a2a 60%, #2d5a35 100%);
          padding: 40px 36px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .ps-launch__tag {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.55);
        }

        .ps-launch__name {
          font-size: 1.5rem;
          font-weight: 800;
          color: #fff;
          line-height: 1.25;
        }

        .ps-launch__conn-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: rgba(255,255,255,0.75);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-top: 4px;
        }

        /* connectivity list */
        .ps-connectivity { display: flex; flex-direction: column; gap: 11px; }

        .conn-row { display: flex; align-items: center; gap: 8px; }

        .conn-name {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.95);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex: 1;
        }

        .conn-dots {
          flex: 1;
          border-bottom: 1px dotted rgba(255,255,255,0.4);
          min-width: 20px;
          max-width: 72px;
          margin-bottom: 2px;
        }

        .conn-dist {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.9);
          font-weight: 600;
          white-space: nowrap;
        }

        /* Right panel — photo */
        .ps-launch__photo { position: relative; overflow: hidden; }
        .ps-launch__photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
      `}</style>

      <section className="ps-root">

        {/* ── Programs header + cards ── */}
        <div className="ps-programs">
          <div className="ps-programs__top">
            <div className="ps-programs__left">
              <div className="ps-programs__heading-wrap">
                <h2 className="ps-programs__heading">Programs</h2>
            <span className="programs-title-dot" />
              </div>
              <p className="ps-programs__body">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of type
                and scrambled it to make a type specimen book.
              </p>
            </div>
          <a href="/register" className="glimpse-register-btn">Register Now</a>
          </div>

          <div className="ps-cards">
            {programs.map((card) => (
              <ProgramCard key={card.title} card={card} />
            ))}
          </div>
        </div>

        {/* ── Marquee ── */}
        <MarqueeStrip />

        {/* ── Academy launch ── */}
        <div className="ps-launch">
          <div className="ps-launch__info">
            <p className="ps-launch__tag">Launching</p>
            <h2 className="ps-launch__name">
              Signature Slam Academy<br />Hunter Valley
            </h2>
            <p className="ps-launch__conn-label">SSA Connectivity</p>
            <div className="ps-connectivity">
              {connectivity.map((item) => (
                <ConnectivityRow key={item.name} item={item} />
              ))}
            </div>
          </div>

          <div className="ps-launch__photo">
            <img
              src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1200&q=80"
              alt="Hunter Valley aerial view"
            />
          </div>
        </div>

      </section>
    </>
  );
}