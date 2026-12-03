import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import { Button, Container, Section } from '../../src/components/index';
import aDesktop from './evidence/a-desktop.png';
import aMobile from './evidence/a-mobile.png';
import bDesktop from './evidence/b-desktop.png';
import bMobile from './evidence/b-mobile.png';
import cDesktop from './evidence/c-desktop.png';
import cMobile from './evidence/c-mobile.png';


const media = window.matchMedia('(prefers-reduced-motion: reduce)');
const subscribe = (callback: () => void) => {
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
const getReducedMotion = () => media.matches;
const concepts = [
  { id: 'a', desktop: aDesktop, mobile: aMobile, name: 'The space between', title: 'A', description: 'An identity made from the distance between things.', interaction: 'Open and close a field of contour lines.', colour: 'Paper · ink · ultramarine', type: 'Helvetica Neue + Courier', motion: 'Scroll opens the title. Your hands open the artwork.' },
  { id: 'b', desktop: bDesktop, mobile: bMobile, name: 'Print in motion', title: 'B', description: 'A living exhibition poster. A small act of making.', interaction: 'Separate the ink plates. Pull your own print.', colour: 'Newsprint · vermilion · blue · yellow', type: 'Impact + Arial + Courier', motion: 'Colour plates shift out of register and settle back into place.' },
  { id: 'c', desktop: cDesktop, mobile: cMobile, name: 'Light room', title: 'C', description: 'A quiet room where light becomes a material.', interaction: 'Move a light source through a translucent sculpture.', colour: 'Midnight · frost · lilac · citron', type: 'Georgia + Helvetica Neue', motion: 'A slow orbit of light, with pointer or button control.' },
];

function MotionControl({ still, setStill, system }: { still: boolean; setStill: (value: boolean) => void; system: boolean }) {
  return <label className="motion-control"><input type="checkbox" checked={still} disabled={system} onChange={event => setStill(event.target.checked)} />Still mode<span className="motion-note">{system ? 'System preference' : 'Pause motion'}</span></label>;
}

function PreviewBar({ concept, still, setStill, system }: { concept: string; still: boolean; setStill: (value: boolean) => void; system: boolean }) {
  return <aside className="preview-bar" aria-label="Concept review"><a href="./index.html">← Compare concepts</a><span className="preview-name">Exploration {concept.toUpperCase()} · Not production</span><MotionControl still={still} setStill={setStill} system={system} /></aside>;
}

function Header({ concept }: { concept: string }) {
  return <header className={`gallery-header header-${concept}`}><a href="#home" className="wordmark" aria-label="OTHER SPACE home">OTHER<span>SPACE</span><span className="brand-dot" aria-hidden="true">°</span></a><span className="header-location">Independent contemporary art<br />Melbourne, Australia</span><nav aria-label="Main"><a href="#exhibition">On view</a><a href="#artwork">Play</a><a href="#visit">Visit ↗</a></nav></header>;
}

function Footer({ concept }: { concept: string }) {
  return <footer id="visit" className="gallery-footer"><div><span className="eyebrow">A place for other possibilities.</span><p>Come with a little curiosity.<br />Leave with something to think about.</p></div><div><h2>OTHER SPACE</h2><p>Melbourne, Australia</p><p className="fiction-note">Fictional gallery, artists and exhibitions.<br />No physical venue. All dates are illustrative.</p></div><a href="./index.html">Back to all concepts ↗</a><span className="footer-mark" aria-hidden="true">{concept === 'a' ? '(     )' : concept === 'b' ? 'O/S' : '◌'}</span></footer>;
}

function BetweenArtwork({ small = false }: { small?: boolean }) {
  const [distance, setDistance] = useState(42);
  return <div className="between-work"><div className="contour-stage" data-testid={small ? undefined : 'artwork'} style={{ '--distance': distance } as CSSProperties}>
    <svg viewBox="0 0 900 560" role="img" aria-label={`Two blue contour fields with ${distance} percent separation`}><title>Interval — an original contour study</title>
      {[0, 1].map(side => <g key={side} transform={`translate(${side === 0 ? -distance * 1.3 : distance * 1.3} 0)`} className="contour-group">
        {Array.from({ length: 31 }, (_, i) => <ellipse key={i} cx={side === 0 ? 382 : 518} cy="280" rx={65 + i * 4.3} ry={58 + i * 6.2} transform={`rotate(${side === 0 ? -28 : 28} ${side === 0 ? 382 : 518} 280)`} fill="none" stroke="currentColor" strokeWidth="0.9" />)}
      </g>)}
    </svg><span className="art-coordinate coord-left" aria-hidden="true">← OTHER</span><span className="art-coordinate coord-right" aria-hidden="true">SPACE →</span>
    </div>{!small && <div className="art-controls"><div className="range-control"><label htmlFor="distance">Distance <output htmlFor="distance">{distance}%</output></label><input id="distance" type="range" min="0" max="100" value={distance} onChange={event => setDistance(Number(event.target.value))} /></div><Button variant="secondary" onClick={() => setDistance(42)}>Reset distance</Button><p className="control-hint">Move the slider. Let the space take shape.<br />Keyboard: focus the slider and use the arrow keys.</p></div>}</div>;
}

function SpaceBetween() {
  return <><Header concept="a" /><main id="main"><section id="home" className="a-hero"><div className="a-topline"><span>There is always room</span><span>for another way of seeing.</span></div><h1 className="a-title"><span>OTHER</span><span>SPACE</span></h1><div className="a-art-intro"><span className="vertical-label">AN INDEPENDENT SPACE FOR CONTEMPORARY ART</span><BetweenArtwork small /><span className="a-side-note">Not quite here. <br />Not quite there. <br />Something in between.</span></div><div className="a-hero-bottom"><span>Melbourne · Est. in imagination</span><a href="#exhibition">Step into the space ↓</a></div></section>
    <Section id="exhibition" className="a-exhibition" spacing="xl"><Container size="full"><div className="a-exhibition-grid"><div><span className="eyebrow">On view · Fictional exhibition</span><h2>The shape<br />of absence<span className="blue-period">.</span></h2></div><div className="exhibition-copy"><p>What happens in the space we leave open? Three artists make room for things that are easy to miss.</p><p className="mono">12 FEB — 28 MAR 2027<br />Mara Vale · Ivo Reed · Nia Sol<br />Fictional artists</p><a className="text-link" href="#artwork">Meet the work ↗</a></div></div></Container></Section>
    <section id="artwork" className="a-interactive"><div className="art-heading"><div><span className="eyebrow">An artwork you can change</span><h2>Interval</h2></div><p>Two forms. One shared space.<br />Change the distance. Notice what remains.</p></div><BetweenArtwork /><div className="art-credit">Original digital study created for OTHER SPACE · SVG · 2026</div></section>
    <section className="a-statement"><p>Art can be a pause.<br />A question.<br /><span>A little more room.</span></p><a href="#visit">A space for you, too ↗</a></section></main><Footer concept="a" /></>;
}

function PrintArtwork({ poster = false }: { poster?: boolean }) {
  const [plates, setPlates] = useState([true, true, true]);
  const [register, setRegister] = useState(24);
  const [edition, setEdition] = useState(0);
  const colours = ['Yellow', 'Blue', 'Red'];
  return <div className={`print-work ${poster ? 'poster-work' : ''}`}><div className="print-stage" data-testid={poster ? undefined : 'artwork'}><svg viewBox="0 0 640 640" role="img" aria-label={`Overlapping flower-like ink plates. ${colours.filter((_, i) => plates[i]).join(', ') || 'No'} plates visible. Edition ${edition + 1}.`}><title>Overprint — an original digital print</title><defs><pattern id={poster ? 'poster-dots' : 'print-dots'} width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="currentColor" /></pattern></defs><rect width="640" height="640" fill="var(--paper)" />
      {[0, 1, 2].map(plate => <g key={plate} className={`ink-plate ink-${plate}`} opacity={plates[plate] ? 1 : 0} style={{ transform: `translate(${(plate - 1) * register * 0.8}px, ${(plate - 1) * register * 0.45}px) rotate(${edition * 17 + plate * 30}deg)` }}>
        {Array.from({ length: 8 }, (_, petal) => <ellipse key={petal} cx="320" cy="218" rx="53" ry="140" transform={`rotate(${petal * 45} 320 320)`} />)}<circle cx="320" cy="320" r="76" fill="var(--paper)" /></g>)}
      <rect width="640" height="640" fill={`url(#${poster ? 'poster-dots' : 'print-dots'})`} opacity="0.14" />
      <g className="registration-marks" fill="none" stroke="currentColor" strokeWidth="1"><path d="M20 32h24M32 20v24M596 32h24M608 20v24M20 608h24M32 596v24M596 608h24M608 596v24" /><circle cx="32" cy="32" r="8" /><circle cx="608" cy="608" r="8" /></g>
    </svg></div>{!poster && <><div className="print-controls"><fieldset><legend>Ink plates</legend><div className="plate-buttons">{colours.map((name, index) => <Button key={name} variant="secondary" aria-pressed={plates[index]} onClick={() => setPlates(current => current.map((visible, i) => i === index ? !visible : visible))}><span className={`ink-swatch swatch-${index}`} aria-hidden="true" />{name}<span>{plates[index] ? 'On' : 'Off'}</span></Button>)}</div></fieldset><div className="range-control"><label htmlFor="registration">Misregistration <output>{register}%</output></label><input id="registration" type="range" min="0" max="60" value={register} onChange={event => setRegister(Number(event.target.value))} /></div><div className="print-actions"><Button onClick={() => setEdition(value => value + 1)}>Pull a print ↗</Button><Button variant="secondary" onClick={() => { setEdition(0); setRegister(24); setPlates([true, true, true]); }}>Reset print</Button></div><p className="edition-status" role="status">Digital edition {String(edition + 1).padStart(2, '0')} · {plates.filter(Boolean).length} ink plates</p></div><p className="control-hint">Switch inks with Enter or Space. Use the slider’s arrow keys to move the plates.</p></>}</div>;
}

function PrintInMotion() {
  return <><Header concept="b" /><main id="main"><section id="home" className="b-hero"><div className="b-headline"><span className="eyebrow">OTHER SPACE PRESENTS · A FICTIONAL EXHIBITION</span><h1>MAKE<br /><span>SOME</span><br />ROOM<span className="b-asterisk" aria-hidden="true">✳</span></h1><div className="b-date"><span>12 FEB<br />28 MAR</span><span>2027<br />MELBOURNE</span></div></div><div className="b-poster"><PrintArtwork poster /><div className="poster-caption"><span>COLOUR OUTSIDE THE LINES.</span><a href="#artwork">Make your mark ↗</a></div></div></section>
    <div className="b-ribbon"><span>ART IS A WORK IN PROGRESS.</span><span aria-hidden="true">SO ARE WE. ↗</span></div>
    <section id="exhibition" className="b-exhibition"><span className="eyebrow">ON VIEW / FICTIONAL EXHIBITION</span><h2>Perfect is<br /><em>overrated.</em></h2><div><p>Wrong colours. Happy accidents. A print that never quite lines up.</p><p>Come and see what happens when Mara Vale, Ivo Reed and Nia Sol let go of the plan.</p><span className="mono">THREE FICTIONAL ARTISTS. NO STRAIGHT LINES.</span></div></section>
    <section id="artwork" className="b-interactive"><div className="b-work-heading"><span className="eyebrow">THE PRINT TABLE</span><h2>Your turn.</h2><p>Three inks. More than one way to get it wrong.<br />Take a plate away. Move it. Make something yours.</p></div><PrintArtwork /><p className="art-credit">Overprint · Original digital study created for OTHER SPACE · SVG · 2026</p></section>
    <section className="b-invitation"><p>GOOD ART.<br />OPEN DOOR.<br /><span>OTHER SPACE.</span></p><a href="#visit">Get to know the space ↗</a></section></main><Footer concept="b" /></>;
}

function LightArtwork({ hero = false, still }: { hero?: boolean; still: boolean }) {
  const [position, setPosition] = useState(50);
  const [scene, setScene] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const id = hero ? 'hero' : 'room';
  const names = ['Afterglow', 'Blue hour', 'First light'];
  const resetPointer = () => { stage.current?.style.setProperty('--pointer-x', '0px'); };
  return <div className={`light-work ${hero ? 'hero-light' : ''}`}><div className={`light-stage scene-${scene}`} ref={stage} data-testid={hero ? undefined : 'artwork'} style={{ '--light-x': `${(position - 50) * 2.3}px` } as CSSProperties} onPointerMove={event => {
    if (still || event.pointerType !== 'mouse' || hero) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 130}px`);
  }} onPointerLeave={resetPointer}>
    <svg viewBox="0 0 1000 720" role="img" aria-label={`Translucent light sculpture. ${names[scene]} scene. Light position ${position} percent.`}><title>Soft Matter — an original light study</title><defs>
      <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9ffe5" stopOpacity="0.85" /><stop offset="0.35" stopColor="#a6a0ff" stopOpacity="0.22" /><stop offset="0.7" stopColor="#dce8ff" stopOpacity="0.04" /><stop offset="1" stopColor="#cde283" stopOpacity="0.7" /></linearGradient>
      <radialGradient id={`glow-${id}`}><stop stopColor="var(--light-colour)" stopOpacity="0.6" /><stop offset="1" stopColor="var(--light-colour)" stopOpacity="0" /></radialGradient>
      <linearGradient id={`edge-${id}`}><stop stopColor="#c7d5ff" stopOpacity="0.1" /><stop offset="0.5" stopColor="#f0f4d5" /><stop offset="1" stopColor="#cfb5ff" stopOpacity="0.1" /></linearGradient>
    </defs><ellipse cx="500" cy="640" rx="300" ry="34" fill="#000" opacity="0.35" /><g className="light-orbit"><ellipse cx="500" cy="340" rx="360" ry="310" fill={`url(#glow-${id})`} /></g>
      <g className="glass-sculpture">{Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${(i - 6.5) * 21} ${(i - 6.5) * -5})`}><path d="M390 570 L390 270 C390 105 610 105 610 270 L610 570 Z" fill={`url(#glass-${id})`} stroke={`url(#edge-${id})`} strokeWidth="1.2" opacity={0.35 + i * 0.035} /></g>)}</g><g className="light-orbit"><path d="M270 585Q500 420 730 585" fill="none" stroke={`url(#edge-${id})`} strokeWidth="2" /></g>
    </svg>{!hero && <span className="light-stage-label">{names[scene]} · Light study</span>}</div>
    {!hero && <div className="light-controls"><div className="range-control"><label htmlFor="light-position">Light position <output>{position}%</output></label><input id="light-position" type="range" min="0" max="100" value={position} onChange={event => { resetPointer(); setPosition(Number(event.target.value)); }} /></div><div className="light-scenes" role="group" aria-label="Light scene">{names.map((name, index) => <Button key={name} variant="secondary" aria-pressed={scene === index} onClick={() => setScene(index)}>{name}</Button>)}</div><Button variant="secondary" onClick={() => { setPosition(50); setScene(0); resetPointer(); }}>Reset light</Button><p className="control-hint">{still ? 'Still mode: choose a scene or set the light position. No drift or pointer movement.' : 'Move your pointer across the work, or use the controls. The light drifts slowly when motion is on.'}<br />Keyboard: Tab to a control, then use arrow keys or Enter.</p></div>}
  </div>;
}

function LightRoom({ still }: { still: boolean }) {
  return <><Header concept="c" /><main id="main"><section id="home" className="c-hero"><div className="c-hero-copy"><span className="eyebrow">A SPACE TO SEE DIFFERENTLY</span><h1>Stay<br />a little<br /><em>longer.</em></h1><p>Art that meets you<br />where you are.</p><a className="c-entry" href="#exhibition"><span aria-hidden="true">↘</span> Enter the room</a></div><div className="c-hero-art"><LightArtwork hero still={still} /><div className="c-art-caption"><span>SOFT MATTER</span><span>A study in light · 2026</span></div></div><span className="c-location">OTHER SPACE · MELBOURNE</span></section>
    <section id="exhibition" className="c-exhibition"><span className="eyebrow">ON VIEW · FICTIONAL EXHIBITION</span><h2>Nothing stays<br />quite the <em>same.</em></h2><div><p>Light moves. Edges soften. A familiar shape becomes something else.</p><p>A fictional exhibition by Nia Sol, with Mara Vale and Ivo Reed. An invitation to look again.</p><span className="mono">12 FEBRUARY — 28 MARCH 2027</span></div></section>
    <section id="artwork" className="c-interactive"><div className="c-work-heading"><span className="eyebrow">A SMALL EXPERIMENT IN SEEING</span><h2>Soft <em>Matter</em></h2><p>Same form. A different light.<br />Take your time with it.</p></div><LightArtwork still={still} /><p className="art-credit">Original digital study created for OTHER SPACE · SVG · 2026</p></section>
    <section className="c-statement"><span className="eyebrow">ABOUT THE SPACE</span><p>Some things only<br />appear when we<br /><em>slow down.</em></p><a href="#visit">Find a little room ↗</a></section></main><Footer concept="c" /></>;
}

function Comparison() {
  return <div className="comparison"><a className="skip-link" href="#main">Skip to content</a><header className="comparison-header"><span className="comparison-logo">OTHER SPACE</span><span>CREATIVE EXPLORATION · DEC 2026</span><span>Independent prototypes</span></header><main id="main"><section className="comparison-intro"><span className="eyebrow">ONE GALLERY. THREE POSSIBILITIES.</span><h1>What could<br /><em>other</em> look like?</h1><p>Three ways into a fictional Melbourne art space.<br />Open a concept. Move things around. Take your time.</p><span className="review-tag">Prototypes only · Awaiting human creative approval</span></section><section className="concept-grid" aria-label="Compare creative directions">{concepts.map(concept => <article className={`concept-card concept-${concept.id}`} key={concept.id}><a className="concept-image-link" href={`./${concept.id}.html`} aria-label={`Open ${concept.title} — ${concept.name}`}><img src={concept.desktop} alt={`Desktop homepage preview of ${concept.name}`} width="1440" height="1000" /><span className="concept-letter">{concept.title}</span><span className="open-label">Explore concept ↗</span></a><div className="concept-card-copy"><h2>{concept.name}</h2><p>{concept.description}</p><dl><dt>Interaction</dt><dd>{concept.interaction}</dd><dt>Motion</dt><dd>{concept.motion}</dd><dt>Palette</dt><dd>{concept.colour}</dd><dt>Typography</dt><dd>{concept.type}</dd></dl><div className="concept-links"><a href={`./${concept.id}.html`}>Open full preview ↗</a><a href={concept.mobile}>Mobile capture ↗</a></div></div></article>)}</section><Section className="review-notes" spacing="xl"><Container size="full"><h2>Try each with your hands.</h2><div className="review-columns"><p><strong>Desktop & mobile</strong><br />Each full preview adapts to your screen. Mobile captures show the layout at 375px.</p><p><strong>Keyboard & still mode</strong><br />Use Tab, Enter and the sliders’ arrow keys. Still mode pauses motion and keeps every artwork usable. Your system’s reduced-motion preference is respected.</p><p><strong>Original studies</strong><br />All three artworks were made for these prototypes with SVG. The gallery, artists and exhibitions are fictional. No external images, fonts or animation libraries.</p></div></Container></Section></main><footer className="comparison-footer"><span>OTHER SPACE — a fictional independent gallery.</span><span>No direction selected yet.</span></footer></div>;
}

export default function App() {
  const system = useSyncExternalStore(subscribe, getReducedMotion);
  const [manualStill, setManualStill] = useState(false);
  const still = system || manualStill;
  const concept = window.location.pathname.split('/').at(-1)?.replace('.html', '') ?? 'index';
  useEffect(() => {
    document.documentElement.dataset.still = String(still);
    document.documentElement.dataset.concept = concept;
  }, [still, concept]);
  if (!['a', 'b', 'c'].includes(concept)) return <Comparison />;
  return <div className={`preview concept-${concept}`} data-still={still}><a className="skip-link" href="#main">Skip to content</a><PreviewBar concept={concept} still={still} setStill={setManualStill} system={system} />{concept === 'a' ? <SpaceBetween /> : concept === 'b' ? <PrintInMotion /> : <LightRoom still={still} />}</div>;
}

