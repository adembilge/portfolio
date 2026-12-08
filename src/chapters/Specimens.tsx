import { projects, projectsIntro, type Project } from '../content/facts';
import { Chapter, Disclosure, Ext, Stack, TitleLink } from '../components/Shells';

function ProjectEntry({ p, index }: { p: Project; index: number }) {
  return (
    <article id={p.id} className={`project ${index % 2 ? 'project--flip' : ''}`} data-signal data-stop aria-labelledby={`${p.id}-h`}>
      <header className="project__head">
        <p className="tag">Project {String(index + 1).padStart(2, '0')}</p>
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
      <div className="project__figure">
        <a className="project__shot" href={p.links[p.links.length - 1].href} target="_blank" rel="noopener noreferrer">
          <img src={`${import.meta.env.BASE_URL}${p.shot.src}`} alt={p.shot.alt} width={p.shot.width} height={p.shot.height} loading="lazy" decoding="async" />
        </a>
      </div>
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
  return (
    <Chapter id="specimens" numeral="III" subject="Projects" intro={projectsIntro}>
      {projects.map((p, i) => (
        <ProjectEntry key={p.id} p={p} index={i} />
      ))}
    </Chapter>
  );
}
