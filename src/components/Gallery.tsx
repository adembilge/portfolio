import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from '../lib/hooks';

const SLIDE_MS = 3500;

const photos = [
  'Adem in a box overlooking a red and gold opera house',
  'Adem holding a camera on a boat on a sunny day',
  'Adem by a river at night, with a lit parliament building behind',
  'Adem standing on top of a Formula 1 podium',
];

/** Photos that slide on a timer. Black and white until pointed at, which also holds the current one. */
export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const held = hovered || focused;
  const count = photos.length;

  useEffect(() => {
    if (!visible || held || reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => clearInterval(id);
  }, [visible, held, reduced, count, index]);

  return (
    <aside
      ref={ref}
      className="gallery"
      aria-label="Photos"
      tabIndex={0}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Only keyboard focus holds the slide, so a mouse click on the arrow does not stop it for good.
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <div className="gallery__view">
        {photos.map((alt, i) => {
          // 0 is on show, 1 waits on the right, the last one has just left to the left.
          const place = (i - index + count) % count;
          const offset = place === count - 1 ? -1 : place;
          return (
            <img
              key={alt}
              className={offset === 0 || offset === -1 ? 'is-moving' : ''}
              style={{ transform: `translateX(${offset * 100}%)` }}
              src={`${import.meta.env.BASE_URL}gallery/${i + 1}.webp`}
              alt={alt}
              aria-hidden={offset !== 0}
              width={900}
              height={1200}
              loading="lazy"
              decoding="async"
            />
          );
        })}
        <button type="button" className="gallery__next" onClick={() => setIndex((i) => (i + 1) % count)} aria-label="Next photo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>
      <p className="gallery__count mono" aria-hidden="true">
        {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
      </p>
    </aside>
  );
}
