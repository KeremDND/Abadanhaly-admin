import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Header from './components/Header';
import Footer from './components/Footer';
import { AuthProvider } from './contexts/AuthContext';
import LanguageToast from './components/LanguageToast';

// Lazy load components
const Hero = lazy(() => import('./components/Hero'));
const Gallery = lazy(() => import('./components/Gallery'));
const Collaboration = lazy(() => import('./components/Collaboration'));
const About = lazy(() => import('./components/About'));

type Page = 'home' | 'gallery' | 'collaboration' | 'about' | 'shop' | 'product' | 'support' | 'certificates';

const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-emerald-800 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function getPathRelativeToBase(pathname: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (!base || base === '/') return pathname;
  if (pathname === base || pathname.startsWith(base + '/')) {
    return pathname.slice(base.length) || '/';
  }
  return pathname;
}

function getPageFromPath(pathname: string): Page {
  const relative = getPathRelativeToBase(pathname);
  const p = relative.replace(/\/$/, '') || '/';
  if (p === '/') return 'home';
  if (p === '/gallery') return 'gallery';
  if (p === '/collaboration') return 'collaboration';
  if (p === '/about') return 'about';
  return 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() =>
    getPageFromPath(window.location.pathname)
  );

  const skipToMain = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus();
    }
  };

  // Handle browser back/forward and sync state with URL
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    const base = import.meta.env.BASE_URL || '/';
    const path = page === 'home' ? base.replace(/\/$/, '') || '/' : `${base.replace(/\/$/, '')}/${page}`;
    window.history.pushState({}, '', path);
    // Scroll to top when navigating to a new page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Hero onNavigate={navigate} />
          </Suspense>
        );
      case 'gallery':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Gallery />
          </Suspense>
        );
      case 'collaboration':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Collaboration />
          </Suspense>
        );

      case 'about':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <About onNavigate={navigate} />
          </Suspense>
        );
      default:
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Hero onNavigate={navigate} />
          </Suspense>
        );
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <a href="#main-content" className="skip-link" onClick={skipToMain}>
          Skip to main content
        </a>
        <Header currentPage={currentPage} onNavigate={navigate} />
        <main id="main-content" tabIndex={-1}>
          {renderPage()}
        </main>
                       <Footer onNavigate={navigate} />
               <LanguageToast />
               <Analytics />
               <SpeedInsights />
      </div>
    </AuthProvider>
  );
}

export default App;