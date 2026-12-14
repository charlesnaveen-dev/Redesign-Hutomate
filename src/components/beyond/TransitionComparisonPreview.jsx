import React, { useEffect, useState } from 'react';
import ConceptAOrbitalMorph from './ConceptAOrbitalMorph';
import ConceptBCircularAperture from './ConceptBCircularAperture';
import './TransitionComparisonPreview.css';

const CONCEPTS = [
  {
    id: 'a',
    label: 'Concept A',
    shortBadge: 'A',
    name: 'Orbital Morph',
    shortName: 'Morph',
  },
  {
    id: 'b',
    label: 'Concept B',
    shortBadge: 'B',
    name: 'Circular Aperture',
    shortName: 'Aperture',
  },
];

function resolveConcept(currentPath) {
  if (currentPath === '/transition-a') return 'a';
  if (currentPath === '/transition-b') return 'b';
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('concept');
    if (param === 'b') return 'b';
  }
  return 'a';
}

export default function TransitionComparisonPreview({ currentPath = '/transitions', onNavigate }) {
  const [activeConcept, setActiveConcept] = useState(() => resolveConcept(currentPath));
  const [isDockHidden, setIsDockHidden] = useState(false);

  useEffect(() => {
    setActiveConcept(resolveConcept(currentPath));
  }, [currentPath]);

  const selectConcept = (id) => {
    setActiveConcept(id);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.pathname === '/transition-a' || url.pathname === '/transition-b') {
        url.pathname = `/transition-${id}`;
        url.searchParams.delete('concept');
      } else {
        url.pathname = '/transitions';
        url.searchParams.set('concept', id);
      }
      window.history.replaceState({}, '', url.pathname + url.search);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (key === 'a' || key === '1') selectConcept('a');
      if (key === 'b' || key === '2') selectConcept('b');
      if (key === 'h') setIsDockHidden((prev) => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeMeta = CONCEPTS.find((c) => c.id === activeConcept) || CONCEPTS[0];

  return (
    <div className="transition-compare-stage">
      {/* Isolated active transition exploration (key forces clean ScrollTrigger mount) */}
      {activeConcept === 'a' ? (
        <ConceptAOrbitalMorph key="concept-a" onNavigate={onNavigate} />
      ) : (
        <ConceptBCircularAperture key="concept-b" onNavigate={onNavigate} />
      )}

      {/* Temporary development comparison switcher (hideable, no permanent nav impact) */}
      <aside className="transition-dock-wrap" aria-label="Scroll transition concept switcher">
        {isDockHidden ? (
          <button
            type="button"
            className="transition-restore-pill"
            onClick={() => setIsDockHidden(false)}
          >
            <span>Switch Transition ({activeMeta.label})</span>
          </button>
        ) : (
          <div className="transition-dock">
            <div
              className="transition-tablist"
              role="tablist"
              aria-label="Beyond Automation transition concepts"
            >
              {CONCEPTS.map((concept, idx) => {
                const isSelected = concept.id === activeConcept;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    role="tab"
                    id={`tab-concept-${concept.id}`}
                    aria-selected={isSelected}
                    className={`transition-tab ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => selectConcept(concept.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        const next = CONCEPTS[(idx + 1) % CONCEPTS.length];
                        selectConcept(next.id);
                      }
                    }}
                  >
                    <span className="transition-tab-badge">{concept.label}</span>
                    <span className="transition-tab-badge-short">{concept.shortBadge}</span>
                    <span className="transition-tab-name">{concept.name}</span>
                    <span className="transition-tab-short">{concept.shortName}</span>
                  </button>
                );
              })}
            </div>

            <div className="transition-dock-actions">
              <button
                type="button"
                className="transition-action-btn"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                title="Scroll back to top"
              >
                Top
              </button>
              <button
                type="button"
                className="transition-action-btn transition-hide-btn"
                onClick={() => setIsDockHidden(true)}
                title="Hide comparison bar (Press H)"
              >
                Hide UI
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
