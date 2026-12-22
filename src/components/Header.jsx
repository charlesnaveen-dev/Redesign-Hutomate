import React, { useCallback, useEffect, useRef, useState } from 'react';
import HutomateLogo from './HutomateLogo';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Home', href: '/', scrollId: 'home' },
  { label: 'Capabilities', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact', href: '/contact', scrollId: 'contact' },
];

const SCROLL_DOWN_THRESHOLD = 10;
const SCROLL_UP_THRESHOLD = 6;
const TOP_PIN_OFFSET = 22;
const HIDE_START_SCROLL = 96;

export default function Header({ currentPath = '/', onNavigate, embedded = false }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [navTone, setNavTone] = useState('hero');
  const [activeSection, setActiveSection] = useState(() =>
    currentPath === '/' ? 'home' : null
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dialogRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const accumDeltaRef = useRef(0);

  // Adaptive frosted-glass tone, scroll direction hide/reveal, and active section spy
  useEffect(() => {
    if (embedded) return undefined;

    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY || 0);
      const prevY = lastScrollYRef.current;
      const delta = y - prevY;
      lastScrollYRef.current = y;

      setIsScrolled(y > TOP_PIN_OFFSET);

      // Hide on intentional downward scroll; reveal promptly on upward scroll or near top
      if (isMenuOpen || y <= HIDE_START_SCROLL) {
        accumDeltaRef.current = 0;
        setIsHidden(false);
      } else if (Math.abs(delta) >= 2) {
        // Reset accumulator on direction reversal
        if ((delta > 0 && accumDeltaRef.current < 0) || (delta < 0 && accumDeltaRef.current > 0)) {
          accumDeltaRef.current = 0;
        }
        accumDeltaRef.current += delta;

        if (accumDeltaRef.current >= SCROLL_DOWN_THRESHOLD) {
          setIsHidden(true);
          accumDeltaRef.current = 0;
        } else if (accumDeltaRef.current <= -SCROLL_UP_THRESHOLD) {
          setIsHidden(false);
          accumDeltaRef.current = 0;
        }
      }

      if (currentPath === '/solutions' || currentPath === '/capabilities') {
        setNavTone('capabilities-dark');
        setActiveSection(null);
        return;
      }

      // Detect active section & glass tint from current viewport position
      const approachEl = document.getElementById('our-approach');
      const capEl = document.getElementById('our-capabilities');
      const beyondTrack = document.querySelector('.concept-b-root');

      if (approachEl) {
        const approachRect = approachEl.getBoundingClientRect();
        if (approachRect.top <= window.innerHeight * 0.42) {
          setNavTone('beyond');
          setActiveSection(null);
          return;
        }
      }

      if (capEl) {
        const capRect = capEl.getBoundingClientRect();
        const triggerLine = window.innerHeight * 0.42;

        if (capRect.top <= triggerLine) {
          setNavTone('capabilities');
          setActiveSection('our-capabilities');
          return;
        }
      }

      if (beyondTrack) {
        const trackRect = beyondTrack.getBoundingClientRect();
        const scrollableSpan = Math.max(1, beyondTrack.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -trackRect.top / scrollableSpan));

        if (progress >= 0.52) {
          setNavTone('beyond');
          setActiveSection('beyond');
          return;
        }
      }

      setNavTone('hero');
      setActiveSection(currentPath === '/' ? 'home' : null);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    lastScrollYRef.current = Math.max(0, window.scrollY || 0);
    evaluateScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [currentPath, embedded, isMenuOpen]);

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    document.documentElement.classList.remove('nav-menu-open');
    setIsMenuOpen(false);
  }, []);

  // Accessible native <dialog> management + body scroll lock when mobile menu is open
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isMenuOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('nav-menu-open');
    } else if (!isMenuOpen && dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('nav-menu-open');
    }

    return () => {
      document.documentElement.classList.remove('nav-menu-open');
    };
  }, [isMenuOpen]);

  const scrollToSection = useCallback((scrollId) => {
    if (typeof window === 'undefined') return false;

    if (scrollId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    }

    if (scrollId === 'beyond') {
      const beyondTrack = document.querySelector('.concept-b-root');
      if (beyondTrack) {
        const trackTop = beyondTrack.getBoundingClientRect().top + window.scrollY;
        const settledOffset = Math.max(0, beyondTrack.offsetHeight - window.innerHeight);
        window.scrollTo({ top: trackTop + settledOffset, behavior: 'smooth' });
        return true;
      }
    }

    const targetEl = document.getElementById(scrollId);
    if (targetEl) {
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
      return true;
    }

    return false;
  }, []);

  const handleLinkClick = (e, item) => {
    const isModified = e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.button !== 0;
    if (isModified) {
      closeMenu();
      return;
    }

    e.preventDefault();
    closeMenu();

    // If currently on homepage (or section exists on current page), scroll smoothly to it
    if (currentPath === '/' && item.scrollId && scrollToSection(item.scrollId)) {
      return;
    }

    if (typeof onNavigate === 'function') {
      onNavigate(item.href);
    }
  };

  const handleCtaClick = (e) => {
    const isModified = e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.button !== 0;
    if (isModified) {
      closeMenu();
      return;
    }

    if (typeof onNavigate === 'function') {
      e.preventDefault();
      closeMenu();
      onNavigate('/contact');
    } else {
      closeMenu();
    }
  };

  const isNavItemActive = (item) => {
    if (currentPath === '/' && activeSection) {
      return activeSection === item.scrollId;
    }
    if (
      item.href === '/solutions' &&
      (currentPath === '/capabilities')
    ) {
      return true;
    }
    return currentPath === item.href;
  };

  return (
    <header
      className={`site-header ${embedded ? 'is-embedded' : ''}`}
      data-scrolled={isScrolled ? 'true' : 'false'}
      data-hidden={isHidden ? 'true' : 'false'}
      data-nav-tone={navTone}
    >
      <div className="header-frame">
        <div className="header-capsule">
          <a
            href="/"
            className="header-brand"
            aria-label="Hutomate home"
            onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
          >
            <HutomateLogo />
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item);
                return (
                  <li key={item.label} className="nav-item">
                    <a
                      href={item.href}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item)}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              href="/contact"
              className="header-cta"
              onClick={handleCtaClick}
            >
              <span>Discuss Your Project</span>
              <svg
                className="header-cta-arrow"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <button
              type="button"
              className="mobile-menu-trigger"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <span className="menu-bar menu-bar--top" aria-hidden="true" />
              <span className="menu-bar menu-bar--bottom" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Frosted Glass Mobile Navigation Overlay */}
      <dialog
        id="mobile-nav-drawer"
        ref={dialogRef}
        className="mobile-overlay"
        aria-label="Mobile navigation"
        onClose={closeMenu}
        onCancel={(e) => {
          e.preventDefault();
          closeMenu();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeMenu();
          }
        }}
      >
        <div className="mobile-overlay-panel">
          <div className="mobile-overlay-top">
            <a
              href="/"
              className="header-brand"
              aria-label="Hutomate home"
              onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
            >
              <HutomateLogo />
            </a>

            <button
              type="button"
              className="mobile-overlay-close"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              autoFocus
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="mobile-overlay-nav" aria-label="Mobile primary">
            <ul className="mobile-overlay-list">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isNavItemActive(item);
                return (
                  <li
                    key={item.label}
                    className="mobile-overlay-item"
                    style={{ '--nav-idx': idx }}
                  >
                    <a
                      href={item.href}
                      className={`mobile-overlay-link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item)}
                    >
                      <span>{item.label}</span>
                      <span className="mobile-overlay-indicator" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-overlay-footer">
            <a
              href="/contact"
              className="mobile-overlay-cta"
              onClick={handleCtaClick}
            >
              <span>Discuss Your Project</span>
              <svg
                className="header-cta-arrow"
                width="13"
                height="13"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
