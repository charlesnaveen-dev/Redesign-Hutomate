import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import OpeningIntro from './components/OpeningIntro';
import HeroComparisonPreview from './components/variations/HeroComparisonPreview';
import HomeScrollExperience from './components/home/HomeScrollExperience';
import TransitionComparisonPreview from './components/beyond/TransitionComparisonPreview';
import IndustriesPage from './pages/IndustriesPage';
import CapabilitiesPage from './pages/capabilities/CapabilitiesPage';

const KNOWN_PATHS = new Set([
  '/',
  '/solutions',
  '/capabilities',
  '/use-cases',
  '/industries',
  '/about',
  '/contact',
  '/variations',
  '/preview',
  '/transitions',
  '/transition-a',
  '/transition-b',
]);

function normalizePath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return KNOWN_PATHS.has(clean) ? clean : '/';
}

function getIntroVariation() {
  if (typeof window === 'undefined') return '02';
  const param = new URLSearchParams(window.location.search).get('intro');
  return param === '01' ? '01' : '02';
}

export default function App() {
  const siteShellRef = useRef(null);
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  const isHeroVariationsRoute =
    currentPath === '/variations' || currentPath === '/preview';

  const isTransitionComparisonRoute =
    currentPath === '/transitions' ||
    currentPath === '/transition-a' ||
    currentPath === '/transition-b';
  const isCapabilitiesRoute =
    currentPath === '/solutions' || currentPath === '/capabilities';

  const isIndustriesRoute = currentPath === '/industries';
  const isComparisonRoute =
    isHeroVariationsRoute ||
    isTransitionComparisonRoute ||
    isCapabilitiesRoute;

  const [introVariation] = useState(getIntroVariation);
  const [showIntro, setShowIntro] = useState(() => !isComparisonRoute);
  const [introManagedHero, setIntroManagedHero] = useState(() => !isComparisonRoute);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((href) => {
    const cleanUrl = href.split('?')[0];
    const nextPath = normalizePath(cleanUrl);
    if (typeof window !== 'undefined') {
      if (window.location.pathname + window.location.search !== href) {
        window.history.pushState({}, '', href);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath(nextPath);
  }, []);

  const handleIntroComplete = useCallback((result) => {
    if (result?.failed) {
      setIntroManagedHero(false);
    }
    setShowIntro(false);
  }, []);

  return (
    <div className="site-shell" ref={siteShellRef}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header currentPath={currentPath} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1}>
        {isTransitionComparisonRoute ? (
          <TransitionComparisonPreview
            currentPath={currentPath}
            onNavigate={handleNavigate}
          />
        ) : isCapabilitiesRoute ? (
          <CapabilitiesPage onNavigate={handleNavigate} />
        ) : isHeroVariationsRoute ? (
          <HeroComparisonPreview onNavigate={handleNavigate} />
        ) : isIndustriesRoute ? (
          <IndustriesPage introPending={showIntro} />
        ) : (
          <HomeScrollExperience
            onNavigate={handleNavigate}
            introControlled={introManagedHero}
          />
        )}
      </main>

      {showIntro && !isComparisonRoute && (
        <OpeningIntro
          variation={introVariation}
          stageRef={siteShellRef}
          onComplete={handleIntroComplete}
        />
      )}
    </div>
  );
}
