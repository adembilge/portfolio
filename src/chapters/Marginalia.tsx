import { contributions, contributionsIntro } from '../content/facts';
import { Chapter, Ext, TitleLink } from '../components/Shells';

export function Marginalia() {
  return (
    <Chapter id="open-source" numeral="IV" title="Marginalia" subject="Open Source" intro={contributionsIntro}>
      <ul className="oss__grid" data-signal>
        {contributions.map((c) => {
          const [owner, name] = c.repo.split('/');
          return (
            <li key={c.id} id={c.id} className="oss__item">
              <p className="mono oss__meta">
                ★ {c.stars} ·{' '}
                <Ext href={`https://github.com/${c.repo}/pulls?q=is%3Apr+is%3Amerged+author%3Aadembilge`}>{c.merged} merged</Ext>
              </p>
              <h3><span className="mono">{owner}/</span><TitleLink href={`https://github.com/${c.repo}`}>{name}</TitleLink></h3>
              <p>{c.body}</p>
            </li>
          );
        })}
      </ul>
    </Chapter>
  );
}
