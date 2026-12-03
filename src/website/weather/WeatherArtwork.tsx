import { useId, useReducer, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Button } from '../../components/index';
import { cloudPosition, initialWeather, weatherReducer, windLabel } from './weather';
import { useMotionPreference } from '../useMotionPreference';
import weather640 from '../assets/weather-640.jpg';
import weather960 from '../assets/weather-960.jpg';
import weather1536 from '../assets/weather-1536.jpg';
import cloud from '../assets/cloud-800.png';
import cloud400 from '../assets/cloud-400.png';
import { useResponsiveCloudMotion } from './useResponsiveCloudMotion';
import './floating-weather.css';

export function WeatherImage({ priority = false }: { priority?: boolean }) {
  return <img src={weather1536} srcSet={`${weather640} 640w, ${weather960} 960w, ${weather1536} 1536w`} sizes="100vw" alt="An enormous yellow watering can and a tiny empty blue bowl, waiting in a lavender room." width="1536" height="1024" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'low'} />;
}
export function WeatherArtwork() {
  const [weather, dispatch] = useReducer(weatherReducer, initialWeather);
  const { still } = useMotionPreference();
  const id = useId();
  const position = cloudPosition(weather);
  const stage = useRef<HTMLDivElement>(null);
  const cloudImage = useRef<HTMLImageElement>(null);
  useResponsiveCloudMotion(stage, cloudImage);
  return <section className="weather-artwork weather-floating" aria-labelledby={id}>
    <div className="weather-heading"><span className="r-kicker">02 — A SMALL EXERCISE IN LETTING GO</span><h2 id={id}>You can borrow<br />the <em>weather.</em></h2><p>Keeping it is another matter.</p></div>
    <div className="weather-interaction">
    <div ref={stage} className="weather-stage" data-released={weather.released}>
      <WeatherImage />
      <img ref={cloudImage} className="weather-cloud" src={cloud} srcSet={`${cloud400} 400w, ${cloud} 800w`} sizes="25vw" width="800" height="409" alt={weather.released ? 'The borrowed cloud floats free of the watering can.' : 'A small sculptural cloud waits near the watering can.'} style={{ '--cloud-x': `${position.x}%`, '--cloud-y': `${position.y}%` } as CSSProperties} />
      <span className="weather-note" aria-hidden="true">no receipt.<br />no returns policy.<br /><em>just sky.</em></span>
    </div>
    <div className="weather-controls">
      <div><Button className="weather-release" onClick={() => dispatch({ type: weather.released ? 'return' : 'release' })}>{weather.released ? 'Bring it back' : 'Let it go'}</Button>
        <p className="weather-status" role="status" aria-live="polite">{weather.released ? 'The cloud is free. The bowl is still empty. That is enough.' : 'A cloud on loan. Nothing here needs fixing.'}</p></div>
      <label className="wind-control">Give it a little wind
        <input type="range" min="-100" max="100" step="5" value={weather.wind} aria-label="Wind direction" aria-valuetext={windLabel(weather.wind)} onChange={event => dispatch({ type: 'wind', value: Number(event.target.value) })} />
        <output>{windLabel(weather.wind)}</output>
      </label>
    </div>
    </div>
    <p className="weather-instructions r-fine">Choose “Let it go”, then change the wind. Use touch or a keyboard: Tab to each control, Enter or Space to release, arrow keys to change the wind. “Bring it back” returns the cloud and resets the wind. {still ? 'Still mode: every change is instant.' : 'The cloud moves only when you make a choice.'} No sound, dragging, camera or live weather data.</p>
  </section>;
}
