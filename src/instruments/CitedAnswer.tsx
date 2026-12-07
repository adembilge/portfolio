import { useEffect, useState } from 'react';
import { useReducedMotion } from '../lib/hooks';

type Run = {
  lang: 'en' | 'it';
  question: string;
  steps: [string, string][];
  answer: string;
  cards: { title: string; href: string }[];
};

// Scripted samples of the PracticaMIA agent graph; nothing here calls a model.
const runs: Run[] = [
  {
    lang: 'en',
    question: 'How do I get SPID?',
    steps: [
      ['Language', 'English'],
      ['Topic', 'Digital identity'],
      ['Search', 'vector + Italian full text, rank fusion'],
      ['Citations', 'checked against retrieved passages'],
    ],
    answer: 'SPID is issued by accredited identity providers. Choose a provider, register, and complete the identity check it offers.',
    cards: [{ title: 'SPID', href: 'https://www.spid.gov.it/' }],
  },
  {
    lang: 'en',
    question: 'How busy is my Questura today?',
    steps: [
      ['Language', 'English'],
      ['Topic', 'Immigration'],
      ['Search', 'nothing found'],
      ['Citations', 'official portal instead'],
    ],
    answer: 'The indexed official pages do not state this. Start from Polizia di Stato.',
    cards: [{ title: 'Polizia di Stato', href: 'https://www.poliziadistato.it/articolo/225' }],
  },
  {
    lang: 'it',
    question: 'Come cambio la residenza?',
    steps: [
      ['Language', 'Italian'],
      ['Topic', 'Civil registry'],
      ['Search', 'vector + Italian full text, rank fusion'],
      ['Citations', 'checked against retrieved passages'],
    ],
    answer: 'Presenta la dichiarazione di residenza al tuo Comune. Puoi farlo anche online tramite ANPR.',
    cards: [{ title: 'ANPR', href: 'https://www.anagrafenazionale.interno.it/area-cittadino/' }],
  },
];

export function CitedAnswer() {
  const reduced = useReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const run = picked === null ? null : runs[picked];
  const steps = (run ?? runs[0]).steps;
  const done = run !== null && shown >= steps.length;

  useEffect(() => {
    if (picked === null || shown >= steps.length) return;
    const id = setTimeout(() => setShown(shown + 1), 450);
    return () => clearTimeout(id);
  }, [picked, shown, steps.length]);

  function ask(i: number) {
    setPicked(i);
    setShown(reduced ? runs[i].steps.length : 0);
  }

  return (
    <div className="cited" data-keys>
      <div className="cited__questions" role="group" aria-label="Sample questions">
        {runs.map((r, i) => (
          <button type="button" key={r.question} lang={r.lang} aria-pressed={picked === i} onClick={() => ask(i)}>
            {r.question}
          </button>
        ))}
      </div>
      <ol className="cited__steps">
        {steps.map(([name, value], i) => (
          <li key={name} className={run && i < shown ? 'is-in' : ''}>
            <b>{name}</b>
            <span>{run && i < shown ? value : '—'}</span>
          </li>
        ))}
      </ol>
      <div className="cited__sheet" aria-live="polite">
        {done ? (
          <>
            <p lang={run.lang}>{run.answer}</p>
            <div className="cited__cards">
              {run.cards.map((c) => (
                <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer">
                  <span className="mono">Official source ↗</span>
                  {c.title}
                </a>
              ))}
            </div>
          </>
        ) : (
          <p className="muted">{run ? 'Working…' : 'Choose a question.'}</p>
        )}
      </div>
    </div>
  );
}
