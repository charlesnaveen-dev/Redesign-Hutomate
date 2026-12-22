import React from 'react';
import './HeroSection.css';

export default function HeroSection({
  onNavigate,
  introControlled = false,
}) {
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
      {/* 1. High-Resolution Lavender Lunar Landscape Background */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-planet-frame">
          <picture>
            <source
              type="image/avif"
              srcSet="/images/hero-lunar-lavender-960.avif 960w, /images/hero-lunar-lavender.avif 1536w"
              sizes="100vw"
            />
            <source
              type="image/webp"
              srcSet="/images/hero-lunar-lavender-960.webp 960w, /images/hero-lunar-lavender.webp 1536w"
              sizes="100vw"
            />
            <img
              src="/images/hero-lunar-lavender.jpg"
              srcSet="/images/hero-lunar-lavender-960.jpg 960w, /images/hero-lunar-lavender.jpg 1536w"
              sizes="100vw"
              alt=""
              className="hero-planet-img"
              width={1536}
              height={1024}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </picture>
        </div>

        {/* Subtle directional alabaster-lavender scrim preserving left typography contrast */}
        <div className="hero-readability-scrim" />
      </div>

      {/* 2. Lower-Left Editorial Composition */}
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
