import type { ReactNode } from 'react';
import { fmtMonth, type Role } from '../content/facts';
import { Disclosure, Stack, TitleLink } from './Shells';

/** Bolds the figures in a sentence so results can be scanned. */
function emphasize(text: string) {
  return text.split(/((?<![A-Za-z\d])\d+(?:[.,]\d+)*K?\+?%?(?: TB)?)/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export function RoleEntry({ role, figure, flip = false }: { role: Role; figure: ReactNode; flip?: boolean }) {
  const startY = role.start.slice(0, 4);
  const endY = role.end.slice(0, 4);
  return (
    <article id={role.id} className={`entry entry--role ${flip ? 'entry--flip' : ''}`} data-signal data-stop aria-labelledby={`${role.id}-h`}>
      <div className="entry__when">
        <b>{startY === endY ? startY : `${startY}–${endY.slice(2)}`}</b>
        {fmtMonth(role.start)} — {fmtMonth(role.end)}
        <br />
        {role.type}
        <br />
        {role.location}
      </div>
      <header className="entry__head">
        <h3 id={`${role.id}-h`} className="entry__title">
          <TitleLink href={role.url}>{role.title}</TitleLink>
        </h3>
        <p className="entry__role">{role.company}</p>
        <p className="entry__meta">{role.context}</p>
        <p className="entry__lede">{role.lede}</p>
      </header>
      <div className="entry__body">
        <ol className="contribs">
          {role.contributions.map((c) => (
            <li key={c}>{emphasize(c)}</li>
          ))}
        </ol>
        <Disclosure label="Read the story">
          {role.summary.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Disclosure>
        <Stack items={role.stack} />
      </div>
      <div className="entry__figure">{figure}</div>
    </article>
  );
}
