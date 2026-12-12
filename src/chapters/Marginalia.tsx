import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { contributions, contributionsIntro, contributionsTotal, type Contribution } from '../content/facts';
import { Chapter, Ext } from '../components/Shells';
import { useInView, useReducedMotion } from '../lib/hooks';

const TILTS = [-1.4, 0.9, -0.5, 1.2, -1, 0.6];
const FEATURED = 3;

/** One merged pull request as a till slip. A copy (for the looping reel) is hidden and kept out of the tab order. */
function Slip({ c, i, copy = false }: { c: Contribution; i: number; copy?: boolean }) {
  const [owner, name] = c.repo.split('/');
  const tab = copy ? -1 : undefined;
  return (
    <li
      id={copy ? undefined : c.id}
      className="slip"
      aria-hidden={copy || undefined}
      style={{ '--tilt': `${TILTS[i % TILTS.length]}deg` } as CSSProperties}
    >
      <p className="slip__stamp" aria-hidden="true">
        MERGED
        <small>#{c.prs[0].n}</small>
      </p>

      <div className="slip__repo">
        <img src={`https://github.com/${owner}.png?size=96`} alt="" width={34} height={34} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
        <h3>
          <span className="slip__owner">
            {owner}/
            <span className="slip__stars">
              <span aria-hidden="true">★ </span>
              {c.stars}
              <span className="sr-only"> stars</span>
            </span>
          </span>
          <a href={`https://github.com/${c.repo}`} target="_blank" rel="noopener noreferrer" tabIndex={tab}>
            {name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </h3>
      </div>

      <ol className="slip__lines">
        {c.prs.map((pr) => (
          <li key={pr.n}>
            <span>PR #{pr.n}</span>
            <a className="slip__pr link" href={`https://github.com/${c.repo}/pull/${pr.n}`} target="_blank" rel="noopener noreferrer" tabIndex={tab}>
              {pr.title}
              <span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li className="slip__note">
          <span>NOTE</span>
          <p>{c.body}</p>
        </li>
      </ol>
    </li>
  );
}

/** Auto-drift speed in px/s, and how fast a flung reel slows down (fraction of speed left after one second). */
const DRIFT = 28;
const FRICTION = 0.04;
const DRAG_START = 5;

type Drag = { id: number; startX: number; lastX: number; lastT: number; v: number; moved: boolean };

/**
 * The rest drift left on a loop and can be dragged or flung either way.
 * The list is rendered twice; x wraps within one copy's width, so the loop has no seam.
 * Pointing at the reel or tabbing into it holds the drift. Nothing runs while it is off screen.
 */
function Reel({ items }: { items: Contribution[] }) {
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const visible = useInView(view, '100px');
  const reduced = useReducedMotion();
  const [dragging, setDragging] = useState(false);
  const s = useRef({ x: 0, v: 0, held: false, period: 0, drag: null as Drag | null, suppressClick: false });

  // One copy's width: from the first slip to the first copy.
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const first = el.children[0] as HTMLElement | undefined;
      const copy = el.children[items.length] as HTMLElement | undefined;
      s.current.period = first && copy ? copy.offsetLeft - first.offsetLeft : 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length]);

  useEffect(() => {
    const el = track.current;
    if (!visible || !el) return;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const st = s.current;
      const dt = Math.min(0.064, (t - last) / 1000);
      last = t;
      if (!st.drag) {
        if (Math.abs(st.v) > 4) {
          st.x += st.v * dt;
          st.v *= Math.pow(FRICTION, dt);
        } else {
          st.v = 0;
          if (!st.held && !reduced) st.x -= DRIFT * dt;
        }
      }
      if (st.period > 0) {
        st.x %= st.period;
        if (st.x > 0) st.x -= st.period;
      }
      el.style.transform = `translate3d(${st.x.toFixed(2)}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, reduced]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    s.current.v = 0;
    s.current.drag = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = s.current.drag;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.startX) < DRAG_START) return;
      d.moved = true;
      d.lastX = e.clientX;
      view.current?.setPointerCapture(e.pointerId);
      setDragging(true);
      return;
    }
    const dx = e.clientX - d.lastX;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    s.current.x += dx;
    d.v = 0.8 * ((dx / dt) * 1000) + 0.2 * d.v;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };
  const endDrag = (e: React.PointerEvent) => {
    const d = s.current.drag;
    if (!d || d.id !== e.pointerId) return;
    s.current.drag = null;
    if (d.moved) {
      // A stale velocity (pointer held still before release) should not fling.
      s.current.v = e.timeStamp - d.lastT > 80 ? 0 : Math.max(-2500, Math.min(2500, d.v));
      s.current.suppressClick = true;
      setDragging(false);
    }
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (!s.current.suppressClick) return;
    s.current.suppressClick = false;
    e.preventDefault();
    e.stopPropagation();
  };
  // Trackpads: a sideways swipe moves the reel.
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    s.current.v = 0;
    s.current.x -= e.deltaX;
  };
  // Keyboard: bring the focused slip into view and hold the drift.
  const onFocus = (e: React.FocusEvent) => {
    s.current.held = true;
    const slip = (e.target as HTMLElement).closest<HTMLElement>('.slip');
    if (!slip || !view.current) return;
    view.current.scrollLeft = 0;
    s.current.v = 0;
    s.current.x = -(slip.offsetLeft - 24);
  };

  return (
    <div
      ref={view}
      className={`reel${dragging ? ' is-dragging' : ''}`}
      role="region"
      aria-label="More merged pull requests. Drag sideways to browse."
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') s.current.held = true; }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') s.current.held = false; }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      onDragStart={(e) => e.preventDefault()}
      onWheel={onWheel}
      onFocus={onFocus}
      onBlur={() => { s.current.held = false; }}
    >
      <ul ref={track} className="reel__track">
        {items.map((c, i) => (
          <Slip key={c.id} c={c} i={i + FEATURED} />
        ))}
        {items.map((c, i) => (
          <Slip key={`${c.id}-copy`} c={c} i={i + FEATURED} copy />
        ))}
      </ul>
    </div>
  );
}

export function Marginalia() {
  const featured = contributions.slice(0, FEATURED);
  const rest = contributions.slice(FEATURED);
  return (
    <Chapter id="open-source" numeral="IV" subject="Open Source" intro={contributionsIntro}>
      <ul className="slips" data-signal>
        {featured.map((c, i) => (
          <Slip key={c.id} c={c} i={i} />
        ))}
      </ul>
      <Reel items={rest} />
      <p className="mono oss__all">
        {contributionsTotal.label} · <Ext href={contributionsTotal.href}>See all on GitHub</Ext>
      </p>
    </Chapter>
  );
}
