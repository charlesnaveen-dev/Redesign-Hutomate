import React from 'react';
import './CinematicHorizonBg.css';

/**
 * Variation 01 — Cinematic Horizon
 * Deeper, steeper planetary horizon framing with sculpted silver micro-relief,
 * aligned soft lavender atmospheric limb illumination, and slow terminator drift.
 */
export default function CinematicHorizonBg() {
  return (
    <div className="v1-stage">
      <div className="v1-planet-frame">
        <img
          src="/images/planetary-horizon.jpg"
          alt=""
          className="v1-planet-img"
          width={1024}
          height={576}
          loading="eager"
          decoding="sync"
        />
        {/* Slow moving solar terminator highlight across silver crater ridges */}
        <div className="v1-terminator-sweep" />
      </div>

      {/* Atmospheric lavender glow positioned cleanly along the upper planetary rim */}
      <div className="v1-limb-glow" />
      <div className="v1-sky-diffusion" />

      {/* Restrained high-altitude orbital horizon skimmers */}
      <svg
        className="v1-horizon-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="v1-skimmer-arc" x1="25%" y1="68%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#9E8FD8" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="88%" stopColor="#B8A6EE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#B8A6EE" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="v1-sphere" cx="34%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#EFEBF9" />
            <stop offset="100%" stopColor="#B5AAD0" />
          </radialGradient>

          <radialGradient id="v1-sphere-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D3C6F5" stopOpacity="0.58" />
            <stop offset="70%" stopColor="#D3C6F5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#D3C6F5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path
          d="M 620 405 Q 1030 165 1455 198"
          stroke="url(#v1-skimmer-arc)"
          strokeWidth="0.9"
        />

        <g className="v1-satellite v1-satellite--a">
          <circle cx="945" cy="248" r="18" fill="url(#v1-sphere-halo)" />
          <circle cx="945" cy="248" r="6" fill="url(#v1-sphere)" />
        </g>
        <g className="v1-satellite v1-satellite--b">
          <circle cx="1312" cy="186" r="36" fill="url(#v1-sphere-halo)" />
          <circle cx="1312" cy="186" r="13.5" fill="url(#v1-sphere)" />
        </g>
      </svg>

      {/* Expansive warm off-white left readability mist */}
      <div className="v1-readability-scrim" />
    </div>
  );
}
