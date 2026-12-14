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
 * Continuous Homepage Scroll Experience:
 * Hero -> Beyond Automation (#F5F4F0) -> Our Capabilities (#EAE8F0) -> Our Approach -> Industries
 *
 * Beyond Automation -> Our Capabilities combines:
 * - Soft continuous background colour morph (#F5F4F0 -> #EAE8F0)
 * - Controlled scattered typography from selected words in Beyond Automation
 * - Expanding, counter-orbiting circular arcs surrounding the drifting words
 * - Sequential staggered reveal for Our Capabilities eyebrow, heading, supporting copy, & 6 rows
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

      gsap.set(stageEl, { backgroundColor: '#F5F4F0' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: capabilitiesEl,
          start: 'top bottom',
          end: 'top 5%',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      // 1. Hand off settled Beyond Automation veil cleanly at #F5F4F0 (Hero already opacity: 0)
      if (opticsEl) {
        tl.to(
          opticsEl,
          {
            opacity: 0,
            duration: 0.08,
            ease: 'none',
          },
          0
        );
      }

      // 2. Smooth progressive background colour morph: #F5F4F0 -> #EAE8F0
      tl.to(
        stageEl,
        {
          backgroundColor: '#EAE8F0',
          duration: 0.56,
          ease: 'sine.inOut',
        },
        0.06
      );

      if (atmosphereEl) {
        tl.to(
          atmosphereEl,
          {
            opacity: 0,
            duration: 0.36,
            ease: 'sine.out',
          },
          0.02
        );
      }

      // 3. Connector phrases soften away cleanly before anchor words disperse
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

      // 4. Curated words separate and drift outward along intentional editorial vectors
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

      // Subtle overall lift on content container so words stay comfortably framed while exiting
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

      // 5. Thin orbital arcs expand and move outward around the scattered words before fading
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

      // 6. Our Capabilities Header Entrance (Eyebrow -> Heading -> Supporting text)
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
            start: 'top 92%',
            end: isMobile ? 'top 36%' : 'top 46%',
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

      // 7. Progressive Staggered Reveal for the Six Approved Capability Categories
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

      // 8. Capabilities-to-Approach background handoff stays in the shared stage.
      gsap.timeline({
        scrollTrigger: {
          trigger: approachEl,
          start: 'top bottom',
          end: 'top 8%',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      }).fromTo(
        stageEl,
        { backgroundColor: '#EAE8F0' },
        {
          backgroundColor: '#F5F4F0',
          duration: 1,
          ease: 'sine.inOut',
        },
        0
      );

      // 9. Editorial reveal and the single scroll-drawn connector.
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
          start: 'top 84%',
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

      <OurCapabilitiesSection
        sectionRef={capabilitiesSectionRef}
        eyebrowRef={capEyebrowRef}
        headingRef={capHeadingRef}
        supportingRef={capSupportingRef}
        itemTextRefs={capItemTextRefs}
        itemRuleRefs={capItemRuleRefs}
        onDescriptionTransitionEnd={() => ScrollTrigger.refresh()}
      />

      <OurApproachSection
        sectionRef={approachSectionRef}
        eyebrowRef={approachEyebrowRef}
        headingRef={approachHeadingRef}
        linePathRefs={approachLinePathRefs}
        stageTitleRefs={approachStageTitleRefs}
        stageDescriptionRefs={approachStageDescriptionRefs}
      />

      <IndustriesSection
        sectionRef={industriesSectionRef}
        eyebrowRef={industriesEyebrowRef}
        headingRef={industriesHeadingRef}
        supportingRef={industriesSupportingRef}
        showcaseHeadingRef={industriesShowcaseHeadingRef}
        itemRefs={industriesItemRefs}
      />
    </div>
  );
}
