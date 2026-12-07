import { Resolve } from '../components/Live';
import { competencies, competencyIntro, languages, skillIndex } from '../content/facts';
import { Chapter, FigLink } from '../components/Shells';

const GREETING: Record<string, string> = { Turkish: 'Merhaba', English: 'Hello', Italian: 'Ciao' };

const terms = Object.keys(skillIndex).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
const letters = Array.from(new Set(terms.map((t) => t[0].toUpperCase())));
export function Instruments() {
  return (
    <Chapter id="skills" numeral="VII" title="Instruments" subject="Skills" intro={competencyIntro}>
      <div className="competencies" data-signal>
        {competencies.map((c, i) => (
          <section key={c.id} id={`comp-${c.id}`} className="competency" aria-labelledby={`comp-${c.id}-h`}>
            <span className="competency__n mono">§{i + 1}</span>
            <h3 id={`comp-${c.id}-h`}><Resolve text={c.name} onView /></h3>
            <p>{c.body}</p>
            <p className="competency__tools mono">{c.tools.join(' · ')}</p>
          </section>
        ))}
      </div>

      <section className="az" aria-labelledby="az-h" data-signal data-stop id="index-of-terms">
        <h3 id="az-h" className="az__title">
          <Resolve text="Index of terms" onView /> <span className="mono">numbers link to figures, oss to open-source work</span>
        </h3>
        <div className="az__cols">
          {letters.map((L) => (
            <div key={L} className="az__group">
              <p className="az__letter" aria-hidden="true">{L}</p>
              <ul>
                {terms
                  .filter((t) => t[0].toUpperCase() === L)
                  .map((t) => (
                    <li key={t}>
                      <span className="az__term">{t}</span>
                      <span className="az__dots" aria-hidden="true" />
                      <span className="az__refs">
                        {skillIndex[t].map((r) => (
                          <FigLink key={r} id={r} />
                        ))}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="langs" aria-labelledby="langs-h" data-signal data-stop id="languages">
        <h3 id="langs-h" className="sub-h"><Resolve text="Languages" onView /></h3>
        {languages.map((l) => (
          <div key={l.name} className="lang" style={{ ['--w' as string]: l.weight }}>
            <p className="lang__word" lang={l.name === 'Turkish' ? 'tr' : l.name === 'Italian' ? 'it' : 'en'} style={{ fontWeight: Math.round(200 + l.weight * 600) }}>
              {GREETING[l.name]}
            </p>
            <div className="lang__meta">
              <p className="lang__name">
                {l.name} <span className="mono">{l.level}</span>
              </p>
              <details>
                <summary className="mono">How I use {l.name}</summary>
                {l.body.map((b, i) => (
                  <p key={i}>{b}</p>
                ))}
              </details>
            </div>
          </div>
        ))}
      </section>
    </Chapter>
  );
}
