import { lazy, type ReactNode } from 'react';
import { projects, projectsIntro, type Project } from '../content/facts';
import { Chapter, Disclosure, Ext, Figure, Stack, TitleLink } from '../components/Shells';
const Pipeline = lazy(() => import('../instruments/Pipeline').then((module) => ({ default: module.Pipeline })));
const CitedAnswer = lazy(() => import('../instruments/CitedAnswer').then((module) => ({ default: module.CitedAnswer })));

function ProjectEntry({ p, index, figure }: { p: Project; index: number; figure: ReactNode }) {
  return (
    <article id={p.id} className={`project ${index % 2 ? 'project--flip' : ''}`} data-signal data-stop aria-labelledby={`${p.id}-h`}>
      <header className="project__head">
        <p className="tag">Specimen {String(index + 1).padStart(2, '0')}</p>
        <h3 id={`${p.id}-h`} className="project__name">
          <TitleLink href={p.links[p.links.length - 1].href}>{p.name}</TitleLink>
        </h3>
        <p className="project__line">{p.line}</p>
        <p className="project__desc">{p.description}</p>
        <Stack items={p.stack} />
        <p className="project__links">
          {p.links.filter((l) => l.label === 'Repository').map((l) => (
            <Ext key={l.href} href={l.href}>
              {l.label}
            </Ext>
          ))}
        </p>
      </header>
      <div className="project__figure">{figure}</div>
      <div className="project__inside">
        <Disclosure label={`Inside ${p.name}`}>
          {p.overview && <p className="project__overview">{p.overview}</p>}
          <div className="project__sections">
            {p.sections.map((s, i) => (
              <section key={s.title} className="project__section">
                <h4>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span> {s.title}
                </h4>
                {s.body.map((b, k) => (
                  <p key={k}>{b}</p>
                ))}
              </section>
            ))}
          </div>
        </Disclosure>
      </div>
    </article>
  );
}

export function Specimens() {
  const [practicamia, cognify] = projects;
  return (
    <Chapter id="specimens" numeral="III" title="Specimens" subject="Projects" intro={projectsIntro}>
      <ProjectEntry
        p={practicamia}
        index={0}
        figure={
          <Figure id={practicamia.figure} caption="Pick a question and follow it through the agent: language check, topic routing, hybrid search, then an answer whose citations are checked.">
            {() => <CitedAnswer />}
          </Figure>
        }
      />
      <ProjectEntry
        p={cognify}
        index={1}
        figure={
          <Figure id="05" caption={<>Upload → OCR → Summarize → Classify → Embed → Completed, then retrieval by meaning. In Cognify this runs on Celery workers with Tesseract, DistilBART, a zero-shot MNLI classifier and Sentence-BERT; here it is re-drawn so you can watch it.</>}>
            {() => <Pipeline />}
          </Figure>
        }
      />
    </Chapter>
  );
}
