import React from 'react';
import './VariationHeroShell.css';

/**
 * Shared editorial layout & typography shell for hero design variations.
 * Keeps content, Darkmoon-inspired lower-left placement, Inter Tight scale,
 * CTAs, and scroll cue strictly identical so variation comparisons are fair.
 */
export default function VariationHeroShell({
  variantId,
  background,
  onNavigate,
  embedded = false,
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
      className={`vh-hero vh-hero--${variantId} ${embedded ? 'vh-hero--embedded' : ''}`}
      aria-labelledby={embedded ? undefined : `vh-heading-${variantId}`}
    >
      {/* Art-directed variation background slot */}
      <div className="vh-atmosphere" aria-hidden="true">
        {background}
        <div className="vh-grain" />
      </div>

      {/* Identical Lower-Left Editorial Typography & CTAs */}
      <div className="vh-inner" key={variantId}>
        <div className="vh-content">
          <div className="vh-eyebrow">
            <span className="vh-eyebrow-dot" aria-hidden="true" />
            <span className="vh-eyebrow-label">
              INTELLIGENT AUTOMATION / AI SYSTEMS
            </span>
          </div>

          <h1 id={`vh-heading-${variantId}`} className="vh-headline">
            <span className="vh-headline-line">
              <span className="vh-headline-inner vh-headline-inner--1">
                INTELLIGENCE THAT MOVES
              </span>
            </span>
            <span className="vh-headline-line">
              <span className="vh-headline-inner vh-headline-inner--2">
                BUSINESS FORWARD.
              </span>
            </span>
          </h1>

          <p className="vh-description">
            We build intelligent AI agents and connected automation systems that help
            businesses simplify operations, respond faster and scale with confidence.
          </p>

          <div className="vh-actions">
            <a
              href="/contact"
              className="vh-btn vh-btn--primary"
              onClick={(e) => handleActionClick(e, '/contact')}
            >
              <span>Discuss Your Project</span>
              <span className="vh-btn-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href="/solutions"
              className="vh-btn vh-btn--secondary"
              onClick={(e) => handleActionClick(e, '/solutions')}
            >
              <span>Explore Solutions</span>
              <span className="vh-btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="vh-scroll-indicator" aria-hidden="true">
          <span className="vh-scroll-line">
            <span className="vh-scroll-dot" />
          </span>
          <span className="vh-scroll-label">SCROLL</span>
        </div>
      </div>
    </section>
  );
}
