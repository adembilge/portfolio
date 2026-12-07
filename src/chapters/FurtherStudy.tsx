import { certifications, certificationsIntro } from '../content/facts';
import { Chapter, TitleLink } from '../components/Shells';
import { Seal } from '../components/Seal';

const featured = certifications.find((c) => c.featured)!;
const gallery = certifications.filter((c) => !c.featured);

function CredentialCard({ credential: c }: { credential: (typeof certifications)[number] }) {
  const seal = <Seal seed={c.href} text={`${c.issuer.toUpperCase()} · ${c.date.toUpperCase()} · `} />;
  const heading = (
    <>
      <p className="mono cert__issuer">{c.issuer} · Issued {c.date}</p>
      <h3 id={`${c.id}-h`}><TitleLink href={c.href}>{c.title}</TitleLink></h3>
    </>
  );
  return (
    <article id={c.id} className={`cert${c.featured ? ' cert--featured' : ''}`} aria-labelledby={`${c.id}-h`}>
      {c.featured ? (
        <>
          {seal}
          <div className="cert__copy">
            <p className="mono cert__feat">Featured</p>
            {heading}
            {c.body && <p>{c.body}</p>}
          </div>
        </>
      ) : (
        <>
          <div className="cert__top">
            {seal}
            <div className="cert__copy">{heading}</div>
          </div>
          {c.body && <p>{c.body}</p>}
        </>
      )}
    </article>
  );
}

export function FurtherStudy() {
  return (
    <Chapter id="certifications" numeral="VIII" title="Further Study" subject="Certifications" intro={certificationsIntro}>
      <div className="certs" data-signal>
        <CredentialCard credential={featured} />
        <ul className="certs__gallery" aria-label="More certifications">
          {gallery.map((credential) => (
            <li key={credential.id}><CredentialCard credential={credential} /></li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
