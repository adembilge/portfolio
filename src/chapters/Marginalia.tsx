import { contributions, contributionsIntro, contributionsTotal } from '../content/facts';
import { Chapter, Ext, TitleLink } from '../components/Shells';

export function Marginalia() {
  return (
    <Chapter id="open-source" numeral="IV" subject="Open Source" intro={contributionsIntro}>
      <ul className="oss__grid" data-signal>
        {contributions.map((c) => {
          const [owner, name] = c.repo.split('/');
          return (
            <li key={c.id} id={c.id} className="oss__item">
              <div className="oss__head">
                <img className="oss__avatar" src={`https://github.com/${owner}.png?size=128`} alt="" width={64} height={64} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                <h3><span className="mono">{owner}/</span><TitleLink href={`https://github.com/${c.repo}`}>{name}</TitleLink></h3>
              </div>
              <p className="oss__body">{c.body}</p>
              <p className="mono oss__meta">
                <span className="oss__lang" data-lang={c.language}>{c.language}</span>
                <span>★ {c.stars}</span>
                <span className="oss__merged">
                  <Ext href={`https://github.com/${c.repo}/pulls?q=is%3Apr+is%3Amerged+author%3Aadembilge`}>{c.merged} merged</Ext>
                </span>
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mono oss__all">
        {contributionsTotal.label} · <Ext href={contributionsTotal.href}>See all on GitHub</Ext>
      </p>
    </Chapter>
  );
}
