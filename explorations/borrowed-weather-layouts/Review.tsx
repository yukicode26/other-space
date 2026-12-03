import { useEffect, useReducer } from 'react';
import type { CSSProperties } from 'react';
import { Button } from '../../src/components/index';
import { SiteUtility, SiteHeader, SiteFooter } from '../../src/website/SiteChrome';
import { useMotionPreference } from '../../src/website/useMotionPreference';
import { WeatherArtwork, WeatherImage } from './LegacyWeatherArtwork';
import { cloudPosition, initialWeather, weatherReducer, windLabel } from '../../src/website/weather/weather';
import cloud from '../../src/website/assets/cloud-800.png';
import cloud400 from '../../src/website/assets/cloud-400.png';

const variants = [
  { id: 'original', name: 'Original', description: 'The unmodified production artwork and controls.' },
  { id: 'a', name: 'A — Size reduction', description: 'The previous proposal. Kept for comparison; not selected.' },
  { id: 'b', name: 'B — Floating Controls', description: 'An exhibition loan slip, resting at the edge of a large artwork.' },
  { id: 'c', name: 'C — Side Controls', description: 'An intimate gallery label beside an expansive sculptural scene.' },
];
function AlternativeArtwork({ variant }: { variant: string }) {
  const [weather, dispatch] = useReducer(weatherReducer, initialWeather);
  const { still } = useMotionPreference();
  const position = cloudPosition(weather);
  return <section className={`weather-artwork alternative-${variant}`} aria-labelledby="weather-review-title">
    <div className="weather-heading"><span className="r-kicker">02 — A SMALL EXERCISE IN LETTING GO</span><h2 id="weather-review-title">You can borrow<br />the <em>weather.</em></h2><p>Keeping it is another matter.</p></div>
    <div className="weather-interaction">
      <div className="weather-stage" data-released={weather.released}>
        <WeatherImage />
        <img className="weather-cloud" src={cloud} srcSet={`${cloud400} 400w, ${cloud} 800w`} sizes="25vw" width="800" height="409" alt={weather.released ? 'The borrowed cloud floats free of the watering can.' : 'A small sculptural cloud waits above the watering can spout.'} style={{ '--cloud-x': `${position.x}%`, '--cloud-y': `${position.y}%` } as CSSProperties} />
        <span className="weather-note" aria-hidden="true">no receipt.<br />no returns policy.<br /><em>just sky.</em></span>
      </div>
      <div className="weather-controls">
        <div><Button className="weather-release" onClick={() => dispatch({ type: weather.released ? 'return' : 'release' })}>{weather.released ? 'Bring it back' : 'Let it go'}</Button><p className="weather-status" role="status" aria-live="polite">{weather.released ? 'The cloud is free. The bowl is still empty. That is enough.' : 'A cloud on loan. Nothing here needs fixing.'}</p></div>
        <label className="wind-control">Give it a little wind<input type="range" min="-100" max="100" step="5" value={weather.wind} aria-label="Wind direction" aria-valuetext={windLabel(weather.wind)} onChange={event => dispatch({ type: 'wind', value: Number(event.target.value) })} /><output>{windLabel(weather.wind)}</output></label>
      </div>
    </div>
    <p className="weather-instructions r-fine">Choose “Let it go”, then change the wind. Use touch or a keyboard: Tab to each control, Enter or Space to release, arrow keys to change the wind. “Bring it back” returns the cloud and resets the wind. {still ? 'Still mode: every change is instant.' : 'The cloud moves only when you make a choice.'} No sound, dragging, camera or live weather data.</p>
  </section>;
}
export function Review() {
  const id = new URLSearchParams(location.search).get('variant') ?? 'index';
  const variant = variants.find(value => value.id === id);
  const { still } = useMotionPreference();
  useEffect(() => {
    if (location.hash === '#artwork') {
      requestAnimationFrame(() => document.querySelector('.weather-stage')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    }
  }, []);
  if (!variant) return <div className="other-space" data-still={still}><SiteUtility /><main className="layout-index" id="main"><span className="r-kicker">REVIEW ONLY · PRODUCTION IS UNCHANGED</span><h1>Keep the weather<br /><em>in sight.</em></h1><p>The original, the size-reduction proposal, and two new desktop alternatives. All use the original artwork and written interactions. Mobile retains the approved layout.</p><div className="review-choices">{variants.map(item => <article key={item.id}><h2>{item.name}</h2><p>{item.description}</p><a href={`?variant=${item.id}#artwork`}>Try the full interactive preview ↗</a></article>)}</div><p><a href="http://127.0.0.1:5173/docs/stage-5/weather-layout-alternatives/comparison.html">Open screenshot comparison ↗</a></p><p className="r-fine">No production edit, installation, commit, push or deployment. No final design approval is implied.</p></main></div>;
  return <div className="other-space" data-still={still} data-layout={variant.id}>
    <SiteUtility /><div className="d-world"><SiteHeader /><main id="main" tabIndex={-1}>
      <div className="layout-review-banner"><a href="/">← Compare all layouts</a><span>{variant.name} · Review only</span></div>
      <header className="detail-heading"><span className="r-kicker">A FICTIONAL EXHIBITION · JUNE VALE</span><h1 className="page-title">Borrowed<br /><em>Weather.</em></h1><p>An exhibition about keeping things that were never ours. Starting with a small piece of sky.</p></header>
      <div id="artwork">{['b', 'c'].includes(variant.id) ? <AlternativeArtwork variant={variant.id} /> : <WeatherArtwork />}</div>
      <section className="layout-curatorial"><span className="r-kicker">A NOTE FROM THIS IMAGINED ROOM</span><h2>The sky doesn’t<br />need a <em>keeper.</em></h2><p>Let the cloud go. Change the wind. Bring it back if you wish. The work is reversible, but its invitation is simple: care does not always mean control.</p><a href="/">Return to the layout comparison ↗</a></section>
    </main></div><SiteFooter />
  </div>;
}
