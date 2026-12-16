import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../HeroSection';
import BeyondAutomationSection from './BeyondAutomationSection';
import { SETTLED_BEYOND_ARCS } from './orbitalGeometry';
import './ConceptBCircularAperture.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Concept B — Circular Aperture Reveal (Refined)
 *
 * Smooth, GPU-composited scroll-synchronized circular reveal:
 * - Initial scroll keeps the Hero intact while a warm-white feathered circular veil
 *   opens organically from the center (`transform: scale` with zero gradient repaints).
 * - A synchronized hairline optical rim expands smoothly with the feathered opening.
 * - Beyond Automation is clipped strictly inside the solid warm-white core of the veil
 *   so no hard edge ever appears, while its concentric arcs draw smoothly into place
 *   and the eyebrow, headline, and supporting sentence settle in controlled sequence.
 */
export default function ConceptBCircularAperture({
  onNavigate,
  introControlled = false,
  opticsRef,
  orbitalExitRef,
  contentExitRef,
  atmosphereRef,
  arcExitRefs,
  scatterWordRefs,
  scatterRestRefs,
  embeddedInFlow = false,
}) {
  const rootRef = useRef(null);
  const heroLayerRef = useRef(null);
  const heroScrollProgressRef = useRef(0);
  const veilRef = useRef(null);
  const apertureRimRef = useRef(null);
  const apertureLayerRef = useRef(null);

  const beyondSectionRef = useRef(null);
  const beyondSvgRef = useRef(null);
  const arcRefs = useRef([]);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const supportingRef = useRef(null);

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const heroLayerEl = heroLayerRef.current;
    const veilEl = veilRef.current;
    const apertureRimEl = apertureRimRef.current;
    const apertureLayerEl = apertureLayerRef.current;
    const beyondEl = beyondSectionRef.current;
    const beyondSvgEl = beyondSvgRef.current;
    if (!rootEl || !heroLayerEl || !veilEl || !apertureLayerEl || !beyondEl || !beyondSvgEl) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const heroInnerEl = heroLayerEl.querySelector('.hero-inner');
      const arcs = arcRefs.current.filter(Boolean);
      const eyebrowEl = eyebrowRef.current;
      const headlineEl = headlineRef.current;
      const supportingEl = supportingRef.current;

      // Initial GPU-ready states (no CSS mask toggling mid-scroll)
      gsap.set(veilEl, { scale: 0, opacity: 0, transformOrigin: '50% 50%' });
      if (apertureRimEl) {
        gsap.set(apertureRimEl, { scale: 0.04, opacity: 0, transformOrigin: '50% 50%' });
      }
      gsap.set(apertureLayerEl, {
        clipPath: 'circle(0% at 50% 50%)',
        webkitClipPath: 'circle(0% at 50% 50%)',
      });

      // Prepare incomplete circular arcs to draw smoothly along their perimeter
      arcs.forEach((pathEl, idx) => {
        const len = SETTLED_BEYOND_ARCS[idx]?.length || 400;
        gsap.set(pathEl, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.set(beyondSvgEl, { opacity: 0.9, rotate: -4, transformOrigin: '50% 50%' });
      gsap.set(eyebrowEl, { opacity: 0, y: isMobile ? 10 : 12 });
      gsap.set(headlineEl, { opacity: 0, y: isMobile ? 14 : 20 });
      gsap.set(supportingEl, { opacity: 0, y: isMobile ? 10 : 16 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            heroScrollProgressRef.current = self.progress;
            // Keep Hero CTAs interactive while Hero is unobstructed
            apertureLayerEl.style.pointerEvents = self.progress > 0.5 ? 'auto' : 'none';

            // Exclude occluded Hero controls from keyboard tab order & assistive tree once covered
            const heroOccluded = self.progress >= 0.82;
            heroLayerEl.inert = heroOccluded;
            if (heroOccluded) {
              heroLayerEl.setAttribute('aria-hidden', 'true');
            } else {
              heroLayerEl.removeAttribute('aria-hidden');
            }
          },
        },
      });

      // 1. Feathered warm-white circular veil awakens naturally at the center (0.02 -> 0.14)
      tl.to(
        veilEl,
        {
          opacity: 1,
          duration: 0.12,
          ease: 'sine.out',
        },
        0.02
      );

      // 2. Smooth continuous expansion on GPU compositor (0.04 -> 0.78)
      tl.to(
        veilEl,
        {
          scale: 2.6,
          duration: 0.74,
          ease: 'sine.inOut',
        },
        0.04
      );

      // Synchronized hairline optical aperture ring expands along the feathered boundary
      if (apertureRimEl) {
        tl.to(
          apertureRimEl,
          {
            opacity: 0.62,
            duration: 0.14,
            ease: 'sine.out',
          },
          0.05
        )
          .to(
            apertureRimEl,
            {
              scale: 1.92,
              duration: 0.7,
              ease: 'sine.inOut',
            },
            0.05
          )
          .to(
            apertureRimEl,
            {
              opacity: 0,
              duration: 0.24,
              ease: 'sine.in',
            },
            0.52
          );
      }

      // Beyond Automation layer clips strictly inside the veil's solid warm-white core
      tl.to(
        apertureLayerEl,
        {
          clipPath: 'circle(82% at 50% 50%)',
          webkitClipPath: 'circle(82% at 50% 50%)',
          duration: 0.68,
          ease: 'sine.inOut',
        },
        0.1
      );

      // Hero foreground copy lifts and clears cleanly before the expanding rim crosses text edges
      if (heroInnerEl) {
        tl.to(
          heroInnerEl,
          {
            opacity: 0,
            y: isMobile ? -14 : -22,
            duration: 0.3,
            ease: 'sine.out',
          },
          0.12
        );
      }

      // Planetary horizon atmosphere remains intact around the opening portal, then fades softly
      tl.to(
        heroLayerEl,
        {
          opacity: 0,
          duration: 0.36,
          ease: 'sine.inOut',
        },
        0.46
      );

      // 3. Circular arcs draw cleanly into their settled geometry inside the opening aperture
      arcs.forEach((pathEl, idx) => {
        tl.to(
          pathEl,
          {
            strokeDashoffset: 0,
            duration: 0.38 + idx * 0.03,
            ease: 'power2.out',
          },
          0.3 + idx * 0.04
        );
      });

      tl.to(
        beyondSvgEl,
        {
          opacity: 1,
          rotate: 0,
          duration: 0.5,
          ease: 'sine.out',
        },
        0.32
      );

      // 4. Controlled editorial typography sequence: Eyebrow -> Headline -> Supporting sentence
      tl.to(
        eyebrowEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: 'power2.out',
        },
        0.48
      )
        .to(
          headlineEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          0.56
        )
        .to(
          supportingEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          0.68
        );

      return () => {
        apertureLayerEl.style.pointerEvents = '';
        heroLayerEl.inert = false;
        heroLayerEl.removeAttribute('aria-hidden');
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`concept-b-root ${embeddedInFlow ? 'concept-b-root--in-flow' : ''}`.trim()}
    >
      <div className="concept-b-sticky">
        {/* Layer 1: Intact Hero */}
        <div ref={heroLayerRef} className="concept-b-hero-layer">
          <HeroSection
            onNavigate={onNavigate}
            introControlled={introControlled}
            scrollProgressRef={heroScrollProgressRef}
          />
        </div>

        {/* Layer 2: GPU-composited feathered circular veil + synchronized hairline optical rim */}
        <div ref={opticsRef} className="concept-b-optics" aria-hidden="true">
          <div ref={veilRef} className="concept-b-veil" />
          <svg
            ref={apertureRimRef}
            className="concept-b-aperture-rim"
            viewBox="0 0 800 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="concept-b-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6D5CD2" stopOpacity="0.62" />
                <stop offset="50%" stopColor="#85A1F6" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#8B7CE0" stopOpacity="0.58" />
              </linearGradient>
            </defs>
            <circle
              cx="400"
              cy="400"
              r="380"
              stroke="url(#concept-b-rim-grad)"
              strokeWidth="1.35"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Layer 3: Beyond Automation revealed smoothly inside the lit core */}
        <div ref={apertureLayerRef} className="concept-b-aperture-layer">
          <BeyondAutomationSection
            sectionRef={beyondSectionRef}
            svgRef={beyondSvgRef}
            arcRefs={arcRefs}
            arcExitRefs={arcExitRefs}
            eyebrowRef={eyebrowRef}
            headlineRef={headlineRef}
            supportingRef={supportingRef}
            orbitalExitRef={orbitalExitRef}
            contentExitRef={contentExitRef}
            atmosphereRef={atmosphereRef}
            scatterWordRefs={scatterWordRefs}
            scatterRestRefs={scatterRestRefs}
            className="concept-b-beyond"
          />
        </div>
      </div>
    </div>
  );
}
