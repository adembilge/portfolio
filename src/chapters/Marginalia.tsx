import { contributions, contributionsIntro } from '../content/facts';
import { Chapter, Ext } from '../components/Shells';

export function Marginalia() {
  return (
    <Chapter id="open-source" numeral="IV" title="Marginalia" subject="Open Source" intro={contributionsIntro}>
      <ul className="oss__grid" data-signal>
        {contributions.map((c) => {
          const [owner, name] = c.repo.split('/');
          return (
            <li key={c.id} id={c.id} className="oss__item">
              <p className="mono oss__meta">★ {c.stars} · {c.language} · {c.merged} merged</p>
              <h3><span className="mono">{owner}/</span>{name}</h3>
              <p>{c.body}</p>
              <Ext href={`https://github.com/${c.repo}/pulls?q=is%3Apr+is%3Amerged+author%3Aadembilge`}>View pull requests</Ext>
            </li>
          );
        })}
      </ul>
    </Chapter>
  );
}
