import { useId, useReducer, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Button } from '../../components/index';
import { artworkScale, clampScale, conversationReducer, messages, replies, scaleLabel } from './conversation';
import telephone640 from '../assets/telephone-640.jpg';
import telephone960 from '../assets/telephone-960.jpg';
import telephone1280 from '../assets/telephone-1280.jpg';
import telephone1536 from '../assets/telephone-1536.jpg';

export function TelephoneArtwork({ headingLevel = 1 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  const [call, dispatch] = useReducer(conversationReducer, 'closed');
  const [scale, setScale] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const isOpen = call !== 'closed';
  const message = messages[isOpen ? call : 'greeting'];

  function hangUp() {
    if (panel.current?.contains(document.activeElement)) trigger.current?.focus();
    dispatch({ type: 'hang-up' });
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && isOpen &&
      (panel.current?.contains(event.target as Node) || event.target === trigger.current)) {
      event.preventDefault();
      event.stopPropagation();
      hangUp();
    }
  }

  return (
    <section
      className={`d-scene ${isOpen ? 'call-open' : ''}`}
      id="work"
      aria-labelledby="telephone-title"
      onKeyDown={onKeyDown}
    >
      <div className="d-photo-wrap">
        <img
          src={telephone1536}
          srcSet={`${telephone640} 640w, ${telephone960} 960w, ${telephone1280} 1280w, ${telephone1536} 1536w`}
          sizes="(max-width: 640px) 131vw, 100vw"
          alt="An enormous red telephone receiver balanced on a tiny blue chair, its yellow cord plugged into a lemon."
          width="1536"
          height="1024"
          fetchPriority="high"
          className="d-photo"
          style={{ '--sculpture-scale': artworkScale(scale) } as CSSProperties}
        />
      </div>
      <div className="d-title-block">
        <span className="r-kicker">OTHER SPACE PRESENTS</span>
        <Heading className="telephone-title" id="telephone-title">A little<br />out of the<br /><em>ordinary.</em></Heading>
        <p>Art for the wonderfully<br />unreasonable part of you.</p>
        <Button
          className="d-answer"
          ref={trigger}
          onClick={() => isOpen ? hangUp() : dispatch({ type: 'answer' })}
          aria-expanded={isOpen}
          aria-controls={panelId}
        >
          <span aria-hidden="true">↗</span>{isOpen ? 'Hang up' : 'Answer the unexpected'}
        </Button>
      </div>
      <span className="d-exhibit-label">PLEASE HOLD.<br />
        <span>A fictional exhibition<br />12 Feb — 28 Mar 2027</span>
      </span>
      <div className="d-sticker" aria-hidden="true">NOTHING<br />TO SEE<br /><em>normally.</em></div>
      <div className="d-conversation" id={panelId} ref={panel} hidden={!isOpen}>
        <div className="d-call-text">
          <span className="r-kicker">{message.tag}</span>
          <h2>{message.title}</h2>
          <p>{message.body}</p>
        </div>
        <div className="d-replies">
          {replies.map(reply => (
            <Button key={reply.id} onClick={() => dispatch({ type: 'reply', reply: reply.id })}>
              {reply.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="conversation-announcement r-sr-only" role="status" aria-live="polite" aria-atomic="true">
        {isOpen ? `${message.title} ${message.body}` : ''}
      </div>
      <div className="d-scene-bottom">
        <span className="r-fine">PLEASE HOLD · Original digital sculpture study</span>
        <label className="d-scale">How unreasonable?
          <input
            type="range"
            aria-label="Sculpture scale"
            aria-valuetext={`${scaleLabel(scale)} unreasonable, ${scale}%`}
            min="0"
            max="100"
            value={scale}
            onChange={event => setScale(clampScale(Number(event.target.value)))}
          />
          <output>{scaleLabel(scale)}</output>
        </label>
        <span className="d-scroll">Keep your curiosity. ↓</span>
      </div>
    </section>
  );
}
