import { Fragment } from 'react';
import { about, contact, person } from '../content/facts';
import { SignalField } from '../components/SignalField';
import { Chapter } from '../components/Shells';
import { Gallery } from '../components/Gallery';
import { go } from '../site';

export function Cover() {
  return (
    <section id="cover" className="cover" aria-labelledby="cover-name" data-stop>
      <img className="cover__portrait" src={`${import.meta.env.BASE_URL}adem-bilge-cover.webp`} alt={`Portrait of ${person.short}`} width={900} height={900} decoding="async" />
      <SignalField />
      <h1 id="cover-name" className="cover__name">
        {person.short.split(' ').map((word) => <Fragment key={word}><span>{word}</span> </Fragment>)}
      </h1>
      <p className="cover__role mono">{person.role} · {person.based.split(',')[0]}</p>
      <p className="cover__pitch">{person.pitch}</p>
      <div className="cover__actions">
        <a className="chip chip--solid" href={contact.cv} download>Download CV</a>
        <button className="chip" onClick={() => go('transmit')}>Contact</button>
      </div>
      <button className="cover__cue" onClick={() => go('author')} aria-label="Scroll to About">↓</button>
    </section>
  );
}

export function Author() {
  return (
    <Chapter id="author" numeral="I" subject="About" intro={person.interest}>
      <div className="author" data-signal>
        <p className="author__statement">{person.statement}</p>
        <div className="author__text">
          {about.map((p, i) => (
            <p key={i} className={i === 0 ? 'dropcap' : ''}>
              {p}
            </p>
          ))}
          <p className="author__focus mono">{person.focus}</p>
        </div>
        <Gallery />
      </div>
    </Chapter>
  );
}
