import { Resolve } from '../components/Live';
import { certifications, certificationsIntro } from '../content/facts';
import { Chapter, Ext } from '../components/Shells';
import { Seal } from '../components/Seal';

const featured = certifications.find((c) => c.featured)!;
const gallery = certifications.filter((c) => !c.featured);

function CredentialCard({ credential: c }: { credential: (typeof certifications)[number] }) {
  return (
    <article id={c.id} className={`cert${c.featured ? ' cert--featured' : ''}`} aria-labelledby={`${c.id}-h`}>
      <Seal seed={c.href} text={`${c.issuer.toUpperCase()} · ${c.date.toUpperCase()} · `} />
      <div className="cert__copy">
        {c.featured && <p className="mono cert__feat">Featured</p>}
        <p className="mono cert__issuer">{c.issuer} · Issued {c.date}</p>
        <h3 id={`${c.id}-h`}><Resolve text={c.title} onView /></h3>
        {c.body && <p>{c.body}</p>}
        <Ext href={c.href}>View credential</Ext>
      </div>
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
