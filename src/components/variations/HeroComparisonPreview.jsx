import React, { useEffect, useRef, useState } from 'react';
import Header from '../Header';
import VariationHeroShell from './VariationHeroShell';
import CinematicHorizonBg from './CinematicHorizonBg';
import OrbitalIntelligenceBg from './OrbitalIntelligenceBg';
import AtmosphericDepthBg from './AtmosphericDepthBg';
import './HeroComparisonPreview.css';

const VARIATIONS = [
  {
    id: '01',
    key: 'cinematic-horizon',
    label: 'Variation 01',
    name: 'Approved Reference Direction',
    tabName: 'Approved Reference',
    shortName: 'Ref',
    summary:
      'Preserves the approved curved silver lunar horizon, soft lavender limb glow, and restrained orbital satellites.',
    renderBackground: () => <CinematicHorizonBg />,
  },
  {
    id: '02',
    key: 'orbital-intelligence',
    label: 'Variation 02',
    name: 'Orbital Intelligence',
    tabName: 'Orbital Intelligence',
    shortName: 'Orbit',
    summary:
      'Opens higher luminous orbital airspace above a calmer horizon with 3 inclined orbits and 7 Hutomate-inspired spheres.',
    renderBackground: () => <OrbitalIntelligenceBg />,
  },
  {
    id: '03',
    key: 'atmospheric-depth',
    label: 'Variation 03',
    name: 'Atmospheric Depth',
    tabName: 'Atmospheric Depth',
    shortName: 'Depth',
    summary:
      'Emphasizes sculptural silver-white terrain folds, multi-plane lavender mist, and soft volumetric horizon light.',
    renderBackground: () => <AtmosphericDepthBg />,
  },
];

function ScaledVariationCard({ variant, isActive, onSelect, onNavigate }) {
  const frameRef = useRef(null);
  const [scaleState, setScaleState] = useState({ width: 1440, height: 900, scale: 0.28 });

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const cardWidth = el.clientWidth;
      if (!cardWidth) return;
      const isNarrowViewport = window.innerWidth < 768;
      const baseW = isNarrowViewport ? 390 : 1440;
      const baseH = isNarrowViewport ? 780 : 900;
      setScaleState({
        width: baseW,
        height: baseH,
        scale: cardWidth / baseW,
      });
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    window.addEventListener('resize', updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  return (
    <article className={`compare-card ${isActive ? 'is-active' : ''}`}>
      <div
        ref={frameRef}
        className="compare-card-stage"
        style={{
          height: `${Math.round(scaleState.height * scaleState.scale)}px`,
        }}
        onClick={() => onSelect(variant.id)}
        role="button"
        tabIndex={0}
        aria-label={`Inspect ${variant.label}: ${variant.name} fullscreen`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(variant.id);
          }
        }}
      >
        <div
          className="compare-card-scaler"
          style={{
            width: `${scaleState.width}px`,
            height: `${scaleState.height}px`,
            transform: `scale(${scaleState.scale})`,
          }}
        >
          <Header currentPath="/" onNavigate={onNavigate} embedded />
          <VariationHeroShell
            variantId={variant.key}
            background={variant.renderBackground()}
            onNavigate={onNavigate}
            embedded
          />
        </div>
      </div>

      <div className="compare-card-meta">
        <div className="compare-card-heading">
          <span className="compare-card-badge">{variant.id}</span>
          <h2 className="compare-card-title">{variant.name}</h2>
        </div>
        <p className="compare-card-desc">{variant.summary}</p>
        <button
          type="button"
          className="compare-card-cta"
          onClick={() => onSelect(variant.id)}
        >
          <span>Inspect Fullscreen</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

function getInitialState() {
  if (typeof window === 'undefined') return { id: '01', mode: 'single' };
  const params = new URLSearchParams(window.location.search);
  const v = params.get('v');
  const view = params.get('view');
  return {
    id: VARIATIONS.some((item) => item.id === v) ? v : '01',
    mode: view === 'grid' ? 'grid' : 'single',
  };
}

export default function HeroComparisonPreview({ onNavigate }) {
  const initial = getInitialState();
  const [activeId, setActiveId] = useState(initial.id);
  const [viewMode, setViewMode] = useState(initial.mode);
  const [isToolbarHidden, setIsToolbarHidden] = useState(false);

  const activeVariation = VARIATIONS.find((v) => v.id === activeId) || VARIATIONS[0];

  const syncUrl = (nextId, nextMode) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('v', nextId);
    if (nextMode === 'grid') {
      url.searchParams.set('view', 'grid');
    } else {
      url.searchParams.delete('view');
    }
    window.history.replaceState({}, '', url.pathname + url.search);
  };

  const selectVariation = (id, switchToSingle = false) => {
    const nextMode = switchToSingle ? 'single' : viewMode;
    setActiveId(id);
    if (switchToSingle) {
      setViewMode('single');
    }
    syncUrl(id, nextMode);
  };

  const toggleViewMode = () => {
    const nextMode = viewMode === 'grid' ? 'single' : 'grid';
    setViewMode(nextMode);
    setIsToolbarHidden(false);
    syncUrl(activeId, nextMode);
  };

  useEffect(() => {
    const preload = new Image();
    preload.src = '/images/planetary-horizon-sculptural.jpg';

    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '1') selectVariation('01', true);
      if (e.key === '2') selectVariation('02', true);
      if (e.key === '3') selectVariation('03', true);
      if (e.key.toLowerCase() === 'g') {
        setViewMode((prev) => {
          const next = prev === 'grid' ? 'single' : 'grid';
          syncUrl(activeId, next);
          return next;
        });
      }
      if (e.key.toLowerCase() === 'h' && viewMode === 'single') {
        setIsToolbarHidden((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId, viewMode]);

  return (
    <div className={`compare-stage ${viewMode === 'grid' ? 'is-grid-mode' : ''}`}>
      {viewMode === 'grid' ? (
        <section
          className="compare-grid-section"
          aria-label="Side-by-side hero variations comparison"
        >
          <div className="compare-grid-header">
            <div>
              <span className="compare-grid-kicker">HUTOMATE HERO EXPLORATION</span>
              <h1 className="compare-grid-title">
                Compare All Three Hero Variations Side by Side
              </h1>
            </div>
            <button
              type="button"
              className="compare-grid-back-btn"
              onClick={() => selectVariation(activeId, true)}
            >
              Return to Fullscreen ({activeVariation.label})
            </button>
          </div>

          <div className="compare-grid">
            {VARIATIONS.map((variant) => (
              <ScaledVariationCard
                key={variant.id}
                variant={variant}
                isActive={variant.id === activeId}
                onSelect={(id) => selectVariation(id, true)}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>
      ) : (
        <VariationHeroShell
          variantId={activeVariation.key}
          background={activeVariation.renderBackground()}
          onNavigate={onNavigate}
        />
      )}

      {/* Minimal Floating Variation Switcher */}
      <aside className="compare-dock-wrap" aria-label="Hero variation comparison controls">
        {isToolbarHidden && viewMode === 'single' ? (
          <button
            type="button"
            className="compare-restore-pill"
            onClick={() => setIsToolbarHidden(false)}
          >
            <span>Show Variations ({activeVariation.label})</span>
          </button>
        ) : (
          <div className="compare-dock">
            <div
              className="compare-tablist"
              role="tablist"
              aria-label="Hero design variations"
            >
              {VARIATIONS.map((variant, idx) => {
                const isSelected = variant.id === activeId && viewMode === 'single';
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    id={`tab-var-${variant.id}`}
                    aria-selected={isSelected}
                    className={`compare-tab ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => selectVariation(variant.id, true)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') {
                        const next = VARIATIONS[(idx + 1) % VARIATIONS.length];
                        selectVariation(next.id, true);
                      } else if (e.key === 'ArrowLeft') {
                        const prev = VARIATIONS[(idx - 1 + VARIATIONS.length) % VARIATIONS.length];
                        selectVariation(prev.id, true);
                      }
                    }}
                  >
                    <span className="compare-tab-num">{variant.id}</span>
                    <span className="compare-tab-name">{variant.tabName}</span>
                    <span className="compare-tab-short">{variant.shortName}</span>
                  </button>
                );
              })}
            </div>

            <div className="compare-meta-actions">
              <button
                type="button"
                className={`compare-action-btn compare-mode-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={toggleViewMode}
                aria-pressed={viewMode === 'grid'}
                title="Compare all 3 variations side by side (Press G)"
              >
                <span className="compare-mode-full">Side-by-Side</span>
                <span className="compare-mode-short">3-Up</span>
              </button>
              <a
                href="/"
                className="compare-action-link"
                onClick={(e) => {
                  if (
                    e.button === 0 &&
                    !e.metaKey &&
                    !e.altKey &&
                    !e.ctrlKey &&
                    !e.shiftKey &&
                    typeof onNavigate === 'function'
                  ) {
                    e.preventDefault();
                    onNavigate('/');
                  }
                }}
                title="Return to approved original hero"
              >
                Original
              </a>
              {viewMode === 'single' && (
                <button
                  type="button"
                  className="compare-action-btn"
                  onClick={() => setIsToolbarHidden(true)}
                  title="Hide controls (Press H)"
                >
                  Hide UI
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
