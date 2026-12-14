import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './IndustriesPage.css';

gsap.registerPlugin(ScrollTrigger);

const INDUSTRY_VISUALS = [
  {
    className: 'industries-page-photo--architecture',
    image: '/images/industries/real-estate.webp',
    alt: 'Contemporary commercial architecture viewed from below.',
  },
  {
    className: 'industries-page-photo--healthcare',
    image: '/images/industries/healthcare.webp',
    alt: 'A modern healthcare reception environment.',
  },
  {
    className: 'industries-page-photo--manufacturing',
    image: '/images/industries/manufacturing.webp',
    alt: 'An engineer working in a modern manufacturing facility.',
  },
  {
    className: 'industries-page-photo--hospitality',
    image: '/images/industries/hospitality.webp',
    alt: 'A contemporary resort and hospitality environment.',
  },
];

export default function IndustriesPage({ introPending = false }) {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleLineRefs = useRef([]);
  const supportingRef = useRef(null);
  const scrollCueRef = useRef(null);
  const copyRef = useRef(null);
  const collageRef = useRef(null);
  const photoRefs = useRef([]);
  const transitionRef = useRef(null);
  const transitionEyebrowRef = useRef(null);
  const transitionHeadingRef = useRef(null);

  useLayoutEffect(() => {
    if (introPending) return undefined;

    const page = pageRef.current;
    const hero = heroRef.current;
    const eyebrow = eyebrowRef.current;
    const titleLines = titleLineRefs.current.filter(Boolean);
    const supporting = supportingRef.current;
    const scrollCue = scrollCueRef.current;
    const copy = copyRef.current;
    const collage = collageRef.current;
    const photos = photoRefs.current.filter(Boolean);
    const transition = transitionRef.current;
    const transitionEyebrow = transitionEyebrowRef.current;
    const transitionHeading = transitionHeadingRef.current;
    if (!page || !hero || !collage || !transition) return undefined;

    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(eyebrow, { opacity: 0, y: 14 });
      gsap.set(titleLines, {
        opacity: 0,
        yPercent: 105,
        clipPath: 'inset(0 0 100% 0)',
      });
      gsap.set(supporting, { opacity: 0, y: 18 });
      gsap.set(scrollCue, { opacity: 0, y: 10 });
      gsap.set(collage, {
        opacity: 0,
        y: 22,
        clipPath: 'inset(0 0 0 10%)',
      });
      gsap.set(photos, { opacity: 0.35, scale: 1.025 });
      gsap.set(transitionEyebrow, { opacity: 0, y: 12 });
      gsap.set(transitionHeading, { opacity: 0, y: 20 });

      const entrance = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      entrance.to(eyebrow, {
        opacity: 1,
        y: 0,
        duration: 0.52,
      });

      titleLines.forEach((line, index) => {
        entrance.to(
          line,
          {
            opacity: 1,
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.68,
          },
          0.12 + index * 0.09
        );
      });

      entrance
        .to(
          supporting,
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
          },
          0.46
        )
        .to(
          scrollCue,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          0.62
        )
        .to(
          collage,
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0 0%)',
            duration: 0.82,
          },
          0.18
        );

      photos.forEach((photo, index) => {
        entrance.to(
          photo,
          {
            opacity: 1,
            scale: 1,
            duration: 0.76,
          },
          0.3 + index * 0.075
        );
      });

      const heroExit = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      heroExit
        .to(
          collage,
          {
            y: -24,
            opacity: 0.62,
            scale: 0.99,
            ease: 'none',
          },
          0
        )
        .to(
          copy,
          {
            y: -14,
            opacity: 0.76,
            ease: 'none',
          },
          0
        );

      const transitionReveal = gsap.timeline({
        scrollTrigger: {
          trigger: transition,
          start: 'top 86%',
          end: 'top 62%',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      transitionReveal
        .to(
          transitionEyebrow,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'none',
          },
          0
        )
        .to(
          transitionHeading,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'none',
          },
          0.12
        );

      return () => {
        entrance.kill();
        heroExit.scrollTrigger?.kill();
        heroExit.kill();
        transitionReveal.scrollTrigger?.kill();
        transitionReveal.kill();
      };
    });

    return () => media.revert();
  }, [introPending]);

  return (
    <div ref={pageRef} className="industries-page">
      <section
        ref={heroRef}
        className="industries-page-hero"
        aria-labelledby="industries-page-heading"
      >
        <div className="industries-page-atmosphere" aria-hidden="true" />
        <div className="industries-page-hero-inner">
          <div ref={copyRef} className="industries-page-copy">
            <p ref={eyebrowRef} className="industries-page-eyebrow">
              INDUSTRIES / HUTOMATE
            </p>
            <h1
              id="industries-page-heading"
              className="industries-page-heading"
              aria-label="Every industry. A smarter way forward."
            >
              <span className="industries-page-heading-line">
                <span
                  ref={(element) => {
                    titleLineRefs.current[0] = element;
                  }}
                  className="industries-page-heading-line-inner"
                  aria-hidden="true"
                >
                  Every industry.
                </span>
              </span>
              <span className="industries-page-heading-line">
                <span
                  ref={(element) => {
                    titleLineRefs.current[1] = element;
                  }}
                  className="industries-page-heading-line-inner"
                  aria-hidden="true"
                >
                  A smarter way
                </span>
              </span>
              <span className="industries-page-heading-line industries-page-heading-line--accent">
                <span
                  ref={(element) => {
                    titleLineRefs.current[2] = element;
                  }}
                  className="industries-page-heading-line-inner"
                  aria-hidden="true"
                >
                  forward.
                </span>
              </span>
            </h1>
            <p ref={supportingRef} className="industries-page-supporting">
              Different industries. Different challenges. Intelligent solutions
              built around the way your business works.
            </p>
            <a
              ref={scrollCueRef}
              className="industries-page-scroll-cue"
              href="#industries-page-transition"
            >
              <span>SCROLL TO DISCOVER</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 2.5V13.5M8 13.5L3.75 9.25M8 13.5L12.25 9.25"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div
            ref={collageRef}
            className="industries-page-collage"
            role="img"
            aria-label={`Cinematic industry photography: ${INDUSTRY_VISUALS.map(({ alt }) => alt).join(' ')}`}
          >
            {INDUSTRY_VISUALS.map(({ className, image }, index) => (
              <figure
                key={className}
                ref={(element) => {
                  photoRefs.current[index] = element;
                }}
                className={`industries-page-photo ${className}`}
              >
                <img
                  src={image}
                  alt=""
                  width="640"
                  height="800"
                  loading="eager"
                  decoding="async"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={transitionRef}
        id="industries-page-transition"
        className="industries-page-transition"
        aria-labelledby="industries-page-transition-heading"
      >
        <div className="industries-page-transition-inner">
          <p
            ref={transitionEyebrowRef}
            className="industries-page-transition-eyebrow"
          >
            BUILT AROUND YOUR BUSINESS
          </p>
          <h2
            ref={transitionHeadingRef}
            id="industries-page-transition-heading"
          >
            The work is different. The intelligence should fit.
          </h2>
        </div>
      </section>
    </div>
  );
}
