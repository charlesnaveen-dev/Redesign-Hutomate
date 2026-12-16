import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CapabilitiesAtmosphere from './CapabilitiesAtmosphere';
import {
  BUSINESS_APPLICATIONS,
  CAPABILITIES_LIST,
  FINAL_CTA_COPY,
  HERO_COPY,
} from './capabilitiesData';
import './CapabilitiesPage.css';

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesPage({ onNavigate }) {
  const pageRef = useRef(null);
  const atmosphereRef = useRef(null);

  const heroSectionRef = useRef(null);
  const heroInnerRef = useRef(null);
  const heroEyebrowRef = useRef(null);
  const heroHeadlineLineRefs = useRef([]);
  const heroSecondaryRef = useRef(null);
  const heroDescRef = useRef(null);
  const scrollCueRef = useRef(null);

  const capIntroRef = useRef(null);
  const capRowRefs = useRef([]);
  const appsSectionRef = useRef(null);
  const appItemRefs = useRef([]);
  const ctaSectionRef = useRef(null);

  useLayoutEffect(() => {
    const prevTitle = document.title;
    document.title = 'Capabilities — Hutomate';

    const page = pageRef.current;
    const heroSection = heroSectionRef.current;
    const heroInner = heroInnerRef.current;
    const heroEyebrow = heroEyebrowRef.current;
    const headlineLines = heroHeadlineLineRefs.current.filter(Boolean);
    const heroSecondary = heroSecondaryRef.current;
    const heroDesc = heroDescRef.current;
    const scrollCue = scrollCueRef.current;
    const capIntro = capIntroRef.current;
    const capRows = capRowRefs.current.filter(Boolean);
    const appItems = appItemRefs.current.filter(Boolean);
    const ctaSection = ctaSectionRef.current;

    if (!page || !heroSection || !heroInner) return undefined;

    const mm = gsap.matchMedia();

    // Desktop & Tablet rich cinematic choreography
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;

      // 1. Initial Load Sequence (staged choreography synchronized with WebGL bloom)
      gsap.set(heroEyebrow, { opacity: 0, y: 12 });
      gsap.set(headlineLines, { opacity: 0, yPercent: 105 });
      gsap.set(heroSecondary, { opacity: 0, y: 18 });
      gsap.set(heroDesc, { opacity: 0, y: 16 });
      gsap.set(scrollCue, { opacity: 0, y: 10 });

      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      loadTl
        .to(heroEyebrow, { opacity: 1, y: 0, duration: 0.65 }, 0.24)
        .to(
          headlineLines,
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.85,
            stagger: 0.11,
          },
          0.38
        )
        .to(heroSecondary, { opacity: 1, y: 0, duration: 0.72 }, 0.68)
        .to(heroDesc, { opacity: 1, y: 0, duration: 0.72 }, 0.84)
        .to(scrollCue, { opacity: 1, y: 0, duration: 0.6 }, 1.02);

      // 2. Continuous Page Scroll Progress -> WebGL Tonal & Camera Evolution
      const pageScrollTrigger = ScrollTrigger.create({
        trigger: page,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          atmosphereRef.current?.setPageProgress(self.progress);
        },
      });

      // 3. Seamless Hero -> Capabilities Transition (reversible on scroll up)
      const heroTransitionTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            atmosphereRef.current?.setHeroProgress(self.progress);
          },
        },
      });

      heroTransitionTl
        .to(
          scrollCue,
          {
            opacity: 0,
            y: -10,
            duration: 0.24,
            ease: 'none',
          },
          0
        )
        .to(
          heroInner,
          {
            y: isMobile ? -34 : -76,
            opacity: 0.04,
            filter: isMobile ? 'none' : 'blur(6px)',
            ease: 'none',
            duration: 1,
          },
          0
        );

      // 4. Capabilities Intro emerges directly out of the Hero dissolve
      if (capIntro) {
        gsap.set(capIntro, { opacity: 0.15, y: isMobile ? 22 : 42 });
        gsap.to(capIntro, {
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: capIntro,
            start: 'top 90%',
            end: 'top 46%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });
      }

      // 5. Six Capabilities Rows — synchronized, reversible editorial reveals
      capRows.forEach((row) => {
        gsap.set(row, { opacity: 0, y: isMobile ? 18 : 28 });
        gsap.to(row, {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            end: 'top 62%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        });
      });

      // 6. Supporting Business Applications
      if (appItems.length) {
        gsap.set(appItems, { opacity: 0, y: isMobile ? 16 : 24 });
        gsap.to(appItems, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: appsSectionRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        });
      }

      // 7. Final Project CTA
      if (ctaSection) {
        gsap.set(ctaSection, { opacity: 0, y: isMobile ? 18 : 28 });
        gsap.to(ctaSection, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaSection,
            start: 'top 84%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        });
      }

      let alive = true;
      document.fonts?.ready?.then(() => {
        if (alive) ScrollTrigger.refresh();
      });

      return () => {
        alive = false;
        loadTl.kill();
        pageScrollTrigger.kill();
        heroTransitionTl.scrollTrigger?.kill();
        heroTransitionTl.kill();
        ScrollTrigger.getAll().forEach((st) => {
          if (page.contains(st.trigger)) {
            st.kill();
          }
        });
      };
    });

    return () => {
      document.title = prevTitle;
      mm.revert();
    };
  }, []);

  const handleScrollToCapabilities = (e) => {
    e.preventDefault();
    const target = document.getElementById('capabilities-overview');
    if (!target) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const handleLinkNav = (e, href) => {
    if (
      typeof onNavigate === 'function' &&
      e.button === 0 &&
      !e.metaKey &&
      !e.altKey &&
      !e.ctrlKey &&
      !e.shiftKey
    ) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div ref={pageRef} className="cap-page">
      {/* Persistent Continuous WebGL Atmospheric Visual Environment */}
      <CapabilitiesAtmosphere ref={atmosphereRef} />

      <div className="cap-page-foreground">
        {/* ===================================================================
            1. CINEMATIC HERO
            =================================================================== */}
        <section
          ref={heroSectionRef}
          className="cap-hero"
          aria-labelledby="cap-hero-heading"
        >
          <div ref={heroInnerRef} className="cap-hero-inner">
            <p ref={heroEyebrowRef} className="cap-hero-eyebrow">
              <span className="cap-eyebrow-line" aria-hidden="true" />
              <span>{HERO_COPY.eyebrow}</span>
            </p>

            <h1 id="cap-hero-heading" className="cap-hero-headline">
              {HERO_COPY.mainHeadlineLines.map((line, index) => (
                <span key={line} className="cap-hero-headline-clip">
                  <span
                    ref={(el) => {
                      heroHeadlineLineRefs.current[index] = el;
                    }}
                    className="cap-hero-headline-line"
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p ref={heroSecondaryRef} className="cap-hero-secondary">
              {HERO_COPY.secondaryHeadline}
            </p>

            <p ref={heroDescRef} className="cap-hero-description">
              {HERO_COPY.description}
            </p>
          </div>

          <a
            ref={scrollCueRef}
            href="#capabilities-overview"
            className="cap-scroll-indicator"
            onClick={handleScrollToCapabilities}
            aria-label="Scroll to explore Hutomate capabilities"
          >
            <span className="cap-scroll-label">{HERO_COPY.scrollLabel}</span>
            <span className="cap-scroll-track" aria-hidden="true">
              <span className="cap-scroll-pulse" />
            </span>
          </a>
        </section>

        {/* ===================================================================
            2. HERO-TO-CAPABILITIES BRIDGE & THE SIX CAPABILITIES
            =================================================================== */}
        <section
          id="capabilities-overview"
          className="cap-list-section"
          aria-labelledby="cap-section-heading"
        >
          <div className="cap-container">
            <header ref={capIntroRef} className="cap-section-intro">
              <p className="cap-section-eyebrow">OUR CAPABILITIES</p>
              <h2 id="cap-section-heading" className="cap-section-heading">
                Automation built around how your business actually works.
              </h2>
              <p className="cap-section-lead">
                Six core disciplines engineered to remove manual friction, connect
                your existing tools, and help teams execute with quiet consistency.
              </p>
            </header>

            <ol className="cap-editorial-list" aria-label="Hutomate capabilities">
              {CAPABILITIES_LIST.map((item, idx) => (
                <li
                  key={item.number}
                  ref={(el) => {
                    capRowRefs.current[idx] = el;
                  }}
                  className="cap-row"
                >
                  <div className="cap-row-rule" aria-hidden="true">
                    <span className="cap-row-rule-glow" />
                  </div>

                  <article className="cap-row-grid">
                    <div className="cap-row-num-col">
                      <span className="cap-row-number" aria-hidden="true">
                        {item.number}
                      </span>
                    </div>

                    <div className="cap-row-title-col">
                      <h3 className="cap-row-title">{item.title}</h3>
                    </div>

                    <div className="cap-row-detail-col">
                      <p className="cap-row-description">{item.description}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===================================================================
            3. SUPPORTING CONTENT & BUSINESS APPLICATIONS
            =================================================================== */}
        <section
          ref={appsSectionRef}
          className="cap-apps-section"
          aria-labelledby="cap-apps-heading"
        >
          <div className="cap-container">
            <header className="cap-apps-header">
              <p className="cap-section-eyebrow">IN PRACTICE</p>
              <h2 id="cap-apps-heading" className="cap-apps-heading">
                Where connected systems make an immediate difference.
              </h2>
            </header>

            <div className="cap-apps-grid">
              {BUSINESS_APPLICATIONS.map((app, idx) => (
                <article
                  key={app.label}
                  ref={(el) => {
                    appItemRefs.current[idx] = el;
                  }}
                  className="cap-app-item"
                >
                  <p className="cap-app-label">{app.label}</p>
                  <h3 className="cap-app-title">{app.heading}</h3>
                  <p className="cap-app-body">{app.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. FINAL PROJECT CTA & FOOTER
            =================================================================== */}
        <section
          ref={ctaSectionRef}
          className="cap-cta-section"
          aria-labelledby="cap-cta-heading"
        >
          <div className="cap-container">
            <div className="cap-cta-inner">
              <p className="cap-section-eyebrow">{FINAL_CTA_COPY.eyebrow}</p>
              <h2 id="cap-cta-heading" className="cap-cta-headline">
                {FINAL_CTA_COPY.headline}
              </h2>
              <p className="cap-cta-description">{FINAL_CTA_COPY.description}</p>

              <div className="cap-cta-actions">
                <a
                  href="/contact"
                  className="cap-cta-primary"
                  onClick={(e) => handleLinkNav(e, '/contact')}
                >
                  <span>{FINAL_CTA_COPY.primaryAction}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 11L11 3M11 3H4.5M11 3V9.5"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <footer className="cap-footer">
              <p className="cap-footer-brand">Hutomate — Connected AI &amp; Business Automation</p>
              <nav className="cap-footer-nav" aria-label="Footer">
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
                <a href="/solutions" onClick={(e) => handleLinkNav(e, '/solutions')}>
                  Capabilities
                </a>
                <a href="/industries" onClick={(e) => handleLinkNav(e, '/industries')}>
                  Industries
                </a>
                <a href="/contact" onClick={(e) => handleLinkNav(e, '/contact')}>
                  Contact
                </a>
              </nav>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}
