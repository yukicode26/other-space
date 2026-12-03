import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { Button } from '../../../src/components/index';
import strange from './assets/d-strange.jpg';
import collage from './assets/e-collage.jpg';
import world from './assets/f-world.jpg';
import chaos from './assets/g-chaos.jpg';
import aPreview from './evidence/a-desktop-thumb.jpg';
import bPreview from './evidence/b-desktop-thumb.jpg';
import cPreview from './evidence/c-desktop-thumb.jpg';
import gPreview from './evidence/g-desktop-thumb.jpg';
import fPreview from './evidence/f-desktop-thumb.jpg';
import ePreview from './evidence/e-desktop-thumb.jpg';
import dPreview from './evidence/d-desktop-thumb.jpg';
import aMobile from '../evidence/a-mobile.png';
import bMobile from '../evidence/b-mobile.png';
import cMobile from '../evidence/c-mobile.png';
import dMobile from './evidence/d-mobile.png';
import eMobile from './evidence/e-mobile.png';
import fMobile from './evidence/f-mobile.png';
import gMobile from './evidence/g-mobile.png';


const media = window.matchMedia('(prefers-reduced-motion: reduce)');
const subscribe = (notify: () => void) => {
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const snapshot = () => media.matches;
const names: Record<string, string> = { d: 'Beautifully Strange', e: 'Cut & Paste', f: 'Another World', g: 'Beautiful Chaos' };

function ReviewBar({ id, still, system, setStill }: { id: string; still: boolean; system: boolean; setStill: (value: boolean) => void }) {
  return <aside className="r-review" aria-label="Creative review"><a href="./index.html">← All seven concepts</a><span>{id.toUpperCase()} — {names[id]}<span className="r-prototype"> · Prototype</span></span><label><input type="checkbox" checked={still} disabled={system} onChange={event => setStill(event.target.checked)} />Still mode<span className="r-system">{system ? ' · System preference' : ''}</span></label></aside>;
}

function Nav({ id }: { id: string }) {
  return <header className={`r-nav nav-${id}`}><a className="r-logo" href="#main" aria-label="OTHER SPACE home">OTHER<span>SPACE</span><sup>↗</sup></a><span className="r-nav-caption">An independent art space<br />Melbourne, Australia</span><nav aria-label="Main"><a href="#work">The work</a><a href="#about">The space ↗</a></nav></header>;
}

function Footer({ id }: { id: string }) {
  return <footer className={`r-footer footer-${id}`} id="about"><div><span className="r-kicker">A FICTIONAL INDEPENDENT GALLERY</span><h2>Room for<br /><em>something else.</em></h2></div><div className="r-footer-info"><p>Contemporary art, a little left of centre.<br />Imagined in Melbourne, Australia.</p><p className="r-fine">OTHER SPACE and all artists and exhibitions shown here are fictional. There is no physical venue. Images are original AI-assisted studies created for these prototypes.</p><a href="./index.html">Back to the seven possibilities ↗</a></div><span className="r-footer-word" aria-hidden="true">OTHER SPACE</span></footer>;
}

const messages = [
  { title: 'Hello, stranger.', body: 'You have reached the Department of Unreasonable Possibilities. How can we misdirect you?', tag: 'The line is open.' },
  { title: 'Good. Stay lost.', body: 'Take the next left at the impossible. If you reach the sensible, you have gone too far.', tag: 'There is no wrong turn.' },
  { title: 'Looking is enough.', body: 'No right answers. No dress code. Just you, a very large telephone, and a very small chair.', tag: 'Please do not sit on the telephone.' },
  { title: 'A message for you.', body: 'The ordinary called. It would like a day off. We said yes.', tag: 'See what happens next.' },
];

function BeautifullyStrange({ still }: { still: boolean }) {
  const [call, setCall] = useState(-1);
  const [scale, setScale] = useState(0);
  return <><div className="d-world"><Nav id="d" /><main id="main"><section className={`d-scene ${call >= 0 ? 'call-open' : ''}`} id="work" aria-labelledby="d-title"><div className="d-photo-wrap"><img src={strange} alt="An enormous red telephone receiver balanced on a tiny blue chair, its yellow cord plugged into a lemon." width="1536" height="1024" fetchPriority="high" className="d-photo" style={{ '--sculpture-scale': 1 + scale * .003 } as CSSProperties} /></div><div className="d-title-block"><span className="r-kicker">OTHER SPACE PRESENTS</span><h1 id="d-title">A little<br />out of the<br /><em>ordinary.</em></h1><p>Art for the wonderfully<br />unreasonable part of you.</p><Button className="d-answer" onClick={() => setCall(value => value < 0 ? 0 : -1)} aria-expanded={call >= 0} aria-controls="phone-conversation"><span aria-hidden="true">↗</span>{call < 0 ? 'Answer the unexpected' : 'Hang up'}</Button></div><span className="d-exhibit-label">PLEASE HOLD.<br /><span>A fictional exhibition<br />12 Feb — 28 Mar 2027</span></span><div className="d-sticker" aria-hidden="true">NOTHING<br />TO SEE<br /><em>normally.</em></div>
      {call >= 0 && <div className="d-conversation" id="phone-conversation"><div className="d-call-text" role="status"><span className="r-kicker">{messages[call].tag}</span><h2>{messages[call].title}</h2><p>{messages[call].body}</p></div><div className="d-replies"><Button onClick={() => setCall(1)}>I got lost</Button><Button onClick={() => setCall(2)}>Just looking</Button><Button onClick={() => setCall(3)}>Surprise me</Button></div></div>}
      <div className="d-scene-bottom"><span className="r-fine">PLEASE HOLD · Original digital sculpture study</span><label className="d-scale">How unreasonable? <input type="range" aria-label="Sculpture scale" min="0" max="100" value={scale} onChange={event => setScale(Number(event.target.value))} /><output>{scale === 0 ? 'Slightly' : scale < 60 ? 'Quite' : 'Very'}</output></label><span className="d-scroll">Keep your curiosity. ↓</span></div>
    </section><section className="d-story"><div className="d-lemon"><img src={strange} alt="Detail of the lemon at the end of the telephone cord." width="1536" height="1024" loading="lazy" /><span className="d-handnote">when life gives<br />you lemons,<br /><em>call them.</em></span></div><div className="d-story-copy"><span className="r-kicker">SOME THINGS JUST DON'T ADD UP.</span><h2>And that’s<br />the <em>point.</em></h2><p>Everyday objects. Very unusual behaviour. In <em>Please Hold</em>, the familiar takes a small holiday from itself.</p><p>Fictional artists Ada Moss and Remy Noon invite you to question what belongs where. Start with the telephone. See who answers.</p><a href="#work">Try the line again ↗</a><span className="r-fine">{still ? 'Still mode: conversations and scale changes stay instant.' : 'The sculpture gives a small, slow wobble when you pick up.'}<br />Every reply is a written part of this artwork. No microphone or AI chat.</span></div></section></main></div><Footer id="d" /></>;
}

type Piece = { x: number; y: number; angle: number };
const initialPieces: Piece[] = [{ x: 53, y: 30, angle: -9 }, { x: 64, y: 57, angle: 6 }, { x: 32, y: 69, angle: -15 }];
const pieceNames = ['The hand', 'The eye', 'The flower'];
function CutAndPaste() {
  const [pieces, setPieces] = useState<Piece[]>(initialPieces);
  const [selected, setSelected] = useState(1);
  const [edition, setEdition] = useState(1);
  const board = useRef<HTMLDivElement>(null);
  const drag = useRef<{ index: number; startX: number; startY: number; x: number; y: number } | null>(null);
  const move = (dx: number, dy: number) => setPieces(current => current.map((piece, index) => index === selected ? { ...piece, x: Math.max(26, Math.min(74, piece.x + dx)), y: Math.max(30, Math.min(70, piece.y + dy)) } : piece));
  const pointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const active = drag.current;
    if (!active || !board.current) return;
    const rect = board.current.getBoundingClientRect();
    setPieces(current => current.map((piece, index) => index === active.index ? { ...piece, x: Math.max(26, Math.min(74, active.x + (event.clientX - active.startX) / rect.width * 100)), y: Math.max(30, Math.min(70, active.y + (event.clientY - active.startY) / rect.height * 100)) } : piece));
  };
  return <><Nav id="e" /><main id="main"><section className="e-spread" id="work"><div className="e-paper-art"><img src={collage} width="1536" height="1024" alt="A torn-paper collage: a sculptor’s hand becomes a mountain, a red eye looks out below it, and a blue paper flower grows from the edge." fetchPriority="high" /></div><div className="e-issue"><span>OTHER SPACE</span><span>AN UNFINISHED JOURNAL<br />MELBOURNE · ISSUE 01</span></div><h1 className="e-headline"><span>Nothing</span><span className="e-cut-word">in its</span><span>right</span><em>place.</em></h1><span className="e-pencil-note">a little cut here.<br />a different world there.</span><a className="e-tape-link" href="#collage-table">Make something of it ↘</a><div className="e-bottom-note"><span>IN PIECES · A FICTIONAL EXHIBITION</span><span>12 FEB — 28 MAR 2027</span></div></section>
    <section className="e-editorial"><span className="r-kicker">A NOTE FROM THE EDITORS</span><h2>Meaning is<br />a moving <em>target.</em></h2><div><p>A mountain becomes a hand. A glance becomes a landscape. Take a familiar image apart and it starts to tell a different story.</p><p><em>In Pieces</em> brings together fictional artists Kit Rowe and Alma Park. The work is never quite finished. That’s where you come in.</p></div><span className="e-scribble" aria-hidden="true">↝</span></section>
    <section className="e-table" id="collage-table" aria-labelledby="e-table-title"><div className="e-table-top"><div><span className="r-kicker">THE CUTTING TABLE</span><h2 id="e-table-title">Make a different<br /><em>kind of sense.</em></h2></div><p>Pick up a piece. Put it somewhere else.<br />This page belongs to you for a moment.</p></div><div className="e-table-layout"><div className="e-board" ref={board} data-testid="collage-board" aria-label="Interactive collage composition"><span className="e-board-note" aria-hidden="true">There are no instructions.<br />(Except the ones next to this.)</span>{pieces.map((piece, index) => <button key={index} className={`e-piece piece-${index} ${selected === index ? 'piece-selected' : ''}`} aria-label={`Select ${pieceNames[index]}`} aria-pressed={selected === index} style={{ left: `${piece.x}%`, top: `${piece.y}%`, '--angle': `${piece.angle}deg`, backgroundImage: `url(${collage})` } as CSSProperties} onClick={() => setSelected(index)} onKeyDown={event => {
      const directions: Record<string, [number, number]> = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] };
      if (directions[event.key]) { event.preventDefault(); setSelected(index); const [dx, dy] = directions[event.key]; setPieces(current => current.map((p, i) => i === index ? { ...p, x: Math.max(26, Math.min(74, p.x + dx)), y: Math.max(30, Math.min(70, p.y + dy)) } : p)); }
    }} onPointerDown={event => { setSelected(index); event.currentTarget.setPointerCapture(event.pointerId); drag.current = { index, startX: event.clientX, startY: event.clientY, x: piece.x, y: piece.y }; }} onPointerMove={pointerMove} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}><span className="r-sr-only">{pieceNames[index]} at {Math.round(piece.x)} percent across, {Math.round(piece.y)} percent down</span></button>)}<span className="e-edition">COMPOSITION {String(edition).padStart(2, '0')}</span></div><div className="e-tools"><span className="r-kicker">YOUR MATERIALS</span><div className="e-selection" role="group" aria-label="Choose a collage piece">{pieceNames.map((name, index) => <Button variant="secondary" key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{name}</Button>)}</div><span className="r-fine">MOVE {pieceNames[selected].toUpperCase()}</span><div className="e-directions"><Button variant="secondary" aria-label="Move piece left" onClick={() => move(-3, 0)}>←</Button><Button variant="secondary" aria-label="Move piece up" onClick={() => move(0, -3)}>↑</Button><Button variant="secondary" aria-label="Move piece down" onClick={() => move(0, 3)}>↓</Button><Button variant="secondary" aria-label="Move piece right" onClick={() => move(3, 0)}>→</Button></div><Button variant="secondary" onClick={() => setPieces(current => current.map((p, index) => index === selected ? { ...p, angle: p.angle + 15 } : p))}>Turn the piece ↻</Button><Button onClick={() => { setEdition(n => n + 1); setPieces(current => current.map((_, index) => ({ x: 26 + ((edition * 23 + index * 31) % 48), y: 30 + ((edition * 17 + index * 23) % 40), angle: ((edition * 13 + index * 19) % 44) - 22 }))); }}>Start another story ↗</Button><Button variant="secondary" onClick={() => { setPieces(initialPieces); setEdition(1); setSelected(1); }}>Reset composition</Button><p className="e-live r-fine" role="status">{pieceNames[selected]} selected · Composition {edition}</p><p className="r-fine">Drag a piece, use the move buttons, or focus a cutout and press the arrow keys. All three ways do the same thing.</p></div></div><p className="r-credit">Original AI-assisted collage; cutouts sampled from the same original composition. No found publication pages.</p></section></main><Footer id="e" /></>;
}

const rooms = [
  { name: 'The threshold', title: 'Somewhere', italic: 'else.', description: 'Leave the familiar at the door.', detail: 'Stand at the entrance. A floating form interrupts an otherwise quiet room.', className: 'threshold' },
  { name: 'The reflection', title: 'Above.', italic: 'Below.', description: 'Which way is the work falling?', detail: 'Move toward the pool. The sculpture and its reflection exchange places.', className: 'reflection' },
  { name: 'The impossible stair', title: 'A different', italic: 'way up.', description: 'The next room is a question.', detail: 'Look to the curling stair. A door with no promised destination.', className: 'stair' },
];
function AnotherWorld() {
  const [room, setRoom] = useState(0);
  const [look, setLook] = useState(50);
  const scene = rooms[room];
  return <><div className={`f-world view-${scene.className}`}><Nav id="f" /><main id="main"><section className="f-room" id="work" aria-labelledby="f-title"><div className="f-image-window"><img className="f-image" src={world} alt="An impossible terracotta gallery beside a mint sea. A silver fabric-like sculpture floats over a reflecting pool, beside a curling staircase." width="1536" height="1024" fetchPriority="high" style={{ '--look-offset': `${(look - 50) * .1}%` } as CSSProperties} /></div><div className="f-shade" /><div className="f-room-title" key={room}><span className="r-kicker">OTHER SPACE · A GALLERY BEYOND THE FAMILIAR</span><h1 id="f-title">{scene.title}<br /><em>{scene.italic}</em></h1><p>{scene.description}</p></div><span className="f-side-label">NO FIXED POINT · FICTIONAL EXHIBITION</span><div className="f-room-status" role="status"><span>{String(room + 1).padStart(2, '0')} / 03</span><p>{scene.name}<small>{scene.detail}</small></p></div><div className="f-navigation"><div className="f-room-buttons" role="group" aria-label="Choose a perspective">{rooms.map((item, index) => <Button key={item.name} variant="secondary" aria-pressed={room === index} onClick={() => { setRoom(index); setLook(50); }}><span>{String(index + 1).padStart(2, '0')}</span>{item.name}</Button>)}</div><Button className="f-enter" onClick={() => { setRoom(value => (value + 1) % 3); setLook(50); }}>{room === 2 ? 'Return to the threshold' : 'Go a little further'} <span aria-hidden="true">↗</span></Button><label className="f-look">Change your viewpoint<input type="range" aria-label="Viewpoint" min="0" max="100" value={look} onChange={event => setLook(Number(event.target.value))} /><output>{look}%</output></label></div></section>
    <section className="f-after"><span className="r-kicker">YOU ARE STILL HERE. IT JUST FEELS DIFFERENT.</span><h2>Space is a way<br />of <em>thinking.</em></h2><div><p>In <em>No Fixed Point</em>, a room becomes a proposition. Gravity takes a break. Reflections stop agreeing with their objects.</p><p>A fictional exhibition by Elio Venn and Sora Finch. Three perspectives of one original imagined space. Stay as long as you like.</p><span className="r-fine">12 FEBRUARY — 28 MARCH 2027<br />Use the perspective buttons or the viewpoint slider.<br />Still mode changes views instantly, without a travelling transition.</span><a href="#work">Enter the room again ↗</a></div></section></main></div><Footer id="f" /></>;
}

type Mark = { x: number; y: number; angle: number; text: string };
const markWords = ['WHY NOT?', 'MORE!', 'OTHER', 'YES, AND?', 'KEEP GOING', 'WHAT IF?'];
function BeautifulChaos({ still }: { still: boolean }) {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [intensity, setIntensity] = useState(35);
  const [edition, setEdition] = useState(1);
  const addMark = (x?: number, y?: number) => setMarks(current => [...current.slice(-11), { x: x ?? 23 + ((current.length * 23 + edition * 7) % 57), y: y ?? 25 + ((current.length * 19 + edition * 11) % 48), angle: (current.length * 19) % 35 - 17, text: markWords[current.length % markWords.length] }]);
  return <><Nav id="g" /><main id="main"><section className="g-poster" id="work" aria-labelledby="g-title" style={{ '--chaos': intensity / 100 } as CSSProperties}><div className="g-art-window"><img src={chaos} alt="A wildly coloured print of giant orchids, melting faces, a grinning sun, tangled ink creatures and checkerboard ribbons." width="1536" height="1024" fetchPriority="high" className={`g-art remix-${edition % 3}`} /></div><div className="g-headline"><span className="g-small-label">OTHER SPACE / ZERO STRAIGHT LINES</span><h1 id="g-title"><span>BEAUTIFUL</span><span>CHA<span className="g-o">O</span>S<span className="g-bang">!</span></span></h1><p>Too much?<br /><em>Just enough.</em></p></div><a className="g-float-label" href="#compose">MAKE<br />A LITTLE<br />MESS ↘</a><div className="g-on-view">FULL FEELING.<br /><span>A fictional exhibition<br />12 Feb — 28 Mar 2027</span></div><div className="g-mark-canvas" role="group" aria-label="Your composition marks">{marks.map((mark, index) => <span className="g-mark" key={`${edition}-${index}-${mark.text}`} aria-hidden="true" style={{ left: `${mark.x}%`, top: `${mark.y}%`, '--mark-angle': `${mark.angle}deg` } as CSSProperties}>{mark.text}</span>)}</div><div className="g-compose" id="compose"><span className="r-kicker">THIS POSTER IS NOT FINISHED.</span><div className="g-tool-row"><Button onClick={() => addMark()}>Add your mark ↗</Button><Button variant="secondary" disabled={marks.length === 0} onClick={() => setMarks(current => current.slice(0, -1))}>Undo mark</Button><Button variant="secondary" onClick={() => { setEdition(value => value + 1); setMarks([]); }}>Remix the world ↻</Button><Button variant="secondary" onClick={() => { setMarks([]); setIntensity(35); setEdition(1); }}>Reset poster</Button></div><div className="g-compose-bottom"><label>Order <input type="range" aria-label="Chaos intensity" min="0" max="100" value={intensity} onChange={event => setIntensity(Number(event.target.value))} />Chaos <output>{intensity}%</output></label><p role="status">Edition {edition} · {marks.length} {marks.length === 1 ? 'mark' : 'marks'}<span>{still ? 'Still mode · instant changes' : 'Your changes reshape the poster'}</span></p></div></div></section>
    <section className="g-manifesto"><span className="g-manifesto-stamp">NO INSIDE<br />VOICES.</span><h2>A gallery<br />with its<br /><em>volume up.</em></h2><div><p>Art does not always arrive quietly. Sometimes it spills out, gets tangled, and makes itself at home.</p><p><em>Full Feeling</em> is a fictional exhibition by Rafi Bloom and Cleo Odd. Come for the colour. Stay for the glorious lack of restraint.</p><a href="#work">Make another mess ↗</a><span className="r-fine">The poster holds up to 12 marks. New marks replace the oldest.<br />The same controls work with mouse, touch and keyboard. No flashing effects.</span></div></section></main><Footer id="g" /></>;
}

const atlas = [
  { id: 'd', mobile: dMobile, name: 'Beautifully Strange', line: 'The ordinary has left the building.', image: dPreview, alt: 'A giant red telephone lounging on a tiny blue chair.', interaction: 'Answer an absurd telephone conversation. Make the sculpture grow.', type: 'Pop sculpture · pistachio + scarlet · slanted serif and rounded sans', round: 'ROUND TWO — NEW' },
  { id: 'e', mobile: eMobile, name: 'Cut & Paste', line: 'An exhibition in a state of becoming.', image: ePreview, alt: 'A torn-paper collage of a hand, mountain, eye and flower.', interaction: 'Drag, turn and rearrange photographic cutouts. Start another story.', type: 'Analog collage · paper + ink + red pencil · editorial serif', round: 'ROUND TWO — NEW' },
  { id: 'f', mobile: fMobile, name: 'Another World', line: 'A room that quietly breaks the rules.', image: fPreview, alt: 'A surreal terracotta gallery with a levitating silver sculpture.', interaction: 'Travel between three perspectives. Shift your viewpoint.', type: 'Spatial narrative · copper + sea blue · cinematic serif', round: 'ROUND TWO — NEW' },
  { id: 'g', mobile: gMobile, name: 'Beautiful Chaos', line: 'Too much is just the beginning.', image: gPreview, alt: 'A dense psychedelic print with flowers, faces and ink creatures.', interaction: 'Stamp, undo and remix an ever-changing exhibition poster.', type: 'Psychedelic print · cobalt + acid yellow + pink · distorted heavy type', round: 'ROUND TWO — NEW' },
  { id: 'a', mobile: aMobile, name: 'The Space Between', line: 'An identity made from distance.', image: aPreview, alt: 'The preserved concept A homepage.', interaction: 'Separate the contour fields. Scroll the title apart.', type: 'Open composition · ultramarine · Helvetica Neue', round: 'ROUND ONE — PRESERVED' },
  { id: 'b', mobile: bMobile, name: 'Print in Motion', line: 'A living exhibition poster.', image: bPreview, alt: 'The preserved concept B homepage.', interaction: 'Separate the ink plates and pull a new print.', type: 'Print table · primary inks · condensed display', round: 'ROUND ONE — PRESERVED' },
  { id: 'c', mobile: cMobile, name: 'Light Room', line: 'A quiet experiment in seeing.', image: cPreview, alt: 'The preserved concept C homepage.', interaction: 'Move a light source through a translucent sculpture.', type: 'Quiet light · midnight + citron · Georgia', round: 'ROUND ONE — PRESERVED' },
];
function Comparison() {
  return <div className="r-atlas"><a className="r-skip" href="#main">Skip to content</a><header className="atlas-header"><span className="atlas-logo">OTHER SPACE</span><span>THE POSSIBILITY ATLAS<br />CREATIVE EXPLORATION · DECEMBER 2026</span><nav aria-label="Concept index">{'abcdefg'.split('').map(id => <a href={`#concept-${id}`} key={id}>{id.toUpperCase()}</a>)}</nav></header><main id="main"><section className="atlas-intro"><span className="r-kicker">SEVEN DIRECTIONS. NO DECISION YET.</span><h1>Somewhere<br /><em>less expected.</em></h1><div><p>Four new worlds to step into.<br />Three earlier studies to look back on.</p><p>Open the full pages. Play with the work.<br />Tell us what makes you feel something.</p></div><a href="#concept-d" className="atlas-jump">Start with the new explorations ↘</a></section><section className="atlas-concepts" aria-label="All seven creative concepts">{atlas.map(item => <article className={`atlas-entry atlas-${item.id}`} key={item.id} id={`concept-${item.id}`}><a className="atlas-picture" href={`./${item.id}.html`} aria-label={`Open concept ${item.id.toUpperCase()} — ${item.name}`}><img src={item.image} alt={item.alt} width="1536" height="1024" loading="lazy" /><span>{item.id.toUpperCase()}</span></a><div className="atlas-copy"><span className="r-kicker">{item.round}</span><h2>{item.name}</h2><p className="atlas-line">{item.line}</p><p>{item.interaction}</p><span className="r-fine">{item.type}</span><a className="atlas-open" href={`./${item.id}.html`}>Enter the full experience ↗</a><a className="atlas-mobile" href={item.mobile}>View mobile capture ↗</a></div></article>)}</section><section className="atlas-review"><span className="r-kicker">A FEW WAYS TO LOOK</span><h2>Don’t just look.<br /><em>Try things.</em></h2><div><p>Each page is responsive. Tab through its controls. Try Still mode, or your system’s reduced-motion setting. The artwork stays usable without animation.</p><p>D–G use original AI-assisted images made for this project. A–C are preserved. All galleries, artists and exhibitions are fictional. No direction has been approved for production.</p><a href="./round-one.html">View the preserved round-one comparison ↗</a></div></section></main><footer className="atlas-footer"><span>OTHER SPACE — FICTIONAL, BUT FULL OF POSSIBILITIES.</span><span>WAITING FOR HUMAN CREATIVE APPROVAL.</span></footer></div>;
}

export default function Gallery() {
  const system = useSyncExternalStore(subscribe, snapshot);
  const [manualStill, setManualStill] = useState(false);
  const still = system || manualStill;
  const id = window.location.pathname.split('/').at(-1)?.replace('.html', '') ?? 'index';
  useEffect(() => {
    document.documentElement.dataset.still = String(still);
    document.documentElement.dataset.concept = id;
  }, [still, id]);
  if (!names[id]) return <Comparison />;
  return <div className={`round-two r-${id}`} data-still={still}><a className="r-skip" href="#main">Skip to content</a><ReviewBar id={id} still={still} system={system} setStill={setManualStill} />{id === 'd' ? <BeautifullyStrange still={still} /> : id === 'e' ? <CutAndPaste /> : id === 'f' ? <AnotherWorld /> : <BeautifulChaos still={still} />}</div>;
}
