import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ConceptBCircularAperture from '../beyond/ConceptBCircularAperture';
import OurCapabilitiesSection from '../capabilities/OurCapabilitiesSection';
import OurApproachSection from '../approach/OurApproachSection';
import IndustriesSection from '../industries/IndustriesSection';
import './HomeScrollExperience.css';

gsap.registerPlugin(ScrollTrigger);

const SCATTER_VECTORS = [
  { key: 'automation', x: -88, y: -64, mobileScale: 0.48, delay: 0.03 },
  { key: 'intelligence', x: 74, y: -92, mobileScale: 0.48, delay: 0.05 },
  { key: 'connected', x: 124, y: -18, mobileScale: 0.45, delay: 0.07 },
  { key: 'systems', x: -112, y: 42, mobileScale: 0.45, delay: 0.06 },
  { key: 'workflows', x: 94, y: 56, mobileScale: 0.48, delay: 0.08 },
];

const ORBITAL_EXIT_ARC_MOTION = [
  { scale: 1.24, rotate: 9, x: 18, y: -32 },
  { scale: 1.32, rotate: -11, x: -14, y: -44 },
  { scale: 1.18, rotate: 7, x: 8, y: 22 },
  { scale: 1.26, rotate: -9, x: -22, y: -14 },
  { scale: 1.35, rotate: 13, x: 24, y: 18 },
];

/**
 * Continuous Hybrid Lavender Homepage Scroll Experience:
 * Hero (Lavender Planetary)
 * -> Beyond Automation (#F3EFFB, Light Lavender-Alabaster)
 * -> Our Capabilities (#070A1C, Deep Midnight Indigo Cinematic)
 * -> Our Approach (#EFEBF9, Light Lavender-Periwinkle)
 * -> Industries (#06091A, Deep Obsidian-Indigo Cinematic)
 */
export default function HomeScrollExperience({ onNavigate, introControlled = false }) {
  const stageRef = useRef(null);
  const beyondOpticsRef = useRef(null);
  const beyondOrbitalExitRef = useRef(null);
  const beyondContentExitRef = useRef(null);
  const beyondAtmosphereRef = useRef(null);
  const beyondArcExitRefs = useRef([]);
  const beyondScatterWordRefs = useRef({});
  const beyondScatterRestRefs = useRef([]);

  const capabilitiesSectionRef = useRef(null);
  const capEyebrowRef = useRef(null);
  const capHeadingRef = useRef(null);
  const capSupportingRef = useRef(null);
  const capItemTextRefs = useRef([]);
  const capItemRuleRefs = useRef([]);

  const approachSectionRef = useRef(null);
  const approachEyebrowRef = useRef(null);
  const approachHeadingRef = useRef(null);
  const approachLinePathRefs = useRef([]);
  const approachStageTitleRefs = useRef([]);
  const approachStageDescriptionRefs = useRef([]);

  const industriesSectionRef = useRef(null);
  const industriesEyebrowRef = useRef(null);
  const industriesHeadingRef = useRef(null);
  const industriesSupportingRef = useRef(null);
  const industriesShowcaseHeadingRef = useRef(null);
  const industriesItemRefs = useRef([]);

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    const opticsEl = beyondOpticsRef.current;
    const orbitalExitEl = beyondOrbitalExitRef.current;
    const contentExitEl = beyondContentExitRef.current;
    const atmosphereEl = beyondAtmosphereRef.current;
    const capabilitiesEl = capabilitiesSectionRef.current;
    const approachEl = approachSectionRef.current;
    const industriesEl = industriesSectionRef.current;

    if (!stageEl || !capabilitiesEl || !approachEl || !industriesEl) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const eyebrowEl = capEyebrowRef.current;
      const headingEl = capHeadingRef.current;
      const supportingEl = capSupportingRef.current;
      const itemTexts = capItemTextRefs.current;
      const itemRules = capItemRuleRefs.current;
      const approachEyebrowEl = approachEyebrowRef.current;
      const approachHeadingEl = approachHeadingRef.current;
      const approachLinePaths = approachLinePathRefs.current.filter(Boolean);
      const approachStageTitles = approachStageTitleRefs.current;
      const approachStageDescriptions = approachStageDescriptionRefs.current;
      const industriesEyebrowEl = industriesEyebrowRef.current;
      const industriesHeadingEl = industriesHeadingRef.current;
      const industriesSupportingEl = industriesSupportingRef.current;
      const industriesShowcaseHeadingEl = industriesShowcaseHeadingRef.current;
      const industriesItems = industriesItemRefs.current;
      const arcExits = beyondArcExitRefs.current.filter(Boolean);
      const restWords = beyondScatterRestRefs.current.filter(Boolean);
      const scatterWords = beyondScatterWordRefs.current;

      gsap.set(stageEl, { backgroundColor: '#F3EFFB' });

      // 1. Beyond Automation -> Our Capabilities (Light Lavender -> Deep Indigo Dark Cinematic)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: capabilitiesEl,
          start: 'top 98%',
          end: 'top 52%',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      if (opticsEl) {
        tl.to(opticsEl, { opacity: 0, duration: 0.1, ease: 'none' }, 0);
      }

      tl.to(
        stageEl,
        {
          backgroundColor: '#070A1C',
          duration: 0.56,
          ease: 'sine.inOut',
        },
        0.04
      );

      if (atmosphereEl) {
        tl.to(
          atmosphereEl,
          {
            opacity: 0,
            duration: 0.34,
            ease: 'sine.out',
          },
          0.02
        );
      }

      if (restWords.length) {
        tl.to(
          restWords,
          {
            opacity: 0,
            duration: 0.12,
            stagger: 0.008,
            ease: 'sine.out',
          },
          0
        );
      }

      SCATTER_VECTORS.forEach(({ key, x, y, mobileScale, delay }) => {
        const wordEl = scatterWords[key];
        if (!wordEl) return;

        const targetX = isMobile ? x * mobileScale : x;
        const targetY = isMobile ? y * mobileScale : y;
        const startAt = delay + 0.06;

        tl.to(
          wordEl,
          {
            x: targetX,
            y: targetY,
            duration: 0.46,
            ease: 'power2.out',
          },
          startAt
        ).to(
          wordEl,
          {
            opacity: 0,
            duration: 0.24,
            ease: 'sine.in',
          },
          startAt + 0.24
        );
      });

      if (contentExitEl) {
        tl.to(
          contentExitEl,
          {
            y: isMobile ? -18 : -28,
            duration: 0.5,
            ease: 'sine.in',
          },
          0.06
        );
      }

      arcExits.forEach((arcEl, idx) => {
        const motion = ORBITAL_EXIT_ARC_MOTION[idx] || ORBITAL_EXIT_ARC_MOTION[0];
        tl.to(
          arcEl,
          {
            scale: isMobile ? 1 + (motion.scale - 1) * 0.7 : motion.scale,
            rotate: motion.rotate,
            x: isMobile ? motion.x * 0.55 : motion.x,
            y: isMobile ? motion.y * 0.55 : motion.y,
            duration: 0.54,
            ease: 'sine.inOut',
          },
          0.03 + idx * 0.015
        ).to(
          arcEl,
          {
            opacity: 0,
            duration: 0.26,
            ease: 'sine.in',
          },
          0.3 + idx * 0.015
        );
      });

      if (orbitalExitEl) {
        tl.to(
          orbitalExitEl,
          {
            y: isMobile ? -26 : -44,
            duration: 0.56,
            ease: 'sine.in',
          },
          0.04
        );
      }

      // 2. Our Capabilities Header Entrance (Light Ink on Deep Indigo)
      const headingTargets = [eyebrowEl, headingEl, supportingEl].filter(Boolean);
      if (headingTargets.length) {
        gsap.set(headingTargets, {
          opacity: 0,
          yPercent: 105,
          clipPath: 'inset(0 0 100% 0)',
        });

        const headingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: capabilitiesEl,
            start: 'top 76%',
            end: isMobile ? 'top 32%' : 'top 38%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrowEl) {
          headingTimeline.to(eyebrowEl, {
            opacity: 1,
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.24,
            ease: 'power3.out',
          });
        }
        if (headingEl) {
          headingTimeline.to(
            headingEl,
            {
              opacity: 1,
              yPercent: 0,
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.34,
              ease: 'power3.out',
            },
            0.14
          );
        }
        if (supportingEl) {
          headingTimeline.to(
            supportingEl,
            {
              opacity: 1,
              yPercent: 0,
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.3,
              ease: 'power3.out',
            },
            0.3
          );
        }
      }

      // 3. Progressive Staggered Reveal for the Six Capability Categories
      itemTexts.forEach((textEl, index) => {
        if (!textEl) return;

        const ruleEl = itemRules[index];
        const isLastRow = index === itemTexts.length - 1;
        const rowTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: textEl.closest('.capability-row'),
            start: isLastRow ? 'top 96%' : 'top 90%',
            end: isLastRow ? 'bottom 97%' : 'top 74%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        if (ruleEl) {
          gsap.set(ruleEl, { opacity: 0, scaleX: 0 });
          rowTimeline.to(ruleEl, {
            opacity: 1,
            scaleX: 1,
            duration: 0.45,
            ease: 'power2.out',
          });
        }

        gsap.set(textEl, {
          opacity: 0,
          yPercent: 108,
          clipPath: 'inset(0 0 100% 0)',
        });
        rowTimeline.to(
          textEl,
          {
            opacity: 1,
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.6,
            ease: 'power3.out',
          },
          ruleEl ? 0.1 : 0
        );
      });

      // 4. Our Capabilities (Dark) -> Our Approach (Light Lavender-Periwinkle)
      gsap.timeline({
        scrollTrigger: {
          trigger: approachEl,
          start: 'top 82%',
          end: 'top 44%',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      }).to(
        stageEl,
        {
          backgroundColor: '#EFEBF9',
          duration: 1,
          ease: 'sine.inOut',
          immediateRender: false,
        },
        0
      );

      // 5. Our Approach Editorial Reveal & Scroll-Drawn Connector
      gsap.set([approachEyebrowEl, approachHeadingEl].filter(Boolean), {
        opacity: 0,
        yPercent: 70,
        clipPath: 'inset(0 0 100% 0)',
      });

      const lineLengths = approachLinePaths.map((path) => path.getTotalLength());
      approachLinePaths.forEach((path, index) => {
        gsap.set(path, {
          strokeDasharray: lineLengths[index],
          strokeDashoffset: lineLengths[index],
        });
      });

      approachStageTitles.forEach((titleEl) => {
        if (!titleEl) return;
        gsap.set(titleEl, { opacity: 0.48, y: 14 });
      });
      approachStageDescriptions.forEach((descriptionEl) => {
        if (!descriptionEl) return;
        gsap.set(descriptionEl, { opacity: 0, y: 10 });
      });

      const approachTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: approachEl,
          start: 'top 88%',
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      if (approachEyebrowEl) {
        approachTimeline.to(approachEyebrowEl, {
          opacity: 1,
          yPercent: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.15,
          ease: 'power3.out',
        });
      }

      if (approachHeadingEl) {
        approachTimeline.to(
          approachHeadingEl,
          {
            opacity: 1,
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.2,
            ease: 'power3.out',
          },
          0.1
        );
      }

      approachLinePaths.forEach((path) => {
        approachTimeline.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.68,
            ease: 'none',
          },
          0.25
        );
      });

      approachStageTitles.forEach((titleEl, index) => {
        const revealAt = 0.3 + index * 0.17;
        if (!titleEl) return;

        approachTimeline.to(
          titleEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            ease: 'power3.out',
          },
          revealAt
        );

        const descriptionEl = approachStageDescriptions[index];
        if (descriptionEl) {
          approachTimeline.to(
            descriptionEl,
            {
              opacity: 1,
              y: 0,
              duration: 0.2,
              ease: 'power3.out',
            },
            revealAt + 0.06
          );
        }
      });

      // 6. Our Approach (Light Lavender) -> Industries (Dark Cinematic Closing Band)
      gsap.timeline({
        scrollTrigger: {
          trigger: industriesEl,
          start: 'top 84%',
          end: 'top 46%',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      }).to(
        stageEl,
        {
          backgroundColor: '#06091A',
          duration: 1,
          ease: 'sine.inOut',
          immediateRender: false,
        },
        0
      );

      // 7. Industries Reveal
      const industriesRevealTargets = [
        industriesEyebrowEl,
        industriesHeadingEl,
        industriesSupportingEl,
        industriesShowcaseHeadingEl,
      ].filter(Boolean);

      gsap.set(industriesRevealTargets, {
        opacity: 0,
        y: 18,
      });
      if (industriesHeadingEl) {
        gsap.set(industriesHeadingEl, {
          clipPath: 'inset(0 0 100% 0)',
        });
      }
      industriesItems.forEach((itemEl) => {
        if (itemEl) gsap.set(itemEl, { opacity: 0, y: 20 });
      });

      const industriesTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: industriesEl,
          start: 'top 72%',
          end: 'top 22%',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      if (industriesEyebrowEl) {
        industriesTimeline.to(industriesEyebrowEl, {
          opacity: 1,
          y: 0,
          duration: 0.14,
          ease: 'power3.out',
        });
      }

      if (industriesHeadingEl) {
        industriesTimeline.to(
          industriesHeadingEl,
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.2,
            ease: 'power3.out',
          },
          0.1
        );
      }

      if (industriesSupportingEl) {
        industriesTimeline.to(
          industriesSupportingEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
            ease: 'power3.out',
          },
          0.24
        );
      }

      if (industriesShowcaseHeadingEl) {
        industriesTimeline.to(
          industriesShowcaseHeadingEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.17,
            ease: 'power3.out',
          },
          0.4
        );
      }

      industriesItems.forEach((itemEl, index) => {
        if (!itemEl) return;
        industriesTimeline.to(
          itemEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.17,
            ease: 'power3.out',
          },
          0.5 + index * 0.045
        );
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={stageRef} className="home-scroll-stage">
      <ConceptBCircularAperture
        onNavigate={onNavigate}
        introControlled={introControlled}
        opticsRef={beyondOpticsRef}
        orbitalExitRef={beyondOrbitalExitRef}
        contentExitRef={beyondContentExitRef}
        atmosphereRef={beyondAtmosphereRef}
        arcExitRefs={beyondArcExitRefs}
        scatterWordRefs={beyondScatterWordRefs}
        scatterRestRefs={beyondScatterRestRefs}
        embeddedInFlow
      />

      {/* Selective Dark Cinematic Band 1: Our Capabilities */}
      <div className="home-band home-band--capabilities-dark">
        <div className="home-dark-atmosphere" aria-hidden="true">
          <div className="home-dark-glow home-dark-glow--blue" />
          <div className="home-dark-glow home-dark-glow--violet" />
          <div className="home-dark-contour-lines" />
        </div>

        <OurCapabilitiesSection
          sectionRef={capabilitiesSectionRef}
          eyebrowRef={capEyebrowRef}
          headingRef={capHeadingRef}
          supportingRef={capSupportingRef}
          itemTextRefs={capItemTextRefs}
          itemRuleRefs={capItemRuleRefs}
          onDescriptionTransitionEnd={() => ScrollTrigger.refresh()}
        />
      </div>

      {/* Light Lavender Content Band: Our Approach */}
      <div className="home-band home-band--approach-light">
        <div className="home-light-atmosphere" aria-hidden="true">
          <div className="home-light-glow home-light-glow--lavender" />
          <div className="home-light-glow home-light-glow--periwinkle" />
        </div>

        <OurApproachSection
          sectionRef={approachSectionRef}
          eyebrowRef={approachEyebrowRef}
          headingRef={approachHeadingRef}
          linePathRefs={approachLinePathRefs}
          stageTitleRefs={approachStageTitleRefs}
          stageDescriptionRefs={approachStageDescriptionRefs}
        />
      </div>

      {/* Selective Dark Cinematic Band 2: Industries */}
      <div className="home-band home-band--industries-dark">
        <div className="home-dark-atmosphere" aria-hidden="true">
          <div className="home-dark-glow home-dark-glow--ind-blue" />
          <div className="home-dark-glow home-dark-glow--ind-violet" />
        </div>

        <IndustriesSection
          sectionRef={industriesSectionRef}
          eyebrowRef={industriesEyebrowRef}
          headingRef={industriesHeadingRef}
          supportingRef={industriesSupportingRef}
          showcaseHeadingRef={industriesShowcaseHeadingRef}
          itemRefs={industriesItemRefs}
        />
      </div>
    </div>
  );
}
