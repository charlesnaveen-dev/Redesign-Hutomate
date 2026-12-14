import React from 'react';
import './AtmosphericDepthBg.css';

/**
 * Variation 03 — Atmospheric Depth
 * Softer, mist-enveloped interpretation emphasizing sculptural silver-white
 * planetary terrain, delicate light/shadow modulation, and luminous haze.
 */
export default function AtmosphericDepthBg() {
  return (
    <div className="v3-stage">
      <div className="v3-planet-frame">
        <img
          src="/images/planetary-horizon-sculptural.jpg"
          alt=""
          className="v3-planet-img"
          width={1024}
          height={576}
          loading="eager"
          decoding="sync"
        />
        {/* Delicate slow-breathing tonal shadow/light variation over ridges */}
        <div className="v3-terrain-lighting" />
      </div>

      {/* Multi-plane soft lavender & alabaster atmospheric haze */}
      <div className="v3-haze v3-haze--horizon" />
      <div className="v3-haze v3-haze--crest" />
      <div className="v3-haze v3-haze--valley" />
      <div className="v3-haze v3-haze--zenith" />

      {/* Whisper-soft orbital echoes nestled into the atmospheric haze */}
      <svg
        className="v3-orbital-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="v3-arc-grad" x1="30%" y1="72%" x2="96%" y2="20%">
            <stop offset="0%" stopColor="#B8AAE9" stopOpacity="0" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.68" />
            <stop offset="85%" stopColor="#C4B6F2" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#C4B6F2" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="v3-mist-sphere" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F1EDF9" />
            <stop offset="100%" stopColor="#D3CAE6" />
          </radialGradient>

          <radialGradient id="v3-mist-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D6CAF7" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#D6CAF7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#D6CAF7" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path
          d="M 435 592 Q 830 290 1450 326"
          stroke="url(#v3-arc-grad)"
          strokeWidth="0.9"
        />
        <path
          d="M 650 515 Q 995 210 1445 204"
          stroke="url(#v3-arc-grad)"
          strokeWidth="0.75"
          strokeOpacity="0.72"
        />

        {/* Soft frosted spheres floating at staggered atmospheric depths */}
        <g className="v3-orb v3-orb--0">
          <circle cx="565" cy="495" r="14" fill="url(#v3-mist-halo)" />
          <circle cx="565" cy="495" r="4.5" fill="url(#v3-mist-sphere)" />
        </g>

        <g className="v3-orb v3-orb--1">
          <circle cx="775" cy="396" r="24" fill="url(#v3-mist-halo)" />
          <circle cx="775" cy="396" r="9" fill="url(#v3-mist-sphere)" />
        </g>

        <g className="v3-orb v3-orb--2">
          <circle cx="1012" cy="272" r="15" fill="url(#v3-mist-halo)" />
          <circle cx="1012" cy="272" r="4.5" fill="url(#v3-mist-sphere)" />
        </g>

        <g className="v3-orb v3-orb--3">
          <circle cx="1278" cy="264" r="48" fill="url(#v3-mist-halo)" />
          <circle cx="1278" cy="264" r="19" fill="url(#v3-mist-sphere)" />
        </g>

        <g className="v3-orb v3-orb--4">
          <circle cx="1322" cy="148" r="14" fill="url(#v3-mist-halo)" />
          <circle cx="1322" cy="148" r="4" fill="url(#v3-mist-sphere)" />
        </g>
      </svg>

      {/* Seamless warm off-white negative space scrim */}
      <div className="v3-readability-scrim" />
    </div>
  );
}
