import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../HeroSection';
import BeyondAutomationSection from './BeyondAutomationSection';
import { HERO_ORIGIN_ARCS, SETTLED_BEYOND_ARCS } from './orbitalGeometry';
import './ConceptAOrbitalMorph.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_NODE_TRAVEL = [
  { selector: '.orbital-node--1', x: -115, y: 78 },
  { selector: '.orbital-node--2', x: -138, y: 66 },
  { selector: '.orbital-node--3', x: -155, y: 52 },
  { selector: '.orbital-node--4', x: -170, y: 64 },
  { selector: '.orbital-node--5', x: -146, y: 34 },
  { selector: '.orbital-node--6', x: -190, y: 42 },
  { selector: '.orbital-node--7', x: -165, y: 76 },
];

/**
 * Concept A — Orbital Morph Transition
 *
 * Natural 2-section flow (no scroll hijacking or long pinning):
 * - Existing hero scrolls upward naturally while its atmosphere dissolves softly into #FAF9F6.
 * - Hero orbital lines extend and its 7 spherical nodes glide along their trajectories.
 * - A viewport-aligned orbital bridge morphs the wide planetary trajectories (`attr: { d }`)
 *   into the incomplete circular arcs of Beyond Automation, handing off 1:1 into the settled section.
 */
export default function ConceptAOrbitalMorph({ onNavigate }) {
  const rootRef = useRef(null);
  const heroWrapRef = useRef(null);
  const morphStageRef = useRef(null);
  const morphSvgRef = useRef(null);
  const morphPathRefs = useRef([]);
  const morphTracerRefs = useRef([]);

  const beyondSectionRef = useRef(null);
  const beyondSvgRef = useRef(null);
  const beyondEyebrowRef = useRef(null);
  const beyondHeadlineRef = useRef(null);
  const beyondSupportingRef = useRef(null);

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const heroWrapEl = heroWrapRef.current;
    const morphSvgEl = morphSvgRef.current;
    const beyondEl = beyondSectionRef.current;
    const beyondSvgEl = beyondSvgRef.current;
    if (!rootEl || !heroWrapEl || !morphSvgEl || !beyondEl || !beyondSvgEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;

      const heroPlanetFrame = heroWrapEl.querySelector('.hero-planet-frame');
      const heroGlows = heroWrapEl.querySelectorAll('.hero-atmo-glow');
      const heroScrim = heroWrapEl.querySelector('.hero-readability-scrim');
      const heroOrbitCanvas = heroWrapEl.querySelector('.hero-orbital-canvas');
      const heroContent = heroWrapEl.querySelector('.hero-content');
      const heroScrollCue = heroWrapEl.querySelector('.hero-scroll-indicator');
      const heroNodes = HERO_NODE_TRAVEL.map((item) => ({
        ...item,
        el: heroWrapEl.querySelector(item.selector),
      })).filter((n) => n.el);

      const morphPaths = morphPathRefs.current.filter(Boolean);
      const morphTracers = morphTracerRefs.current.filter(Boolean);
      const eyebrowEl = beyondEyebrowRef.current;
      const headlineEl = beyondHeadlineRef.current;
      const supportingEl = beyondSupportingRef.current;

      // Initialize morph paths in their wide hero-aligned orbital trajectories
      morphPaths.forEach((pathEl, idx) => {
        const originD = HERO_ORIGIN_ARCS[idx];
        const settledArc = SETTLED_BEYOND_ARCS[idx];
        gsap.set(pathEl, {
          attr: { d: originD },
          strokeDasharray: settledArc.length * 1.45,
          strokeDashoffset: settledArc.length * 0.28,
        });
      });

      gsap.set(morphSvgEl, {
        opacity: 0,
        x: isMobile ? 22 : 96,
        y: isMobile ? -44 : -52,
        scale: isMobile ? 1.12 : 1.16,
        transformOrigin: '50% 50%',
      });

      gsap.set(morphTracers, { opacity: 0, scale: 0.75, transformOrigin: '50% 50%' });
      gsap.set(beyondSvgEl, { opacity: 0 });
      gsap.set([eyebrowEl, headlineEl], { opacity: 0, y: isMobile ? 18 : 26 });
      gsap.set(supportingEl, { opacity: 0, y: isMobile ? 14 : 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroWrapEl,
          start: 'top top',
          endTrigger: beyondEl,
          end: 'top top',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Instant 1:1 pixel swap only once Beyond Automation reaches its resting top-aligned frame
            const settled = self.progress >= 0.992;
            gsap.set(beyondSvgEl, { opacity: settled ? 1 : 0 });
            gsap.set(morphSvgEl, { visibility: settled ? 'hidden' : 'visible' });
          },
        },
      });

      // 1. Hero exits naturally as user scrolls down (no box-shrinking, clean atmospheric dissolve)
      if (heroContent) {
        tl.to(
          heroContent,
          {
            y: isMobile ? -28 : -44,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.in',
          },
          0
        );
      }

      if (heroScrollCue) {
        tl.to(
          heroScrollCue,
          {
            opacity: 0,
            y: -14,
            duration: 0.22,
            ease: 'power1.out',
          },
          0
        );
      }

      if (heroPlanetFrame) {
        tl.to(
          heroPlanetFrame,
          {
            opacity: 0,
            y: isMobile ? -18 : -32,
            duration: 0.54,
            ease: 'power2.inOut',
          },
          0.04
        );
      }

      if (heroGlows.length) {
        tl.to(
          heroGlows,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power1.out',
          },
          0.08
        );
      }

      if (heroScrim) {
        tl.to(
          heroScrim,
          {
            opacity: 0,
            duration: 0.48,
            ease: 'power1.out',
          },
          0.08
        );
      }

      // 2. Hero floating spherical nodes drift subtly along their orbital paths and dematerialize
      heroNodes.forEach((node, idx) => {
        tl.to(
          node.el,
          {
            x: isMobile ? node.x * 0.55 : node.x,
            y: isMobile ? node.y * 0.55 : node.y,
            opacity: 0,
            scale: 0.68,
            duration: 0.46,
            ease: 'power2.inOut',
          },
          0.02 + idx * 0.015
        );
      });

      // Hero SVG orbital canvas crossfades smoothly into the viewport-aligned morphing arcs
      if (heroOrbitCanvas) {
        tl.to(
          heroOrbitCanvas,
          {
            x: isMobile ? -18 : -42,
            y: isMobile ? 28 : 42,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.inOut',
          },
          0.1
        );
      }

      // 3. Morphing orbital bridge emerges and carries the curves into center stage
      tl.to(
        morphSvgEl,
        {
          opacity: 1,
          duration: 0.24,
          ease: 'power2.out',
        },
        0.1
      ).to(
        morphSvgEl,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.72,
          ease: 'power2.inOut',
        },
        0.16
      );

      // Subtle orbital node echoes travel inward and dissolve before settling
      morphTracers.forEach((tracer, idx) => {
        tl.to(
          tracer,
          {
            opacity: 0.78,
            scale: 1,
            duration: 0.18,
            ease: 'power2.out',
          },
          0.16 + idx * 0.04
        ).to(
          tracer,
          {
            x: idx === 0 ? -120 : idx === 1 ? 85 : -70,
            y: idx === 0 ? 110 : idx === 1 ? -95 : 130,
            opacity: 0,
            scale: 0.55,
            duration: 0.38,
            ease: 'power2.in',
          },
          0.34 + idx * 0.04
        );
      });

      // 4. True cubic Bezier path morph: wide hero trajectories -> Beyond Automation circular arcs
      morphPaths.forEach((pathEl, idx) => {
        const settledArc = SETTLED_BEYOND_ARCS[idx];
        tl.to(
          pathEl,
          {
            attr: { d: settledArc.d },
            strokeDashoffset: 0,
            duration: 0.68,
            ease: 'power2.inOut',
          },
          0.18 + idx * 0.02
        );
      });

      // 5. Controlled sequential typography entrance as the circular composition settles
      tl.to(
        eyebrowEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power3.out',
        },
        0.58
      )
        .to(
          headlineEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.26,
            ease: 'power3.out',
          },
          0.64
        )
        .to(
          supportingEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: 'power3.out',
          },
          0.76
        );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="concept-a-root">
      {/* Sticky viewport-aligned Orbital Morph Bridge (pointer-events: none, zero scroll hijacking) */}
      <div className="concept-a-bridge-layer" aria-hidden="true">
        <div ref={morphStageRef} className="concept-a-bridge-sticky">
          <div className="concept-a-bridge-stage">
            <svg
              ref={morphSvgRef}
              className="beyond-orbital-svg concept-a-morph-svg"
              viewBox="0 0 800 800"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="morph-arc-lavender" x1="15%" y1="10%" x2="88%" y2="82%">
                  <stop offset="0%" stopColor="#9D8EDB" stopOpacity="0.16" />
                  <stop offset="35%" stopColor="#8F7FD1" stopOpacity="0.68" />
                  <stop offset="72%" stopColor="#B8AAE9" stopOpacity="0.54" />
                  <stop offset="100%" stopColor="#9D8EDB" stopOpacity="0.12" />
                </linearGradient>

                <linearGradient id="morph-arc-mist" x1="0%" y1="40%" x2="100%" y2="10%">
                  <stop offset="0%" stopColor="#C7B9EE" stopOpacity="0.08" />
                  <stop offset="50%" stopColor="#9D8EDB" stopOpacity="0.46" />
                  <stop offset="100%" stopColor="#C7B9EE" stopOpacity="0.12" />
                </linearGradient>

                <linearGradient id="morph-arc-neutral" x1="12%" y1="80%" x2="88%" y2="65%">
                  <stop offset="0%" stopColor="#5B5B60" stopOpacity="0.1" />
                  <stop offset="48%" stopColor="#5B5B60" stopOpacity="0.4" />
                  <stop offset="85%" stopColor="#8E86AE" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#5B5B60" stopOpacity="0.08" />
                </linearGradient>

                <linearGradient id="morph-arc-lavender-soft" x1="20%" y1="20%" x2="30%" y2="85%">
                  <stop offset="0%" stopColor="#9D8EDB" stopOpacity="0.12" />
                  <stop offset="52%" stopColor="#7A7390" stopOpacity="0.46" />
                  <stop offset="100%" stopColor="#9D8EDB" stopOpacity="0.1" />
                </linearGradient>

                <linearGradient id="morph-arc-neutral-soft" x1="70%" y1="40%" x2="90%" y2="85%">
                  <stop offset="0%" stopColor="#777777" stopOpacity="0.08" />
                  <stop offset="55%" stopColor="#777777" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#9D8EDB" stopOpacity="0.08" />
                </linearGradient>

                <radialGradient id="morph-tracer-sphere" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="60%" stopColor="#ECE9F6" />
                  <stop offset="100%" stopColor="#C5BDD8" />
                </radialGradient>
              </defs>

              {SETTLED_BEYOND_ARCS.map((arc, idx) => {
                const gradientId = arc.stroke.replace('beyond-arc-', 'morph-arc-');
                return (
                  <path
                    key={arc.id}
                    ref={(el) => {
                      morphPathRefs.current[idx] = el;
                    }}
                    className="beyond-arc-path"
                    d={HERO_ORIGIN_ARCS[idx]}
                    stroke={gradientId}
                    strokeWidth={arc.strokeWidth}
                    strokeOpacity={arc.opacity}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Subtle spherical node echoes bridging the hero's floating orbs into pure linework */}
              <circle
                ref={(el) => {
                  morphTracerRefs.current[0] = el;
                }}
                cx="592"
                cy="218"
                r="6.5"
                fill="url(#morph-tracer-sphere)"
              />
              <circle
                ref={(el) => {
                  morphTracerRefs.current[1] = el;
                }}
                cx="396"
                cy="182"
                r="4.2"
                fill="url(#morph-tracer-sphere)"
              />
              <circle
                ref={(el) => {
                  morphTracerRefs.current[2] = el;
                }}
                cx="640"
                cy="332"
                r="4.8"
                fill="url(#morph-tracer-sphere)"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Normal-flow Sections: Existing Hero + Beyond Automation */}
      <div className="concept-a-flow">
        <div ref={heroWrapRef} className="concept-a-hero-wrap">
          <HeroSection onNavigate={onNavigate} introControlled={false} />
        </div>

        <BeyondAutomationSection
          sectionRef={beyondSectionRef}
          svgRef={beyondSvgRef}
          eyebrowRef={beyondEyebrowRef}
          headlineRef={beyondHeadlineRef}
          supportingRef={beyondSupportingRef}
          className="concept-a-beyond"
        />
      </div>
    </div>
  );
}
