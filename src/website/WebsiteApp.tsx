import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { HomePage } from './HomePage';
import { MotionProvider } from './MotionProvider';
import { SiteFooter, SiteHeader, SiteUtility } from './SiteChrome';
import { useMotionPreference } from './useMotionPreference';
import { hashTarget, routeTitle } from './content';
import './pages.css';
const ExhibitionsPage = lazy(() => import('./pages/ExhibitionsPage'));
const ExhibitionPage = lazy(() => import('./pages/ExhibitionPage'));
const ArtistsPage = lazy(() => import('./pages/ArtistsPage'));
const ArtworksPage = lazy(() => import('./pages/ArtworksPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const VisitPage = lazy(() => import('./pages/VisitPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
function InnerLayout() {
  const { still } = useMotionPreference();
  return <div className="other-space inner-space" data-still={still}><SiteUtility /><div className="d-world"><SiteHeader /><main id="main" tabIndex={-1}><Outlet /></main></div><SiteFooter /></div>;
}
function RouteEffects() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef<string | null>(null);
  const positions = useRef(new Map<string, number>());
  useEffect(() => {
    const original = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = original; };
  }, []);
  useLayoutEffect(() => {
    document.title = routeTitle(location.pathname);
    const changed = previous.current !== null && previous.current !== location.key;
    previous.current = location.key;
    if (changed) document.getElementById('main')?.focus({ preventScroll: true });
    const target = location.hash ? document.getElementById(hashTarget(location.hash)) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: navigationType === 'POP' ? positions.current.get(location.key) ?? 0 : 0, behavior: 'instant' });
    const remember = () => { positions.current.set(location.key, window.scrollY); };
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [location.key, location.pathname, location.hash, navigationType]);
  return null;
}
export function WebsiteRoutes() {
  return <MotionProvider><Suspense fallback={<div className="other-space route-loading" role="status">Making a little room…</div>}><Routes>
    <Route path="/" element={<HomePage />} />
    <Route element={<InnerLayout />}>
      <Route path="exhibitions" element={<ExhibitionsPage />} />
      <Route path="exhibitions/:slug" element={<ExhibitionPage />} />
      <Route path="artists" element={<ArtistsPage />} />
      <Route path="artworks" element={<ArtworksPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="visit" element={<VisitPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes><RouteEffects /></Suspense></MotionProvider>;
}
export function WebsiteApp() { return <BrowserRouter><WebsiteRoutes /></BrowserRouter>; }
