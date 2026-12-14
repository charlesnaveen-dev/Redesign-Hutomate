import React from 'react';

const INTRO_OPTIONS = [
  { id: '01', label: '01 Original' },
  { id: '02', label: '02 Dark Cinematic' },
];

/**
 * Temporary development-only switcher for comparing OpeningIntro variations.
 * Strictly omitted from non-local production environments.
 */
export function isDevIntroSwitcherEnabled() {
  if (import.meta.env.DEV) return true;
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    new URLSearchParams(window.location.search).has('intro-preview')
  );
}

export default function DevIntroSwitcher({
  activeVariation,
  onSelectVariation,
  onReplay,
}) {
  return (
    <aside className="dev-intro-switcher" aria-label="Opening intro variation switcher">
      <span className="dev-intro-badge">DEV INTRO</span>

      <div className="dev-intro-tabs" role="group" aria-label="Intro variations">
        {INTRO_OPTIONS.map((opt) => {
          const isSelected = activeVariation === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`dev-intro-tab ${isSelected ? 'is-active' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelectVariation(opt.id)}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="dev-intro-replay"
        onClick={onReplay}
        title="Replay opening logo reveal"
      >
        ↻ Replay
      </button>
    </aside>
  );
}
