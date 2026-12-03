import { Container, Section } from '../components/index';
import { TelephoneArtwork } from './telephone/TelephoneArtwork';
import { MotionProvider } from './MotionProvider';
import { SiteUtility, SiteHeader, SiteFooter } from './SiteChrome';
import { useMotionPreference } from './useMotionPreference';
import telephone from './assets/telephone-1536.jpg';
import './website.css';

export function HomePage() {
  return <MotionProvider><HomeContent /></MotionProvider>;
}

function HomeContent() {
  const { still } = useMotionPreference();
  return (
    <div className="other-space" data-still={still}>
      <SiteUtility />
      <div className="d-world">
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <TelephoneArtwork />
          <Section className="d-story-section" spacing="sm" aria-labelledby="story-title">
            <Container size="full" className="d-story">
              <div className="d-lemon">
                <img src={telephone} alt="Detail of the lemon at the end of the telephone cord." width="1536" height="1024" loading="lazy" fetchPriority="low" />
                <span className="d-handnote">when life gives<br />you lemons,<br /><em>call them.</em></span>
              </div>
              <div className="d-story-copy">
                <span className="r-kicker">SOME THINGS JUST DON&apos;T ADD UP.</span>
                <h2 id="story-title">And that’s<br />the <em>point.</em></h2>
                <p>Everyday objects. Very unusual behaviour. In <em>Please Hold</em>, the familiar takes a small holiday from itself.</p>
                <p>Fictional artists Ada Moss and Remy Noon invite you to question what belongs where. Start with the telephone. See who answers.</p>
                <a href="#work">Try the line again ↗</a>
                <span className="r-fine">
                  {still ? 'Still mode: conversations and scale changes stay instant.' : 'The sculpture gives a small, slow wobble when you pick up.'}<br />
                  Every reply is a written part of this artwork. No microphone or AI chat.
                </span>
              </div>
            </Container>
          </Section>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
