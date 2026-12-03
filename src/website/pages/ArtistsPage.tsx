import { artists } from '../content';
import { SiteLink } from '../SiteChrome';
import telephone from '../assets/telephone-960.jpg';
import weather from '../assets/weather-960.jpg';
export default function ArtistsPage() {
  return <div className="artists-page"><header className="artists-intro"><span className="r-kicker">THREE FICTIONAL PRACTICES · ONE UNREASONABLE WORLD</span><h1 className="page-title">In unusual<br /><em>company.</em></h1><p>Meet the people we imagined.<br />And the things they refuse to take for granted.</p></header>
    {artists.map((artist, index) => <article className={`artist-row artist-${index}`} id={artist.id} key={artist.id} aria-labelledby={`${artist.id}-name`}>
      <div className="artist-number" aria-hidden="true">0{index + 1}</div><div className="artist-name"><span className="r-kicker">FICTIONAL ARTIST · {artist.discipline}</span><h2 id={`${artist.id}-name`}>{artist.name.split(' ')[0]}<br /><em>{artist.name.split(' ')[1]}.</em></h2><p className="artist-quote">“{artist.line}”</p></div>
      <figure><img src={index === 2 ? weather : telephone} alt={index === 2 ? 'Detail from the yellow watering can composition.' : index === 0 ? 'Detail of the red receiver and blue chair.' : 'Detail from the telephone composition, where the cord leads to a lemon.'} width="960" height="640" loading="lazy" /><figcaption>Artwork detail, not an artist portrait.</figcaption></figure>
      <div className="artist-bio"><p>{artist.bio}</p><SiteLink className="text-link" to={`/exhibitions/${artist.exhibition}`}>See the exhibition ↗</SiteLink></div>
    </article>)}<p className="artist-disclosure r-fine">All three artists are fictional. Their biographies and roles are written for OTHER SPACE. Artwork production credits are separate from these imagined identities.</p>
  </div>;
}
