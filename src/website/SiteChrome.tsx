import type { ReactNode } from 'react';
import { Link, useInRouterContext } from 'react-router';
import { Checkbox } from '../components/index';
import { useMotionPreference } from './useMotionPreference';
export function SiteLink({ to, children, ...props }: { to: string; children: ReactNode; className?: string; 'aria-label'?: string }) {
  const routed = useInRouterContext();
  return routed ? <Link to={to} {...props}>{children}</Link> : <a href={to} {...props}>{children}</a>;
}
export function SiteUtility() {
  const { system, still, setManual } = useMotionPreference();
  return <>
    <a className="r-skip" href="#main">Skip to content</a>
    <aside className="r-review" aria-label="Gallery information and motion settings">
      <SiteLink to="/visit">Melbourne, Australia</SiteLink>
      <span>Independent art, a little left of centre.</span>
      <div className="motion-control"><Checkbox label="Still mode" checked={still} disabled={system} onChange={event => setManual(event.target.checked)} />
        {system && <span className="r-system">System preference</span>}</div>
    </aside>
  </>;
}
export function SiteHeader() {
  return <header className="r-nav nav-d">
    <SiteLink className="r-logo" to="/" aria-label="OTHER SPACE home">OTHER{' '}<span>SPACE</span><sup aria-hidden="true">↗</sup></SiteLink>
    <span className="r-nav-caption">An independent art space<br />Melbourne, Australia</span>
    <nav aria-label="Main"><SiteLink to="/exhibitions">The work</SiteLink><SiteLink to="/about">The space ↗</SiteLink></nav>
  </header>;
}
export function SiteFooter() {
  return <footer className="r-footer footer-d" id="about">
    <div><span className="r-kicker">A FICTIONAL INDEPENDENT GALLERY</span><h2>Room for<br /><em>something else.</em></h2></div>
    <div className="r-footer-info">
      <p>Contemporary art, a little left of centre.<br />Imagined in Melbourne, Australia.</p>
      <p className="r-fine">OTHER SPACE and all artists and exhibitions shown here are fictional. There is no physical venue. Images are original AI-assisted studies created for OTHER SPACE.</p>
      <SiteLink to="/artworks">Return to the artwork ↗</SiteLink>
      <nav className="site-index" aria-label="Explore OTHER SPACE">
        <SiteLink to="/exhibitions">Exhibitions</SiteLink><SiteLink to="/artists">Artists</SiteLink><SiteLink to="/artworks">Interactive artworks</SiteLink><SiteLink to="/about">About</SiteLink><SiteLink to="/visit">Visit</SiteLink>
      </nav>
    </div>
    <span className="r-footer-word" aria-hidden="true">OTHER SPACE</span>
  </footer>;
}
