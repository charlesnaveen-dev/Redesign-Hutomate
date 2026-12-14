import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import './OpeningIntro.css';

const SYMBOL_DOTS = [
  // Vertical stem (4 dots, top to bottom)
  { id: 'dot-0', cx: 7, cy: 7 },
  { id: 'dot-1', cx: 7, cy: 31 },
  { id: 'dot-2', cx: 7, cy: 55 },
  { id: 'dot-3', cx: 7, cy: 79 },
  // Descending arch (3 dots)
  { id: 'dot-4', cx: 28.85, cy: 44.44 },
  { id: 'dot-5', cx: 50.15, cy: 55 },
  { id: 'dot-6', cx: 57, cy: 79 },
];

/**
 * Hutomate Dark Cinematic Opening Intro + Bottom-Up Hero Landscape Reveal
 *
 * Sequence:
 * 1. Dark charcoal stage & approved 7-dot + wordmark logo reveal (0.00s–2.24s)
 * 2. Brief hold -> warm off-white & lavender light blooms behind logo (2.26s–2.90s)
 * 3. Dark intro dissolves smoothly into the warm-white & lavender atmosphere (2.56s–3.30s)
 * 4. Existing lunar landscape rises progressively from bottom upward via feathered mask (2.66s–3.88s)
 * 5. Existing orbital curves & spheres emerge softly (2.98s–3.92s)
 * 6. Header, eyebrow, line-masked headline, description, CTAs & scroll cue settle cleanly (3.02s–4.28s)
 */
export default function OpeningIntro({
  variation = '02',
  playKey = 0,
  stageRef,
  onComplete,
}) {
  const overlayRef = useRef(null);
  const lockupRef = useRef(null);
  const symbolRef = useRef(null);
  const wordmarkWrapRef = useRef(null);
  const ambientLightRef = useRef(null);
  const symbolGlowRef = useRef(null);
  const sweepRef = useRef(null);
  const portalLightRef = useRef(null);
  const lightWashRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const overlayEl = overlayRef.current;
    const symbolEl = symbolRef.current;
    const wordmarkEl = wordmarkWrapRef.current;
    const stageEl = stageRef?.current || document;
    if (!overlayEl || !symbolEl || !wordmarkEl) return undefined;

    const heroSection = stageEl.querySelector('.hero');

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      const ctx = gsap.context(() => {
        const dots = gsap.utils.toArray('.intro-dot', symbolEl);
        const stemDots = dots.slice(0, 4);
        const archDots = dots.slice(4, 7);

        // Existing homepage DOM elements (no recreation, exact final state restored)
        const headerEl = stageEl.querySelector('.site-header');
        const heroPlanetFrame = stageEl.querySelector('.hero-planet-frame');
        const heroPlanetImg = stageEl.querySelector('.hero-planet-img');
        const heroOrbitEl = stageEl.querySelector('.hero-orbital-canvas');
        const heroGlows = stageEl.querySelectorAll('.hero-atmo-glow');
        const heroEyebrow = stageEl.querySelector('.hero-eyebrow');
        const heroHeadlineLines = stageEl.querySelectorAll('.hero-headline-inner');
        const heroDesc = stageEl.querySelector('.hero-description');
        const heroBtns = stageEl.querySelectorAll('.hero-btn');
        const heroScroll = stageEl.querySelector('.hero-scroll-indicator');

        const allHeroTargets = [
          headerEl,
          heroPlanetFrame,
          heroPlanetImg,
          heroOrbitEl,
          ...heroGlows,
          heroEyebrow,
          ...heroHeadlineLines,
          heroDesc,
          ...heroBtns,
          heroScroll,
        ].filter(Boolean);

        const cleanupHeroOverrides = () => {
          heroSection?.classList.remove('hero--landscape-mask');
          gsap.set(allHeroTargets, { clearProps: 'transform,opacity,clipPath,filter,--landscape-reveal' });
        };

        const lockupStyles = window.getComputedStyle(lockupRef.current);
        const gapPx = parseFloat(lockupStyles.columnGap || lockupStyles.gap || '15') || 15;
        const wordmarkW = wordmarkEl.getBoundingClientRect().width || 180;
        const centerShiftX = (wordmarkW + gapPx) / 2;

        gsap.set(overlayEl, { opacity: 1, pointerEvents: 'auto' });
        gsap.set(dots, { transformOrigin: '50% 50%' });

        // Reduced Motion: skip spatial animations, keep homepage resting state visible underneath
        if (prefersReduced) {
          gsap.set(symbolEl, { x: 0 });
          gsap.set(dots, { opacity: 1, scale: 1, x: 0, y: 0 });
          gsap.set(wordmarkEl, { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)' });
          if (ambientLightRef.current) {
            gsap.set(ambientLightRef.current, { opacity: variation === '02' ? 0.35 : 0 });
          }
          if (lightWashRef.current) gsap.set(lightWashRef.current, { opacity: 0 });
          if (portalLightRef.current) gsap.set(portalLightRef.current, { opacity: 0 });

          gsap
            .timeline({
              onComplete: () => onCompleteRef.current?.(),
            })
            .to({}, { duration: 0.25 })
            .to(overlayEl, {
              opacity: 0,
              duration: 0.36,
              ease: 'power2.out',
              onStart: () => {
                overlayEl.style.pointerEvents = 'none';
              },
            });
          return;
        }

        // Initial concealed states on existing homepage elements (temporary only during GSAP run)
        heroSection?.classList.add('hero--landscape-mask');
        if (heroPlanetFrame) gsap.set(heroPlanetFrame, { '--landscape-reveal': -26 });
        if (heroPlanetImg) gsap.set(heroPlanetImg, { y: 14 });
        if (heroOrbitEl) gsap.set(heroOrbitEl, { opacity: 0 });
        if (heroGlows.length) gsap.set(heroGlows, { opacity: 0 });
        if (headerEl) gsap.set(headerEl, { opacity: 0, y: -10 });
        if (heroEyebrow) gsap.set(heroEyebrow, { opacity: 0, y: 12 });
        if (heroHeadlineLines.length) {
          gsap.set(heroHeadlineLines, {
            opacity: 0,
            yPercent: 104,
            clipPath: 'inset(0 0 100% 0)',
          });
        }
        if (heroDesc) gsap.set(heroDesc, { opacity: 0, y: 14 });
        if (heroBtns.length) gsap.set(heroBtns, { opacity: 0, y: 12 });
        if (heroScroll) gsap.set(heroScroll, { opacity: 0, y: 8 });

        // Initial logo assembly states
        gsap.set(symbolEl, { x: centerShiftX });
        gsap.set(wordmarkEl, { opacity: 0, x: -10, clipPath: 'inset(0 100% 0 0)' });
        if (portalLightRef.current) gsap.set(portalLightRef.current, { opacity: 0, scale: 0.35 });
        if (lightWashRef.current) gsap.set(lightWashRef.current, { opacity: 0 });

        const appendTransitionAndHeroReveal = (tl, t0) => {
          // 1. Subtle atmospheric light blooms behind the completed logo
          if (portalLightRef.current) {
            tl.to(
              portalLightRef.current,
              {
                opacity: 0.9,
                scale: 1.25,
                duration: 0.62,
                ease: 'power2.inOut',
              },
              t0
            );
          }

          // 2. Warm-white & lavender atmospheric wash bridges dark charcoal into daylight sky
          if (lightWashRef.current) {
            tl.to(
              lightWashRef.current,
              {
                opacity: 1,
                duration: 0.64,
                ease: 'power2.inOut',
              },
              t0 + 0.14
            );
          }

          // 3. Logo dissolves cleanly into the emerging light
          tl.to(
            lockupRef.current,
            {
              opacity: 0,
              scale: 1.03,
              duration: 0.42,
              ease: 'power2.inOut',
            },
            t0 + 0.16
          );

          if (symbolGlowRef.current) {
            tl.to(
              symbolGlowRef.current,
              {
                opacity: 0,
                duration: 0.35,
                ease: 'power2.out',
              },
              t0 + 0.14
            );
          }

          // 4. Intro overlay fades smoothly out to uncover the warm-white hero canvas
          tl.to(
            overlayEl,
            {
              opacity: 0,
              duration: 0.72,
              ease: 'power2.inOut',
              onStart: () => {
                overlayEl.style.pointerEvents = 'none';
              },
            },
            t0 + 0.36
          );

          // 5. Existing lunar landscape rises progressively from the bottom upward
          if (heroPlanetFrame) {
            tl.to(
              heroPlanetFrame,
              {
                '--landscape-reveal': 106,
                duration: 1.24,
                ease: 'power3.out',
              },
              t0 + 0.38
            );
          }

          if (heroPlanetImg) {
            tl.to(
              heroPlanetImg,
              {
                y: 0,
                duration: 1.28,
                ease: 'power3.out',
              },
              t0 + 0.38
            );
          }

          // 6. Soft lavender horizon glow & orbital curves/spheres emerge naturally
          if (heroGlows.length) {
            tl.to(
              heroGlows,
              {
                opacity: 1,
                duration: 0.96,
                ease: 'power2.out',
              },
              t0 + 0.56
            );
          }

          if (heroOrbitEl) {
            tl.to(
              heroOrbitEl,
              {
                opacity: 0.88,
                duration: 0.98,
                ease: 'power2.out',
              },
              t0 + 0.76
            );
          }

          // 7. Coordinated typography & navigation entrance
          if (headerEl) {
            tl.to(
              headerEl,
              {
                opacity: 1,
                y: 0,
                duration: 0.62,
                ease: 'power3.out',
              },
              t0 + 0.74
            );
          }

          if (heroEyebrow) {
            tl.to(
              heroEyebrow,
              {
                opacity: 1,
                y: 0,
                duration: 0.52,
                ease: 'power3.out',
              },
              t0 + 0.86
            );
          }

          if (heroHeadlineLines.length) {
            tl.to(
              heroHeadlineLines,
              {
                opacity: 1,
                yPercent: 0,
                clipPath: 'inset(0 0 0% 0)',
                duration: 0.76,
                stagger: 0.12,
                ease: 'power4.out',
              },
              t0 + 0.96
            );
          }

          if (heroDesc) {
            tl.to(
              heroDesc,
              {
                opacity: 1,
                y: 0,
                duration: 0.62,
                ease: 'power3.out',
              },
              t0 + 1.24
            );
          }

          if (heroBtns.length) {
            tl.to(
              heroBtns,
              {
                opacity: 1,
                y: 0,
                duration: 0.54,
                stagger: 0.1,
                ease: 'power3.out',
              },
              t0 + 1.4
            );
          }

          if (heroScroll) {
            tl.to(
              heroScroll,
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power2.out',
              },
              t0 + 1.56
            );
          }
        };

        if (variation === '01') {
          gsap.set(stemDots, (i) => ({
            opacity: 0,
            scale: 0.25,
            y: (i - 1.5) * -6,
          }));
          gsap.set(archDots, {
            opacity: 0,
            scale: 0.25,
            x: -10,
            y: -5,
          });

          const tl = gsap.timeline({
            onComplete: () => {
              cleanupHeroOverrides();
              onCompleteRef.current?.();
            },
            onInterrupt: cleanupHeroOverrides,
          });

          tl.to(
            stemDots,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.44,
              stagger: 0.075,
              ease: 'power3.out',
            },
            0.12
          )
            .to(
              archDots,
              {
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                duration: 0.46,
                stagger: 0.085,
                ease: 'power3.out',
              },
              0.4
            )
            .to(
              symbolEl,
              {
                x: 0,
                duration: 0.56,
                ease: 'power3.inOut',
              },
              0.88
            )
            .to(
              wordmarkEl,
              {
                opacity: 1,
                x: 0,
                clipPath: 'inset(0 0% 0 0)',
                duration: 0.56,
                ease: 'power3.out',
              },
              0.96
            );

          appendTransitionAndHeroReveal(tl, 1.88);
        } else {
          // ===================================================================
          // APPROVED DARK CINEMATIC LOGO REVEAL + CONTINUOUS BOTTOM-UP REVEAL
          // ===================================================================
          gsap.set(stemDots, (i) => ({
            opacity: 0,
            scale: 0.32,
            y: (i - 1.5) * -7,
          }));
          gsap.set(archDots, {
            opacity: 0,
            scale: 0.32,
            x: -11,
            y: -6,
          });
          if (ambientLightRef.current) {
            gsap.set(ambientLightRef.current, { opacity: 0, scale: 0.84 });
          }
          if (symbolGlowRef.current) {
            gsap.set(symbolGlowRef.current, { opacity: 0, scale: 0.72, x: centerShiftX });
          }

          const tl = gsap.timeline({
            onComplete: () => {
              cleanupHeroOverrides();
              onCompleteRef.current?.();
            },
            onInterrupt: cleanupHeroOverrides,
          });

          if (ambientLightRef.current) {
            tl.to(
              ambientLightRef.current,
              {
                opacity: 0.42,
                scale: 1,
                duration: 0.85,
                ease: 'power2.out',
              },
              0.05
            );
          }

          if (symbolGlowRef.current) {
            tl.to(
              symbolGlowRef.current,
              {
                opacity: 0.38,
                scale: 1,
                duration: 0.75,
                ease: 'power2.out',
              },
              0.16
            );
          }

          tl.to(
            stemDots,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.08,
              ease: 'power4.out',
            },
            0.18
          )
            .to(
              archDots,
              {
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                duration: 0.54,
                stagger: 0.09,
                ease: 'power4.out',
              },
              0.48
            )
            .to(
              symbolEl,
              {
                x: 0,
                duration: 0.62,
                ease: 'power3.inOut',
              },
              1.02
            );

          if (symbolGlowRef.current) {
            tl.to(
              symbolGlowRef.current,
              {
                x: 0,
                opacity: 0.22,
                duration: 0.62,
                ease: 'power3.inOut',
              },
              1.02
            );
          }

          tl.to(
            wordmarkEl,
            {
              opacity: 1,
              x: 0,
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.6,
              ease: 'power3.out',
            },
            1.1
          );

          if (sweepRef.current) {
            tl.fromTo(
              sweepRef.current,
              { xPercent: -75, opacity: 0 },
              {
                xPercent: 85,
                opacity: 0.72,
                duration: 0.62,
                ease: 'power2.inOut',
              },
              1.58
            ).to(
              sweepRef.current,
              {
                opacity: 0,
                duration: 0.24,
                ease: 'power1.out',
              },
              1.98
            );
          }

          tl.to(
            lockupRef.current,
            {
              filter: 'drop-shadow(0 0 14px rgba(215, 205, 246, 0.28))',
              duration: 0.34,
              ease: 'power2.out',
              yoyo: true,
              repeat: 1,
            },
            1.62
          );

          appendTransitionAndHeroReveal(tl, 2.28);
        }
      }, stageEl);

      return () => {
        ctx.revert();
      };
    } catch {
      onCompleteRef.current?.({ failed: true });
      return undefined;
    }
  }, [variation, playKey, stageRef]);

  return (
    <div
      ref={overlayRef}
      className={`intro-overlay intro-overlay--${variation}`}
      role="presentation"
      aria-hidden="true"
    >
      {variation === '02' && (
        <>
          <div ref={ambientLightRef} className="intro-ambient-light" />
          <div className="intro-vignette" />
        </>
      )}

      <div ref={portalLightRef} className="intro-portal-light" />
      <div ref={lightWashRef} className="intro-light-wash" />

      <div className="intro-stage">
        {variation === '02' && <div ref={symbolGlowRef} className="intro-symbol-glow" />}

        <div ref={lockupRef} className="intro-lockup">
          {/* Exact 7-dot Hutomate SVG Symbol */}
          <svg
            ref={symbolRef}
            className="intro-symbol"
            viewBox="0 0 64 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {SYMBOL_DOTS.map((dot) => (
              <circle
                key={dot.id}
                className="intro-dot"
                cx={dot.cx}
                cy={dot.cy}
                r="6.8"
                fill="#FFFFFF"
              />
            ))}
          </svg>

          {/* Exact Hutomate Wordmark rendered crisp white */}
          <div ref={wordmarkWrapRef} className="intro-wordmark-wrap">
            <img
              src="/images/hutomate-wordmark.png"
              alt=""
              className="intro-wordmark"
              width={203}
              height={61}
              loading="eager"
              decoding="sync"
            />
          </div>

          {variation === '02' && <div ref={sweepRef} className="intro-light-sweep" />}
        </div>
      </div>
    </div>
  );
}
