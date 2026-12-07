import { education, educationIntro, fmtMonth } from '../content/facts';
import { Chapter, TitleLink } from '../components/Shells';
import { RouteLine } from '../components/RouteLine';
import { Constellation } from '../components/Constellation';

export function Schooling() {
  return (
    <Chapter id="schooling" numeral="VI" title="Schooling" subject="Education" intro={educationIntro}>
      <RouteLine />
      <div className="schools">
        {education.map((e, i) => (
          <article key={e.id} id={e.id} className={`school school--${i}`} data-signal data-stop aria-labelledby={`${e.id}-h`}>
            <p className="school__when mono">
              {fmtMonth(e.start)} — {fmtMonth(e.end)} · {e.city}
            </p>
            <h3 id={`${e.id}-h`} className="school__name">
              <TitleLink href={e.url}>{e.name}</TitleLink>
            </h3>
            <p className="school__degree">{e.degree}</p>
            {e.detail && <p className="school__detail mono">{e.detail}</p>}
            {e.body.map((b, k) => (
              <p key={k} className="school__body">
                {b}
              </p>
            ))}
            <div className="school__courses mono">
              <p>Coursework</p>
              <ul>
                {e.coursework.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <Constellation />
    </Chapter>
  );
}
