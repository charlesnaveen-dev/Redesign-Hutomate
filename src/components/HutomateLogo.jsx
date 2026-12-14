import React from 'react';
import './HutomateLogo.css';

/**
 * Hutomate Original Brand Lockup
 * Combines the exact 7-dot 'h' symbol geometry with the official Hutomate wordmark.
 */
export function HutomateSymbol({ className = '' }) {
  return (
    <svg
      className={`hutomate-symbol ${className}`}
      viewBox="0 0 64 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left vertical stem (4 equally spaced dots) */}
      <circle cx="7" cy="7" r="6.8" fill="currentColor" />
      <circle cx="7" cy="31" r="6.8" fill="currentColor" />
      <circle cx="7" cy="55" r="6.8" fill="currentColor" />
      <circle cx="7" cy="79" r="6.8" fill="currentColor" />
      {/* Right descending arch & leg (3 dots) */}
      <circle cx="28.85" cy="44.44" r="6.8" fill="currentColor" />
      <circle cx="50.15" cy="55" r="6.8" fill="currentColor" />
      <circle cx="57" cy="79" r="6.8" fill="currentColor" />
    </svg>
  );
}

export default function HutomateLogo({ className = '' }) {
  return (
    <span className={`hutomate-logo-lockup ${className}`}>
      <HutomateSymbol />
      <img
        src="/images/hutomate-wordmark.png"
        alt="Hutomate"
        className="hutomate-wordmark"
        width={120}
        height={36}
        loading="eager"
        decoding="sync"
      />
    </span>
  );
}
