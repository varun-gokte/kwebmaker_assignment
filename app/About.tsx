"use client";

import { useState, useEffect, useRef, RefObject } from "react";

const TABS = ["About Us", "Coaches", "Vision", "Mission"] as const;
type Tab = (typeof TABS)[number];

interface Stat {
  value: string;
  label: string;
}

const STATS: Stat[] = [
  { value: "20", label: "courts" },
  { value: "12", label: "coaches" },
  { value: "17", label: "years" },
  { value: "10", label: "clubs" },
];

// Typed hook — returns a ref for HTMLElement and a boolean inView flag
function useInView<T extends HTMLElement>(threshold = 0.2): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<Tab>("About Us");
  const [sectionRef, inView] = useInView<HTMLElement>(0.15);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;600;700&family=Barlow:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .about-section {
          position: relative;
          width: 100%;
          background: #fff;
          overflow: hidden;
          font-family: 'Barlow', sans-serif;
        }

        /* ── Watermark A ── */
        .about-watermark {
          position: absolute;
          top: 0;
          left: -20px;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(280px, 30vw, 380px);
          color: rgba(180,220,80,0.12);
          line-height: 0.85;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* ── Thin vertical grid lines ── */
        .about-grid-lines {
          position: absolute;
          inset: 0;
          display: flex;
          justify-content: space-evenly;
          pointer-events: none;
          z-index: 0;
        }
        .about-grid-line {
          width: 1px;
          height: 100%;
          background: rgba(0,0,0,0.045);
        }

        /* ── Vision statement banner ── */
        .about-banner {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 4rem 2rem 2.5rem;
          max-width: 680px;
          margin: 0 auto;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s 0.1s ease, transform 0.7s 0.1s ease;
        }
        .about-section.visible .about-banner {
          opacity: 1;
          transform: none;
        }
        .about-banner p {
          font-family: 'Barlow', sans-serif;
          font-size: clamp(0.9rem, 1.5vw, 1.05rem);
          font-weight: 400;
          color: #2a2a2a;
          line-height: 1.75;
        }
        .about-banner p strong {
          color: #7ab800;
          font-weight: 600;
        }

        /* ── Tab nav ── */
        .about-tabs {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          gap: 2.5rem;
          border-bottom: 1px solid #e5e5e5;
          padding-bottom: 0;
          margin: 0 2rem 0;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.6s 0.25s ease, transform 0.6s 0.25s ease;
        }
        .about-section.visible .about-tabs { opacity: 1; transform: none; }

        .about-tab-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Barlow', sans-serif;
          font-size: 0.95rem;
          font-weight: 400;
          color: #aaa;
          padding: 0.6rem 0 0.75rem;
          position: relative;
          transition: color 0.2s;
          white-space: nowrap;
        }
        .about-tab-btn:hover { color: #555; }
        .about-tab-btn.active {
          color: #1a1a1a;
          font-weight: 600;
        }
        .about-tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2.5px;
          background: #7ab800;
          border-radius: 2px 2px 0 0;
        }

        /* ── Main content area ── */
        .about-body {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          max-width: 960px;
          margin: 0 auto;
          padding: 3.5rem 2rem 5rem;
          align-items: start;
        }

        /* ── Left column ── */
        .about-left {
          opacity: 0;
          transform: translateX(-20px);
          transition: opacity 0.7s 0.35s ease, transform 0.7s 0.35s ease;
        }
        .about-section.visible .about-left { opacity: 1; transform: none; }

        .about-heading {
          font-family: 'Barlow', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 0.2rem;
          display: flex;
          align-items: center;
          gap: 0.2rem;
        }
        .about-heading-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #7ab800;
          display: inline-block;
          margin-left: 2px;
          margin-bottom: 14px;
          flex-shrink: 0;
        }

        .about-desc {
          font-size: 0.88rem;
          color: #555;
          line-height: 1.7;
          margin-bottom: 2rem;
          max-width: 340px;
        }

        /* ── Stats ── */
        .about-stats {
          display: flex;
          gap: 1.8rem;
          margin-bottom: 2.2rem;
          flex-wrap: wrap;
        }
        .stat-item { display: flex; flex-direction: column; gap: 2px; }
        .stat-value {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: #7ab800;
          line-height: 1;
        }
        .stat-label {
          font-size: 0.8rem;
          color: #777;
          text-transform: lowercase;
        }

        /* ── Read More button ── */
        .read-more-btn {
          display: inline-block;
          background: #7ab800;
          color: #fff;
          border: none;
          border-radius: 50px;
          padding: 0.65rem 1.8rem;
          font-family: 'Barlow', sans-serif;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
        }
        .read-more-btn:hover {
          background: #6aa300;
          transform: translateY(-1px);
        }

        /* ── Right column — photo grid ── */
        .about-right {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 6px;
          opacity: 0;
          transform: translateX(20px);
          transition: opacity 0.7s 0.45s ease, transform 0.7s 0.45s ease;
        }
        .about-section.visible .about-right { opacity: 1; transform: none; }

        .photo-cell {
          overflow: hidden;
          border-radius: 4px;
          background: #e8e8e8;
          aspect-ratio: 4/3;
        }
        .photo-cell img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .photo-cell:hover img { transform: scale(1.04); }

        /* placeholder gradient when no image */
        .photo-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #c8e06a 0%, #a0c030 50%, #7ab800 100%);
          opacity: 0.35;
        }

        @media (max-width: 680px) {
          .about-body { grid-template-columns: 1fr; }
          .about-right { order: -1; }
        }
      `}</style>

      <section
        id="about"
        className={`about-section ${inView ? "visible" : ""}`}
        ref={sectionRef}
      >
        {/* Watermark letter */}
        <div className="about-watermark" aria-hidden="true">A</div>

        {/* Subtle vertical grid lines */}
        <div className="about-grid-lines" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="about-grid-line" />
          ))}
        </div>

        {/* Vision statement */}
        <div className="about-banner">
          <p>
            To be the first venue in the world to have{" "}
            <strong>60 multi surface courts</strong>{" "}
            at one location and establish first one stop tennis academy
            in the Asia Pacific producing grand slam champions.
          </p>
        </div>

        {/* Tab navigation */}
        <nav className="about-tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`about-tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Body */}
        <div className="about-body">
          {/* Left */}
          <div className="about-left">
            <h2 className="about-heading">
              About Us
              <span className="about-heading-dot" />
            </h2>
            <p className="about-desc">
              To be the first venue in the world to have 60 multi surface courts at
              one location and establish first one stop tennis academy in the Asia
              Pacific producing grand slam champions.
            </p>

            <div className="about-stats">
              {STATS.map((s) => (
                <div key={s.label} className="stat-item">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <a href="/about" className="read-more-btn">Read More</a>
          </div>

          {/* Right — photo grid (swap src with real images) */}
          <div className="about-right">
            {["/about-1.jpg", "/about-2.jpg", "/about-3.jpg", "/about-4.jpg"].map(
              (src, i) => (
                <div key={i} className="photo-cell">
                  <img
                    src={src}
                    alt={`SSA Hunter Valley photo ${i + 1}`}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.style.display = "none";
                      if (e.currentTarget.parentElement) {
                        e.currentTarget.parentElement.innerHTML =
                          '<div class="photo-placeholder"></div>';
                      }
                    }}
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}