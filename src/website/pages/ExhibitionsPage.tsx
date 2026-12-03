import { Container, Section } from '../../components/index';
import { exhibitions } from '../content';
import { SiteLink } from '../SiteChrome';
import { WeatherImage } from '../weather/WeatherArtwork';
import telephone from '../assets/telephone-1280.jpg';
export default function ExhibitionsPage() {
  return <>
    <Section className="programme-intro" spacing="sm"><Container size="full"><span className="r-kicker">THE FICTIONAL PROGRAMME · MELBOURNE, 2027</span><h1 className="page-title">Objects with<br /><em>other plans.</em></h1><p>Two exhibitions. A few familiar things.<br />Absolutely no promise of normal behaviour.</p><p className="r-fine">An imagined current programme, with illustrative dates. No physical venue or ticket sales.</p></Container></Section>
    <section className="exhibition-poster poster-hold" aria-labelledby="hold-poster-title">
      <img src={telephone} alt="A giant red telephone lounges across a tiny cobalt chair." width="1280" height="853" fetchPriority="high" />
      <div className="poster-copy"><span className="r-kicker">01 · {exhibitions[0].dates}</span><h2 id="hold-poster-title">Please<br /><em>Hold.</em></h2><p>Ada Moss + Remy Noon<br />Fictional artists</p><SiteLink to="/exhibitions/please-hold" className="text-link">Pick up the exhibition ↗</SiteLink></div><span className="poster-aside" aria-hidden="true">your expectations<br />are on hold.</span>
    </section>
    <section className="exhibition-poster poster-weather" aria-labelledby="weather-poster-title">
      <div className="poster-copy"><span className="r-kicker">02 · {exhibitions[1].dates}</span><h2 id="weather-poster-title">Borrowed<br /><em>Weather.</em></h2><p>June Vale · Fictional artist</p><SiteLink to="/exhibitions/borrowed-weather" className="text-link">Borrow a piece of sky ↗</SiteLink></div><WeatherImage /><span className="weather-ticket" aria-hidden="true">NOT YOURS<br />TO KEEP.</span>
    </section>
  </>;
}
