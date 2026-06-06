"use client";

import { useState } from "react";
import { PAF_FONTS, PAF_VARS, PAF_COMMON_CSS } from "./pafShared";

const professionals = [
  {
    name: "Craig Tley",
    title: "CEO Tennis Australia &",
    subtitle: "Australian Open",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Stephen Farrow",
    title: "Director - Tournament, Players &",
    subtitle: "International Relations",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Cameron Pearson",
    title: "Asset Major Events",
    subtitle: "Tennis Australia",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
  },
];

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

const SECTION_CSS = `
  .paf-professionals-section {
    padding: 44px 40px 40px;
    border-bottom: 1px solid var(--paf-border);
  }

  .paf-professionals-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .paf-professional-card {
    cursor: pointer;
    transition: transform 0.2s;
  }
  .paf-professional-card:hover { transform: translateY(-3px); }

  .paf-pro-image-wrap {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 12px;
    background: #e0dcd8;
  }
  .paf-pro-image-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.4s ease;
  }
  .paf-professional-card:hover .paf-pro-image-wrap img { transform: scale(1.04); }

  .paf-pro-name {
    font-family: 'Libre Baskerville', serif;
    font-size: 14px;
    font-weight: 700;
    color: var(--paf-navy);
    margin: 0 0 3px 0;
  }
  .paf-pro-title {
    font-size: 12px;
    color: var(--paf-text-muted);
    margin: 0;
    line-height: 1.5;
  }
`;

export default function ProfessionalsSection() {
  const [hoveredPro, setHoveredPro] = useState<number | null>(null);

  return (
    <>
      <style>{`
        @import url('${PAF_FONTS}');
        ${PAF_VARS}
        ${PAF_COMMON_CSS}
        ${SECTION_CSS}
      `}</style>

      <div className="paf-wrapper">
        <section className="paf-professionals-section">
          <div className="paf-section-header">
            <div className="paf-section-header-left">
              <div style={{ marginBottom: 6 }}>
                <h2>Meet our professionals</h2>
                <GreenDot />
              </div>
              <p>Lorem Ipsum has been the industry's standard dummy text, it has ever since the 1500s.</p>
            </div>
            <a href="/register" className="paf-view-btn">View All</a>
          </div>

          <div className="paf-professionals-grid">
            {professionals.map((pro, i) => (
              <div
                key={i}
                className="paf-professional-card"
                onMouseEnter={() => setHoveredPro(i)}
                onMouseLeave={() => setHoveredPro(null)}
              >
                <div className="paf-pro-image-wrap">
                  <img src={pro.image} alt={pro.name} />
                </div>
                <p className="paf-pro-name">{pro.name}</p>
                <p className="paf-pro-title">{pro.title}<br />{pro.subtitle}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}