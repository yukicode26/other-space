import { useParams } from 'react-router';
import { Container, Section } from '../../components/index';
import { artists, exhibitionForSlug } from '../content';
import { SiteLink } from '../SiteChrome';
import { WeatherArtwork } from '../weather/WeatherArtwork';
import NotFoundPage from './NotFoundPage';
import telephone from '../assets/telephone-1536.jpg';
export default function ExhibitionPage() {
  const { slug } = useParams();
  const exhibition = exhibitionForSlug(slug);
  if (!exhibition) return <NotFoundPage />;
  const weather = exhibition.artwork === 'weather';
  return <article className={weather ? 'exhibition-detail detail-weather' : 'exhibition-detail detail-hold'}>
    <Section className="detail-heading" spacing="sm"><Container size="full"><SiteLink to="/exhibitions" className="back-link">← All exhibitions</SiteLink><span className="r-kicker">A FICTIONAL EXHIBITION · {exhibition.dates}</span><h1 className="page-title">{weather ? <>Borrowed<br /><em>Weather.</em></> : <>Please<br /><em>Hold.</em></>}</h1><p>{exhibition.description}</p><div className="artist-links">{artists.filter(artist => exhibition.artists.some(id => id === artist.id)).map(artist => <SiteLink key={artist.id} to={`/artists#${artist.id}`}>{artist.name} ↗</SiteLink>)}</div></Container></Section>
    {weather ? <WeatherArtwork /> : <figure className="detail-image"><img src={telephone} alt="A vast red telephone receiver rests on a tiny blue chair; its cord ends in a lemon." width="1536" height="1024" fetchPriority="high" /><figcaption>PLEASE HOLD · Original AI-assisted digital sculpture study for OTHER SPACE.</figcaption></figure>}
    <Section className="curatorial" spacing="sm"><Container size="full"><span className="r-kicker">A NOTE FROM THIS IMAGINED ROOM</span><h2>{weather ? <>The sky doesn’t<br />need a <em>keeper.</em></> : <>Nobody asked<br />the <em>lemon.</em></>}</h2><div><p>{weather ? 'A giant watering can waits beside a bowl too small to hold anything useful. A cloud hovers near its spout. It looks like a machine for keeping the weather. It is not very good at its job.' : 'The receiver is too large. The chair is too small. The lemon appears to be in charge. Please Hold asks what happens when useful objects forget to be useful.'}</p><p>{weather ? 'Let the cloud go. Change the wind. Bring it back if you wish. The work is reversible, but its invitation is simple: care does not always mean control.' : 'Ada Moss imagines the unruly sculpture. Remy Noon gives it three written ways to answer. There is no correct reply, no hidden task and nobody listening on the other end.'}</p><SiteLink className="text-link" to={weather ? '/artworks#weather' : '/artworks#telephone'}>{weather ? 'Meet both interactive works' : 'Answer the telephone'} ↗</SiteLink><p className="r-fine">Fictional artist roles describe the exhibition narrative. Visuals are original AI-assisted studies; they are not photographs of real works by these people. Full creation and rights notes are on the About page.</p></div></Container></Section>
  </article>;
}
