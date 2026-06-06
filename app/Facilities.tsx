"use client";

import { useState } from "react";
import { PAF_FONTS, PAF_VARS, PAF_COMMON_CSS } from "./pafShared";

// ── Shared sub-components ────────────────────────────────────────────────────

function GreenDot() {
  return (
    <span
      style={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: "#7ab800",
        display: "inline-block",
        marginLeft: 3,
        marginBottom: 16,
        flexShrink: 0,
        verticalAlign: "super",
      }}
    />
  );
}

function PlayIcon({ size = 30 }: { size?: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.25)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 3,
        cursor: "pointer",
      }}
    >
      <svg width={size * 0.4} height={size * 0.45} viewBox="0 0 14 16" fill="none">
        <path d="M1 1L13 8L1 15V1Z" fill="white" />
      </svg>
    </div>
  );
}

interface FacilityTileProps {
  name: string;
  tags: string[];
  description: string;
  image: string;
  dark?: boolean;
}

function FacilityTile({ name, tags, description, image, dark = true }: FacilityTileProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`paf-facility-tile${dark ? "" : " paf-tile-light"}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="paf-tile-img-wrap">
        <img
          src={image}
          alt={name}
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
        />
        <PlayIcon size={28} />
      </div>
      <div className="paf-tile-body">
        <h3 className="paf-tile-name">{name}</h3>
        <div className="paf-tile-tags">
          {tags.map((t) => (
            <span key={t} className="paf-tile-tag">{t}</span>
          ))}
        </div>
        <p className="paf-tile-desc">{description}</p>
      </div>
    </div>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const SECTION_CSS = `
  .paf-facilities-section {
    padding: 44px 0 40px;
  }

  .paf-facilities-header {
    padding: 0 40px;
    margin-bottom: 24px;
  }

  /* ── GRADIENT BAND ── */
  .paf-band-outer {
    position: relative;
    min-height: 720px;
  }

  .paf-gradient-band {
    position: absolute;
    left: 0;
    right: 0;
    top: 40px;
    height: 680px;
    background: linear-gradient(to right, #1a2e4a 0%, #3d6e1a 55%, #7ab800 100%);
    z-index: 0;
    overflow: hidden;
  }

  .paf-band-watermark {
    position: absolute;
    right: -145px;
    top: 50%;
    transform: translateY(-50%);
    width: 580px;
    height: 580px;
    opacity: 0.08;
    pointer-events: none;
  }

    /* ── TILES GRID ──
      5-column grid:
      Top row:    cols 1–2 and 3–4 (left-aligned, col 5 empty)
      Bottom row: cols 2–3 and 4–5 (midpoints align with gap between top tiles)
    */
    .paf-tiles-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      grid-template-rows: auto auto;
      padding: 0 80px;
      column-gap: 16px;
      row-gap: 0;
    }

    .paf-tile-top-left  { grid-column: 1 / 3; grid-row: 1; }
    .paf-tile-top-right { grid-column: 3 / 5; grid-row: 1; }

    .paf-tile-bot-left  { grid-column: 2 / 4; grid-row: 2; margin-top: 60px; }
    .paf-tile-bot-right { grid-column: 4 / 6; grid-row: 2; margin-top: 60px; }

    /* ── INDIVIDUAL TILE ── */
    .paf-facility-tile {
      background: transparent;
      border-radius: 6px;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .paf-facility-tile:hover { transform: translateY(-3px); }

    .paf-tile-img-wrap {
      position: relative;
      width: 75%;
      aspect-ratio: 4/3;
      overflow: hidden;
      background: #ccc;
    }
    .paf-tile-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.45s ease;
    }

    .paf-tile-body {
      padding: 14px 16px 16px;
      background: transparent;
    }

  .paf-tile-name {
    font-family: 'Libre Baskerville', serif;
    font-size: 15px;
    font-weight: 700;
    color: var(--paf-white);
    margin: 0 0 8px 0;
  }

  .paf-tile-tags {
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
    margin-bottom: 8px;
  }

  .paf-tile-tag {
    background: transparent;
    color: var(--paf-white);
    font-size: 10px;
    font-weight: 500;
    padding: 2px 10px;
    border-radius: 20px;
    letter-spacing: 0.01em;
    border: 1.5px solid rgba(255,255,255,0.6);
  }

  .paf-tile-desc {
    font-size: 11.5px;
    color: rgba(255,255,255,0.65);
    margin: 0;
    line-height: 1.55;
  }

  /* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .paf-tiles-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    padding: 0 20px;
    column-gap: 12px;
  }

  /* Reset all grid placements to a clean 2-col layout */
  .paf-tile-top-left  { grid-column: 1 / 2; grid-row: 1; }
  .paf-tile-top-right { grid-column: 2 / 3; grid-row: 1; }
  .paf-tile-bot-left  { grid-column: 1 / 2; grid-row: 2; margin-top: 24px; }
  .paf-tile-bot-right { grid-column: 2 / 3; grid-row: 2; margin-top: 24px; }

  /* Let image fill the full tile width on small screens */
  .paf-tile-img-wrap {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .paf-tiles-grid {
    grid-template-columns: 1fr;
    padding: 0 16px;
  }

  .paf-tile-top-left  { grid-column: 1; grid-row: 1; }
  .paf-tile-top-right { grid-column: 1; grid-row: 2; }
  .paf-tile-bot-left  { grid-column: 1; grid-row: 3; margin-top: 16px; }
  .paf-tile-bot-right { grid-column: 1; grid-row: 4; margin-top: 16px; }
}

  /* Light variant for bottom tiles */
  .paf-tile-light .paf-tile-name { color: var(--paf-navy); }
  .paf-tile-light .paf-tile-tag  { color: var(--paf-navy); border-color: rgba(0,0,0,0.25); }
  .paf-tile-light .paf-tile-desc { color: var(--paf-text-muted); }
`;

// ── Component ────────────────────────────────────────────────────────────────

export default function FacilitiesSection() {
  return (
    <>
      <style>{`
        @import url('${PAF_FONTS}');
        ${PAF_VARS}
        ${PAF_COMMON_CSS}
        ${SECTION_CSS}
      `}</style>

      <div className="paf-wrapper">
        <section className="paf-facilities-section">
          <div className="paf-facilities-header">
            <div className="paf-section-header" style={{ marginBottom: 0 }}>
              <div className="paf-section-header-left">
                <div style={{ marginBottom: 6 }}>
                  <h2>Facilities</h2>
                  <GreenDot />
                </div>
                <p>Lorem Ipsum has been the industry's standard dummy text, it has ever since the 1500s.</p>
              </div>
            </div>
          </div>

          <div className="paf-band-outer">
            <div className="paf-gradient-band">
              <div className="paf-band-watermark">
              <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
                {/* Cup body */}
                <path d="M20 10 H80 V55 C80 80 60 90 50 92 C40 90 20 80 20 55 Z" fill="white"/>
                {/* Left handle */}
                <path d="M20 20 C5 20 5 45 20 45" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round"/>
                {/* Right handle */}
                <path d="M80 20 C95 20 95 45 80 45" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round"/>
                {/* Stem */}
                <rect x="44" y="92" width="12" height="16" fill="white"/>
                {/* Base plate */}
                <rect x="30" y="108" width="40" height="8" rx="3" fill="white"/>
                {/* Star on cup */}
                <path d="M50 30 L52.5 37.5 H60 L54 42 L56.5 49.5 L50 45 L43.5 49.5 L46 42 L40 37.5 H47.5 Z" fill="rgba(0,0,0,0.15)"/>
              </svg>
            </div>
            </div>

            <div className="paf-tiles-grid">
              {/* Top row – left aligned */}
              <div className="paf-tile-top-left">
                <FacilityTile
                  name="Tennis"
                  tags={["9 Clay Courts", "4 Hard Courts"]}
                  description="Lorem ipsum has been the industry's standard dummy text ever since the 1500s."
                  image="/facility-1.png"
                />
              </div>
              <div className="paf-tile-top-right">
                <FacilityTile
                  name="Accommodation"
                  tags={["Hotel", "Studio Rooms"]}
                  description="Lorem ipsum has been the industry's standard dummy text ever since the 1500s."
                  image="/facility-2.png"
                />
              </div>

              {/* Bottom row – offset right so midpoints align with top gaps */}
              <div className="paf-tile-bot-left">
                <FacilityTile
                  dark={false}
                  name="Fitness"
                  tags={["Gym", "Fitness Classes"]}
                  description="Lorem ipsum has been the industry's standard dummy text ever since the 1500s."
                  image="/facility-3.png"
                />
              </div>
              <div className="paf-tile-bot-right">
                <FacilityTile
                  dark={false}
                  name="Recovery"
                  tags={["Pool", "Spa"]}
                  description="Lorem ipsum has been the industry's standard dummy text ever since the 1500s."
                  image="/facility-4.png"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}