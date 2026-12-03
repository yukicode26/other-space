import { TelephoneArtwork } from '../telephone/TelephoneArtwork';
import { WeatherArtwork } from '../weather/WeatherArtwork';
export default function ArtworksPage() {
  return <div className="artworks-page"><header className="artworks-intro"><span className="r-kicker">TWO ORIGINAL INTERACTIVE WORKS · NO RIGHT ANSWER</span><h1 className="page-title">Please<br /><em>touch.</em></h1><p>Some art asks you to stand back.<br />These two would rather you joined in.</p><p className="r-fine">Use the buttons and sliders with touch or a keyboard. Still mode is available on every page; your system reduced-motion setting is also respected. Nothing is recorded or sent.</p></header>
    <article id="telephone"><div className="artwork-caption"><span className="r-kicker">01 · PLEASE HOLD</span><p>A conversation with your expectations. Three written replies. One very large receiver.</p></div><TelephoneArtwork headingLevel={2} /></article>
    <article id="weather"><WeatherArtwork /></article>
    <p className="artwork-credits r-fine">Both visual compositions are original AI-assisted studies created for OTHER SPACE. Ada Moss, Remy Noon and June Vale are fictional exhibition roles. All interaction is local, scripted and reversible.</p>
  </div>;
}
