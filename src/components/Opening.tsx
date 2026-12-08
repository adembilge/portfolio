import { useEffect, useState } from 'react';
import { Resolve } from './Live';

const MIN_MS = 2000;
const MAX_FONT_WAIT_MS = 3000;
const LEAVE_MS = 850;
const BANDS = 8;
const FONTS = ['900 40px "Big Shoulders Display"', '400 20px "Newsreader Variable"', 'italic 400 20px "Newsreader Variable"', '400 13px "IBM Plex Mono"'];

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const SEEN = 'opening-seen';
function seen() {
  try {
    return localStorage.getItem(SEEN) !== null;
  } catch {
    return false;
  }
}

/** Shown on the first visit only. It stays until the typefaces are in, so the cover never shows in fallback fonts. */
export function Opening() {
  const [state, setState] = useState<'on' | 'leaving' | 'gone'>(() => (seen() ? 'gone' : 'on'));

  useEffect(() => {
    if (state === 'gone') return;
    const fonts = Promise.all(FONTS.map((font) => document.fonts.load(font))).catch(() => undefined);
    let live = true;
    void Promise.all([Promise.race([fonts, wait(MAX_FONT_WAIT_MS)]), wait(MIN_MS)]).then(() => {
      if (live) setState((s) => (s === 'on' ? 'leaving' : s));
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (state !== 'leaving') return;
    try {
      localStorage.setItem(SEEN, '1');
    } catch {
      // Storage blocked: the card simply shows again next time.
    }
    const id = setTimeout(() => setState('gone'), LEAVE_MS);
    return () => clearTimeout(id);
  }, [state]);

  if (state === 'gone') return null;
  return (
    <div className={`opening ${state === 'leaving' ? 'opening--leaving' : ''}`} aria-hidden="true" onClick={() => setState('leaving')}>
      <div className="opening__bands">
        {Array.from({ length: BANDS }, (_, i) => (
          <span key={i} style={{ transitionDelay: `${i * 45}ms` }} />
        ))}
      </div>
      <div className="opening__copy">
        <p className="opening__title"><Resolve text="Weak Signals" /></p>
        <p className="opening__line">A field guide to Adem Bilge</p>
      </div>
    </div>
  );
}
