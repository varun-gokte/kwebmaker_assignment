"use client";

import { useState, useEffect } from "react";

// Weather Widget Component
function WeatherWidget({ isOpen, onToggle }: {isOpen: boolean, onToggle:any}) {
  return (
    <div className={`weather-panel ${isOpen ? "open" : ""}`}>
      <button className="panel-tab weather-tab" onClick={onToggle}>
        <span className="chevrons">{"<<"}</span>
        <span className="tab-label">WEATHER</span>
        <span className="tab-line" />
      </button>
      {isOpen && (
        <div className="weather-content">
          <div className="location-name">Hunter Valley</div>
          <div className="weather-row">
            <div className="temperature">
              19<sup>°C</sup>
            </div>
            <div className="weather-meta">
              <div className="weather-label">Weather</div>
              <div className="weather-time">Saturday, 8 pm</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Ongoing Matches Widget
function MatchesWidget({ isOpen, onToggle }: {isOpen: boolean, onToggle:any}) {
  const matches = [
    { player1: "A. Novak", player2: "R. Federer", score: "6-4, 3-2" },
    { player1: "S. Williams", player2: "M. Sharapova", score: "7-5, 1-0" },
  ];

  return (
    <div className={`matches-panel ${isOpen ? "open" : ""}`}>
      <button className="panel-tab matches-tab" onClick={onToggle}>
        <span className="chevrons">{"<<"}</span>
        <span className="tab-label">ONGOING MATCHES</span>
        <span className="tab-line" />
      </button>
      {isOpen && (
        <div className="matches-content">
          {matches.map((m, i) => (
            <div key={i} className="match-row">
              <span className="match-players">
                {m.player1} vs {m.player2}
              </span>
              <span className="match-score">{m.score}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Score Widget
function ScoreWidget({ isOpen, onToggle }: {isOpen: boolean, onToggle:any}) {
  return (
    <div className={`score-panel ${isOpen ? "open" : ""}`}>
      <button className="panel-tab score-tab" onClick={onToggle}>
        <span className="chevrons">{"<<"}</span>
        <span className="tab-label">SCORE</span>
        <span className="tab-line" />
      </button>
      {isOpen && (
        <div className="score-content">
          <div className="score-live">
            <span className="score-team">SSA Hunter</span>
            <span className="score-num">3</span>
            <span className="score-sep">—</span>
            <span className="score-num">2</span>
            <span className="score-team">Valley FC</span>
          </div>
          <div className="score-status">LIVE · SET 3</div>
        </div>
      )}
    </div>
  );
}

export default function HeroSection() {
  const [weatherOpen, setWeatherOpen] = useState(true);
  const [matchesOpen, setMatchesOpen] = useState(false);
  const [scoreOpen, setScoreOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;600;700&family=Barlow:wght@300;400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          overflow: hidden;
          font-family: 'Barlow', sans-serif;
          display: flex;
          flex-direction: column;
        }

        /* ── Background ── */
        .hero-bg {
          position: absolute;
          inset: 0;
          background: url('/hero.gif') center/cover no-repeat;
          /* Fallback gradient while image loads */
          background-color: #1a2a1a;
        }
        .hero-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(0,0,0,0.15) 0%,
            rgba(20,40,10,0.35) 40%,
            rgba(0,0,0,0.55) 100%
          );
        }

        /* ── Navbar ── */
        .navbar {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          height: 72px;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(8px);
        }
        .nav-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .nav-logo svg {
          width: 32px;
          height: 32px;
          color: #2d2d2d;
        }
        .nav-logo-line {
          width: 28px;
          height: 1.5px;
          background: #2d2d2d;
        }
        .nav-cta {
          background: #fff;
          border: 1.5px solid rgba(168,200,50,0.85);
          border-radius: 20px;
          padding: 0.5rem 1.6rem;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #1a1a1a;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
          text-decoration: none;
        }
        .nav-cta:hover {
          background: #1a1a1a;
          color: #fff;
          border-color: #1a1a1a;
        }

        /* ── Hero Body ── */
        .hero-body {
          position: relative;
          z-index: 5;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem 1rem 6rem;
        }

        .hero-eyebrow {
          font-family: 'Matter', sans-serif;
          font-weight: 700;
          font-size: 18px;
          line-height: 1;
          letter-spacing: 0.4em;
          text-align: center;
          text-transform: uppercase;

          color: rgba(255,255,255,0.85);

          opacity: 0;
          transform: translateY(12px);
          transition:
            opacity 0.6s 0.1s ease,
            transform 0.6s 0.1s ease;
        }
        .hero-title-line1 {
          font-family: 'Matter', sans-serif;
          font-weight: 300;
          font-size: clamp(36px, 5vw, 50px);
          line-height: 1;
          letter-spacing: 0;
          text-align: center;
          text-transform: uppercase;
          color: #fff;

          opacity: 0;
          transform: translateY(16px);
          transition:
            opacity 0.6s 0.25s ease,
            transform 0.6s 0.25s ease;
        }
        .hero-title-line2 {
          font-family: 'Matter', sans-serif;
          font-weight: 700;
          font-size: clamp(36px, 5vw, 50px);
          line-height: 1;
          letter-spacing: 0;
          text-align: center;
          text-transform: uppercase;
          color: #fff;

          opacity: 0;
          transform: translateY(16px);
          transition:
            opacity 0.6s 0.4s ease,
            transform 0.6s 0.4s ease;
        }
        .hero-title-line2 strong {
          font-weight: 400; /* Bebas has one weight; bold handled by a color swap */
          /* Bold look via text stroke */
          -webkit-text-stroke: 2px #fff;
        }

        .hero-divider {
          width: 200px;
          height: 1px;
          background: rgba(255,255,255,0.5);
          margin: 1.2rem auto;
          opacity: 0;
          transform: scaleX(0.4);
          transition: opacity 0.5s 0.55s ease, transform 0.5s 0.55s ease;
        }

        .hero-tagline {
          font-family: 'Matter', sans-serif;
          font-weight: 400;
          font-size: 18px;
          line-height: 1;
          letter-spacing: 0.285em;
          text-align: center;
          text-transform: uppercase;

          color: rgba(255,255,255,0.95);

          display: flex;
          align-items: center;
          gap: 1rem;

          opacity: 0;
          transform: translateY(10px);
          transition:
            opacity 0.5s 0.65s ease,
            transform 0.5s 0.65s ease;

          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(140,190,25,0.82) 25%,
            rgba(155,205,30,0.88) 50%,
            rgba(140,190,25,0.82) 75%,
            transparent 100%
          );

          padding: 0.55rem 3rem;
          border-radius: 0;
        }
        .tagline-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #fff;
          flex-shrink: 0;
          opacity: 0.85;
        }

        .hero-register {
          margin-top: 2.5rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.5s 0.8s ease, transform 0.5s 0.8s ease;
        }
        .register-btn {
          display: inline-block;
          border: 1.5px solid #A8C832D9;
          border-radius: 50px;
          padding: 0.8rem 2.4rem;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fff;
          text-decoration: none;
          background: transparent;
          cursor: pointer;
          transition: background 0.25s, border-color 0.25s, color 0.25s;
        }
        .register-btn:hover {
          background: rgba(168,200,50,0.85);
          border-color: #a8c832;
          color: #fff;
        }

        /* Loaded state */
        .loaded .hero-eyebrow,
        .loaded .hero-title-line1,
        .loaded .hero-title-line2,
        .loaded .hero-divider,
        .loaded .hero-tagline,
        .loaded .hero-register {
          opacity: 1;
          transform: none;
        }

        /* ── Scroll Arrow ── */
        .scroll-arrow {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 5;
          animation: arrowBounce 1.6s ease-in-out infinite;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        @keyframes arrowBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); opacity: 0.8; }
          50% { transform: translateX(-50%) translateY(8px); opacity: 1; }
        }

        /* ── Right-side Panels ── */
        .side-panels {
          position: absolute;
          right: 0;
          bottom: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .panel-tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0 0.5rem 1rem;
          background: transparent;
          border: none;
          cursor: pointer;
          width: 100%;
          color: #fff;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          text-align: left;
          transition: background 0.2s;
          white-space: nowrap;
        }
        .panel-tab:hover { background: rgba(0,0,0,0.2); }

        /* Green line stretching from label to right edge */
        .tab-line {
          flex: 1;
          height: 1.5px;
          background: #a8c832;
          margin-left: 0.3rem;
        }

        .chevrons {
          color: #a8c832;
          font-size: 0.7rem;
          font-family: monospace;
        }
        .tab-label { color: rgba(255,255,255,0.85); }

        /* Weather panel */
        .weather-panel { background: transparent; }
        .weather-content {
          background: rgba(168,200,50,0.65);
          padding: 1rem 1.4rem 1.2rem;
          width: 220px;
          margin-left: -40px;
        }
        .location-name {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.05em;
          margin-bottom: 0.6rem;
        }
        .weather-row {
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }
        .temperature {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3.2rem;
          color: #fff;
          line-height: 1;
        }
        .temperature sup {
          font-size: 1.2rem;
          vertical-align: super;
        }
        .weather-meta { display: flex; flex-direction: column; gap: 2px; }
        .weather-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #fff;
        }
        .weather-time {
          font-family: 'Barlow', sans-serif;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.85);
        }

        /* Matches panel */
        .matches-panel { }
        .matches-content {
          background: rgba(0,0,0,0.82);
          padding: 0.8rem 1.2rem;
          width: 220px;
          margin-left: -40px;
        }
        .match-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.35rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .match-row:last-child { border-bottom: none; }
        .match-players {
          font-family: 'Barlow', sans-serif;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.8);
        }
        .match-score {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          color: #a8c832;
        }

        /* Score panel */
        .score-panel { }
        .score-content {
          background: rgba(0,0,0,0.82);
          padding: 0.8rem 1.2rem;
          width: 220px;
          margin-left: -40px;
        }
        .score-live {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          justify-content: center;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.6rem;
          color: #fff;
          letter-spacing: 0.05em;
        }
        .score-sep { color: rgba(255,255,255,0.3); }
        .score-team {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255,255,255,0.6);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          line-height: 1.2;
          max-width: 54px;
          text-align: center;
        }
        .score-status {
          text-align: center;
          margin-top: 0.3rem;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: #a8c832;
          font-weight: 600;
        }
      `}</style>

      <section className={`hero ${loaded ? "loaded" : ""}`}>
        {/* Background image */}
        <div className="hero-bg" />

        {/* Navbar */}
        <nav className="navbar">
          <div className="nav-logo">
            {/* Trophy / shield icon placeholder */}
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M10 4h12v10a6 6 0 01-12 0V4z" />
              <path d="M10 8H6a4 4 0 004 4M22 8h4a4 4 0 01-4 4" />
              <path d="M16 18v6M11 24h10" />
            </svg>
            <div className="nav-logo-line" />
          </div>
          <a href="/register" className="nav-cta">Register Now</a>
        </nav>

        {/* Main hero content */}
        <div className="hero-body">
          <p className="hero-eyebrow">SSA Hunter Valley</p>
          <h1 className="hero-title-line1">Grow Your Game With The</h1>
          <h1 className="hero-title-line2"><strong>Professionals</strong></h1>
          <div className="hero-divider" />
          <p className="hero-tagline">
            <span>Adopt</span>
            <span className="tagline-dot" />
            <span>Nurture</span>
            <span className="tagline-dot" />
            <span>Deliver</span>
          </p>
          <div className="hero-register">
            <a href="/register" className="register-btn">Register Now</a>
          </div>
        </div>

        {/* Scroll arrow */}
        <button
          className="scroll-arrow"
          aria-label="Scroll to about section"
          onClick={() => {
            const el = document.getElementById("about");
            if (el) {
              el.scrollIntoView({ behavior: "smooth" });
            } else {
              window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
            }
          }}
        >
          <svg width="24" height="40" viewBox="0 0 24 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="0" x2="12" y2="30" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5"/>
            <polyline points="4,22 12,32 20,22" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Right-side floating panels */}
        <div className="side-panels">
          <WeatherWidget
            isOpen={weatherOpen}
            onToggle={() => setWeatherOpen((p) => !p)}
          />
          <MatchesWidget
            isOpen={matchesOpen}
            onToggle={() => setMatchesOpen((p) => !p)}
          />
          <ScoreWidget
            isOpen={scoreOpen}
            onToggle={() => setScoreOpen((p) => !p)}
          />
        </div>
      </section>
    </>
  );
}