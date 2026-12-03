import { SiteLink } from '../SiteChrome';
import telephone from '../assets/telephone-960.jpg';
export default function NotFoundPage() {
  return <section className="not-found"><div><span className="r-kicker">404 · AN UNEXPECTED TURN</span><h1 className="page-title">Wrong<br /><em>number.</em></h1><p>This part of the gallery is mostly imagination.<br />Let’s find you somewhere that exists.</p><div className="not-found-links"><SiteLink className="text-link" to="/">Back to OTHER SPACE ↗</SiteLink><SiteLink className="text-link" to="/exhibitions">Find an exhibition ↗</SiteLink></div></div><img src={telephone} alt="The red telephone receiver waits patiently on its small blue chair." width="960" height="640" /></section>;
}
