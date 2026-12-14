import React from 'react';
import './HeroSection.css';

export default function HeroSection({ onNavigate, introControlled = false }) {
  const handleActionClick = (e, href) => {
    if (
      e.button === 0 &&
      !e.metaKey &&
      !e.altKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      typeof onNavigate === 'function'
    ) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      className={`hero ${introControlled ? 'hero--gsap-controlled' : ''}`}
      aria-labelledby="hero-heading"
    >
      {/* 1. Cinematic White Planetary Atmosphere & Orbital Environment */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-planet-frame">
          <img
            src="/images/planetary-horizon.jpg"
            alt=""
            className="hero-planet-img"
            width={1024}
            height={576}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </div>

        {/* Soft lavender atmospheric lighting & horizon shimmer */}
        <div className="hero-atmo-glow hero-atmo-glow--sky" />
        <div className="hero-atmo-glow hero-atmo-glow--horizon" />

        {/* Subtle directional warm off-white scrim preserving left readability */}
        <div className="hero-readability-scrim" />

        {/* Precision orbital arcs & floating spherical nodes echoing Hutomate's 7-dot rhythm */}
        <svg
          className="hero-orbital-canvas"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="orbital-arc-grad-1" x1="25%" y1="75%" x2="96%" y2="22%">
              <stop offset="0%" stopColor="#9D8EDB" stopOpacity="0" />
              <stop offset="35%" stopColor="#A99BE4" stopOpacity="0.34" />
              <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#9D8EDB" stopOpacity="0.12" />
            </linearGradient>

            <linearGradient id="orbital-arc-grad-2" x1="48%" y1="62%" x2="100%" y2="8%">
              <stop offset="0%" stopColor="#9D8EDB" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.62" />
              <stop offset="85%" stopColor="#B8AAE9" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#B8AAE9" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="orbital-pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#C7B9EE" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="node-sphere-white" cx="34%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="58%" stopColor="#ECE9F6" />
              <stop offset="100%" stopColor="#C5BDD8" />
            </radialGradient>

            <radialGradient id="node-halo-lavender" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#CFC3F2" stopOpacity="0.55" />
              <stop offset="65%" stopColor="#CFC3F2" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#CFC3F2" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Primary swept orbital trajectories */}
          <path
            d="M 410 568 Q 840 245 1455 312"
            stroke="url(#orbital-arc-grad-1)"
            strokeWidth="1"
          />
          <path
            d="M 635 510 Q 980 185 1445 170"
            stroke="url(#orbital-arc-grad-2)"
            strokeWidth="0.9"
          />
          <path
            d="M 760 404 Q 1085 280 1440 432"
            stroke="url(#orbital-arc-grad-1)"
            strokeWidth="0.75"
            strokeOpacity="0.6"
          />

          {/* Subtle traveling energy pulses along select orbital paths */}
          <path
            className="orbital-pulse orbital-pulse--a"
            d="M 410 568 Q 840 245 1455 312"
            stroke="url(#orbital-pulse-grad)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="orbital-pulse orbital-pulse--b"
            d="M 635 510 Q 980 185 1445 170"
            stroke="url(#orbital-pulse-grad)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* 7 Floating Spherical Nodes (harmonized with reference orbital geometry) */}
          <g className="orbital-node orbital-node--1">
            <circle cx="520" cy="492" r="22" fill="url(#node-halo-lavender)" />
            <circle cx="520" cy="492" r="7.5" fill="url(#node-sphere-white)" />
          </g>

          <g className="orbital-node orbital-node--2">
            <circle cx="712" cy="410" r="14" fill="url(#node-halo-lavender)" />
            <circle cx="712" cy="410" r="4.2" fill="url(#node-sphere-white)" />
          </g>

          <g className="orbital-node orbital-node--3">
            <circle cx="842" cy="346" r="28" fill="url(#node-halo-lavender)" />
            <circle cx="842" cy="346" r="10.5" fill="url(#node-sphere-white)" />
          </g>

          <g className="orbital-node orbital-node--4">
            <circle cx="1018" cy="242" r="16" fill="url(#node-halo-lavender)" />
            <circle cx="1018" cy="242" r="4.8" fill="url(#node-sphere-white)" />
          </g>

          <g className="orbital-node orbital-node--5">
            <circle cx="1028" cy="356" r="13" fill="url(#node-halo-lavender)" />
            <circle cx="1028" cy="356" r="3.8" fill="url(#node-sphere-white)" />
          </g>

          <g className="orbital-node orbital-node--6">
            <circle cx="1276" cy="252" r="44" fill="url(#node-halo-lavender)" />
            <circle cx="1276" cy="252" r="17.5" fill="url(#node-sphere-white)" />
          </g>

          <g className="orbital-node orbital-node--7">
            <circle cx="1312" cy="126" r="16" fill="url(#node-halo-lavender)" />
            <circle cx="1312" cy="126" r="5" fill="url(#node-sphere-white)" />
          </g>
        </svg>

        {/* Whisper-light optical film grain */}
        <div className="hero-grain" />
      </div>

      {/* 2. Darkmoon-Inspired Lower-Left Editorial Composition */}
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span className="hero-eyebrow-label">INTELLIGENT AUTOMATION / AI SYSTEMS</span>
          </div>

          <h1 id="hero-heading" className="hero-headline">
            <span className="hero-headline-line">
              <span className="hero-headline-inner hero-headline-inner--1">
                INTELLIGENCE THAT MOVES
              </span>
            </span>
            <span className="hero-headline-line">
              <span className="hero-headline-inner hero-headline-inner--2">
                BUSINESS FORWARD.
              </span>
            </span>
          </h1>

          <p className="hero-description">
            We build intelligent AI agents and connected automation systems that help
            businesses simplify operations, respond faster and scale with confidence.
          </p>

          <div className="hero-actions">
            <a
              href="/contact"
              className="hero-btn hero-btn--primary"
              onClick={(e) => handleActionClick(e, '/contact')}
            >
              <span>Discuss Your Project</span>
              <span className="hero-btn-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href="/solutions"
              className="hero-btn hero-btn--secondary"
              onClick={(e) => handleActionClick(e, '/solutions')}
            >
              <span>Explore Solutions</span>
              <span className="hero-btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* 3. Subtle Bottom Scroll Indicator */}
        <div className="hero-scroll-indicator" aria-hidden="true">
          <span className="hero-scroll-line">
            <span className="hero-scroll-dot" />
          </span>
          <span className="hero-scroll-label">SCROLL</span>
        </div>
      </div>
    </section>
  );
}
