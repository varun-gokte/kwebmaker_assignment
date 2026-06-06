"use client";

import { useEffect, useRef, RefObject } from "react";

// ── Types ──────────────────────────────────────────────────────────────────
interface Feature {
  text: string;
}

// ── Data ───────────────────────────────────────────────────────────────────
const FEATURES_LEFT: Feature[] = [
  { text: "First venue in the world" },
  { text: "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium" },
  { text: "First facility in the world to have capabilities to hold WTA & ATP events at any tennis court surface at one location" },
  { text: "First venue in the world to have capabilities to stage WTA & ATP world top" },
  { text: "First venue in the world with Tennis Academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Cultural Museum, Stadium, 5-Star Hunter Valley Resort and airport all in 500 meters radius" },
  { text: "First one-stop tennis academy in Asia Pacific" },
];

const FEATURES_RIGHT: Feature[] = [
  { text: "First venue in the world" },
  { text: "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium" },
  { text: "First facility in the world to have capabilities to hold WTA & ATP events at any tennis court surface at one location" },
  { text: "First tennis academy in the world to have capabilities to stage WTA & ATP levels top" },
  { text: "First venue in the world with Tennis Academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Cultural Museum, Stadium, 5-Star Hunter Valley Resort and airport all in 500 meters radius" },
  { text: "First one-stop tennis academy in Asia Pacific" },
];

// ── Hook ───────────────────────────────────────────────────────────────────
function useInView<T extends HTMLElement>(threshold = 0.15): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const inViewRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inViewRef.current) {
          inViewRef.current = true;
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, false];
}

// ── Component ──────────────────────────────────────────────────────────────
export default function FeaturesSection() {
  const [quoteRef] = useInView<HTMLDivElement>(0.2);
  const [featuresRef] = useInView<HTMLElement>(0.1);
  const [glimpseRef] = useInView<HTMLElement>(0.1);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;600;700&family=Barlow:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ══════════════════════════════════════════
           QUOTE BANNER
        ══════════════════════════════════════════ */
        .quote-banner {
          position: relative;
          width: 100%;
          min-height: 220px;
          background: #e8e8e4;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 3.5rem 6rem 3.5rem 4rem;
        }

        /* Decorative concentric arcs top-left */
        .quote-arcs {
          position: absolute;
          top: -60px;
          left: -60px;
          width: 320px;
          height: 320px;
          pointer-events: none;
          opacity: 0.18;
        }

        .quote-content {
          position: relative;
          z-index: 1;
          max-width: 640px;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.8s 0.1s ease, transform 0.8s 0.1s ease;
        }
        .quote-banner.visible .quote-content {
          opacity: 1;
          transform: none;
        }

        .quote-mark {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3.5rem;
          color: #b0b0a8;
          line-height: 0.6;
          display: block;
          margin-bottom: 0.4rem;
        }

        .quote-text {
          font-family: 'Barlow', sans-serif;
          font-size: clamp(1rem, 1.8vw, 1.2rem);
          font-weight: 400;
          color: #2a2a2a;
          line-height: 1.65;
          font-style: italic;
          margin-bottom: 1.2rem;
        }
        .quote-text strong {
          font-style: normal;
          font-weight: 600;
          color: #1a1a1a;
        }

        .quote-author {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .quote-author-name {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #444;
          text-transform: uppercase;
        }
        .quote-author-title {
          font-family: 'Barlow', sans-serif;
          font-size: 0.75rem;
          color: #888;
        }

        /* ══════════════════════════════════════════
           KEY FEATURES SECTION
        ══════════════════════════════════════════ */
        .features-section {
          position: relative;
          background: #fff;
          padding: 4rem 4rem 4.5rem;
          overflow: hidden;
        }
        .features-section > *:not(.arc-bg) {
          position: relative;
          z-index: 1;
        }

        /* Shared arc pattern background for features + glimpse */
        .arc-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .features-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
        }
        .features-section.visible .features-header { opacity: 1; transform: none; }

        .features-title {
          font-family: 'Barlow', sans-serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: #1a1a1a;
          display: flex;
          align-items: center;
          gap: 3px;
        }
        .features-title-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #7ab800;
          display: inline-block;
          margin-left: 3px;
          margin-bottom: 16px;
          flex-shrink: 0;
        }

        .features-register-btn {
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
        .features-register-btn:hover {
          background: #6aa300;
          transform: translateY(-1px);
        }

        .features-subtitle {
          font-family: 'Barlow', sans-serif;
          font-size: 0.82rem;
          color: #999;
          margin-bottom: 2.2rem;
          max-width: 420px;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
        }
        .features-section.visible .features-subtitle { opacity: 1; transform: none; }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 3rem;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s 0.3s ease, transform 0.7s 0.3s ease;
        }
        .features-section.visible .features-grid { opacity: 1; transform: none; }

        .features-col { display: flex; flex-direction: column; }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 0.7rem;
          padding: 0.55rem 0;
        }

        .feature-check {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          margin-top: 2px;
        }

        .feature-text {
          font-family: 'Barlow', sans-serif;
          font-size: 0.82rem;
          color: #444;
          line-height: 1.55;
        }

        /* ══════════════════════════════════════════
           GLIMPSE OF EXCELLENCE
        ══════════════════════════════════════════ */
        .glimpse-section {
          position: relative;
          background: #fff;
          padding: 0 4rem 5rem;
          overflow: hidden;
        }
        .glimpse-section > *:not(.arc-bg) {
          position: relative;
          z-index: 1;
        }

        .glimpse-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 0.4rem;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
        }
        .glimpse-section.visible .glimpse-header { opacity: 1; transform: none; }

        .glimpse-title {
          font-family: 'Barlow', sans-serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: #1a1a1a;
          display: flex;
          align-items: center;
          gap: 3px;
        }
        .glimpse-title-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #7ab800;
          display: inline-block;
          margin-left: 3px;
          margin-bottom: 16px;
          flex-shrink: 0;
        }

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

        .glimpse-subtitle {
          font-family: 'Barlow', sans-serif;
          font-size: 0.82rem;
          color: #999;
          margin-bottom: 1.8rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
        }
        .glimpse-section.visible .glimpse-subtitle { opacity: 1; transform: none; }

        .glimpse-photos {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s 0.3s ease, transform 0.8s 0.3s ease;
        }
        .glimpse-section.visible .glimpse-photos { opacity: 1; transform: none; }

        .glimpse-photo {
          overflow: hidden;
          border-radius: 3px;
          background: #ddd;
          aspect-ratio: 16/10;
        }
        .glimpse-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
          filter: grayscale(15%);
        }
        .glimpse-photo:hover img {
          transform: scale(1.04);
          filter: grayscale(0%);
        }

        .photo-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #c8d8a0 0%, #a0b870 50%, #7ab800 100%);
          opacity: 0.3;
        }

        /* ── Responsive ── */
        @media (max-width: 700px) {
          .quote-banner { padding: 2.5rem 2rem; }
          .features-section, .glimpse-section { padding-left: 1.5rem; padding-right: 1.5rem; }
          .features-grid { grid-template-columns: 1fr; }
          .glimpse-photos { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── Quote Banner ── */}
      <div className="quote-banner" ref={quoteRef}>
        {/* Concentric arc SVG decoration */}
        <svg className="quote-arcs" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[40, 80, 120, 160, 200, 240, 280].map((r) => (
            <circle key={r} cx="0" cy="320" r={r} stroke="#6a8a30" strokeWidth="1" fill="none" />
          ))}
        </svg>

        <div className="quote-content">
          <span className="quote-mark">"</span>
          <p className="quote-text">
            We have created an environment ideal for building craft.{" "}
            <strong>Our goal is to be recognised as the best tennis performance centre in the world.</strong>
          </p>
          <div className="quote-author">
            <span className="quote-author-name">John Doe</span>
            <span className="quote-author-title">Founder, SSA Hunter Valley</span>
          </div>
        </div>
      </div>

      {/* ── Key Features ── */}
      <section className="features-section" ref={featuresRef}>
        {/* Shared concentric arc background */}
        <div className="arc-bg" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
            {[80,160,240,320,400,480,560,640,720,800].map((r) => (
              <circle key={r} cx="900" cy="700" r={r} stroke="#7ab800" strokeWidth="1" opacity="0.09" fill="none" />
            ))}
          </svg>
        </div>

        <div className="features-header">
          <h2 className="features-title">
            key Features
            <span className="features-title-dot" />
          </h2>
          <a href="/register" className="features-register-btn">Register Now</a>
        </div>

        <p className="features-subtitle">
          Lorem ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>

        <div className="features-grid">
          <div className="features-col">
            {FEATURES_LEFT.map((f, i) => (
              <div key={i} className="feature-item">
                <svg className="feature-check" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="2" y1="8" x2="13" y2="8" stroke="#7ab800" strokeWidth="1.8" strokeLinecap="round" />
                  <polyline points="9,4 13,8 9,12" stroke="#7ab800" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="feature-text">{f.text}</span>
              </div>
            ))}
          </div>
          <div className="features-col">
            {FEATURES_RIGHT.map((f, i) => (
              <div key={i} className="feature-item">
                <svg className="feature-check" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="2" y1="8" x2="13" y2="8" stroke="#7ab800" strokeWidth="1.8" strokeLinecap="round" />
                  <polyline points="9,4 13,8 9,12" stroke="#7ab800" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="feature-text">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Glimpse of Excellence ── */}
      <section className="glimpse-section" ref={glimpseRef}>
        {/* Shared concentric arc background */}
        <div className="arc-bg" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
            {[80,160,240,320,400,480,560,640,720,800].map((r) => (
              <circle key={r} cx="900" cy="600" r={r} stroke="#7ab800" strokeWidth="1" opacity="0.09" fill="none" />
            ))}
          </svg>
        </div>

        <div className="glimpse-header">
          <h2 className="glimpse-title">
            A Glimpse of Excellence
            <span className="glimpse-title-dot" />
          </h2>
          <a href="/register" className="glimpse-register-btn">Register Now</a>
        </div>

        <p className="glimpse-subtitle">
          Lorem ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>

        <div className="glimpse-photos">
          {["/glimpse-1.jpg", "/glimpse-2.jpg"].map((src, i) => (
            <div key={i} className="glimpse-photo">
              <img
                src={src}
                alt={`SSA Hunter Valley courts ${i + 1}`}
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.style.display = "none";
                  if (e.currentTarget.parentElement) {
                    e.currentTarget.parentElement.innerHTML =
                      '<div class="photo-placeholder"></div>';
                  }
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}