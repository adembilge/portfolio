import { competencies, competencyIntro, languages, skillIndex } from '../content/facts';
import { Chapter, Disclosure, FigLink } from '../components/Shells';

const USAGE_LABEL: Record<string, { lang: string; text: string }> = {
  Turkish: { lang: 'tr', text: 'Türkçeyi nasıl kullanıyorum' },
  English: { lang: 'en', text: 'How I use English' },
  Italian: { lang: 'it', text: 'Come uso l’italiano' },
};

const terms = Object.keys(skillIndex).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
const letters = Array.from(new Set(terms.map((t) => t[0].toUpperCase())));
export function Instruments() {
  return (
    <Chapter id="skills" numeral="VII" title="Instruments" subject="Skills" intro={competencyIntro}>
      <div className="skills" data-signal>
        {competencies.map((c, i) => (
          <section key={c.id} id={`comp-${c.id}`} className={`skill${i === 0 ? ' skill--lead' : ''}`} aria-labelledby={`comp-${c.id}-h`}>
            <div className="skill__intro">
              <p className="skill__n mono" aria-hidden="true">§{i + 1}</p>
              <h3 id={`comp-${c.id}-h`} className="skill__name">{c.name}</h3>
              <p className="skill__body">{c.body}</p>
            </div>
            <ul className="skill__tools" aria-label={`${c.name} tools`}>
              {c.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="az" aria-labelledby="az-h" data-signal data-stop id="index-of-terms">
        <h3 id="az-h" className="az__title">
          Index of terms <span className="mono">numbers link to figures, os to open-source work</span>
        </h3>
        <Disclosure label="Show all terms">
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
        </Disclosure>
      </section>

      <section className="langs" aria-labelledby="langs-h" data-signal data-stop id="languages">
        <h3 id="langs-h" className="sub-h">Languages</h3>
        <div className="langs__grid">
          {languages.map((l) => (
            <div key={l.name} className="lang">
              <h4>{l.name}</h4>
              <p className="lang__level mono">{l.level}</p>
              <details>
                <summary className="mono" lang={USAGE_LABEL[l.name].lang}>{USAGE_LABEL[l.name].text}</summary>
                {l.body.map((b, i) => (
                  <p key={i}>{b}</p>
                ))}
              </details>
            </div>
          ))}
        </div>
      </section>
    </Chapter>
  );
}
