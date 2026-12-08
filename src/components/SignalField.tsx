import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../lib/hooks';
import { subscribe } from '../lib/ticker';

const REACH = 120; // Pointer radius in CSS px.

const VERT = `
attribute vec2 p;
uniform vec2 uRes;
uniform float uSize;
void main(){
  vec2 q = p / uRes;
  gl_Position = vec4(q.x * 2. - 1., 1. - q.y * 2., 0., 1.);
  gl_PointSize = uSize;
}`;
const FRAG = `precision mediump float; uniform vec4 uColor; void main(){ gl_FragColor = uColor; }`;

/**
 * The cover's canvas: the name gathers out of static and scatters from the pointer.
 * The GPU draws all dots in one call, and nothing is computed or drawn once they come to rest.
 */
export function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const gl = canvas.getContext('webgl', { antialias: false, depth: false, stencil: false });
    if (!gl) return; // The heading stays visible.
    const cover = canvas.parentElement!;
    const title = cover.querySelector<HTMLElement>('.cover__name')!;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const dotBuffer = gl.createBuffer();
    const attribute = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(attribute);
    const uRes = gl.getUniformLocation(program, 'uRes');
    const uSize = gl.getUniformLocation(program, 'uSize');
    const uColor = gl.getUniformLocation(program, 'uColor');
    const colour = (r: number, g: number, b: number) => gl.uniform4f(uColor, r / 255, g / 255, b / 255, 1);

    let count = 0;
    let cold = 0; // Dots before this index are bone, the rest orange.
    let pos = new Float32Array(0);
    let vel = new Float32Array(0);
    let home = new Float32Array(0);
    let delay = new Float32Array(0);
    let w = 0;
    let h = 0;
    let dpr = 1;
    let size = 3;
    let age = 0;
    let started = false;
    let settled = false;
    let dirty = true;
    const pointer = { cx: 0, cy: 0, x: -9999, y: -9999, on: false };

    const wake = () => {
      settled = false;
      dirty = true;
    };

    // Draw each word where the (transparent) heading lays it out, then sample the pixels.
    const build = () => {
      if (!canvas.clientWidth) return;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      dpr = Math.min(1.5, devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const mask = document.createElement('canvas');
      mask.width = w;
      mask.height = h;
      const g = mask.getContext('2d', { willReadFrequently: true })!;
      const style = getComputedStyle(title);
      g.font = `900 ${style.fontSize} ${style.fontFamily}`;
      const box = canvas.getBoundingClientRect();
      for (const word of title.querySelectorAll('span')) {
        const r = word.getBoundingClientRect();
        const text = word.textContent!.toUpperCase();
        const m = g.measureText(text);
        g.fillText(text, r.left + r.width / 2 - box.left - m.width / 2, r.top + r.height / 2 - box.top + m.actualBoundingBoxAscent / 2);
      }
      const data = g.getImageData(0, 0, w, h).data;
      const step = Math.max(3, Math.round(parseFloat(style.fontSize) / 60));
      size = step - 1;
      const plain: number[] = [];
      const hot: number[] = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] >= 128) (Math.random() < 0.05 ? hot : plain).push(x + size / 2, y + size / 2);
        }
      }
      const old = pos;
      home = Float32Array.from(plain.concat(hot));
      cold = plain.length / 2;
      count = home.length / 2;
      pos = new Float32Array(home.length);
      vel = new Float32Array(home.length);
      delay = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        const k = i * 2;
        const known = k < old.length;
        pos[k] = known ? old[k] : Math.random() * w;
        pos[k + 1] = known ? old[k + 1] : Math.random() * h;
        delay[i] = known ? 0 : (home[k] / w) * 0.7 + Math.random() * 0.35;
      }
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uSize, size * dpr);
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
      wake();
    };

    const step = () => {
      let energy = 0;
      for (let i = 0; i < count; i++) {
        if (age <= delay[i]) {
          energy = 1;
          continue;
        }
        const k = i * 2;
        let x = pos[k];
        let y = pos[k + 1];
        let vx = vel[k] + (home[k] - x) * 0.045;
        let vy = vel[k + 1] + (home[k + 1] - y) * 0.045;
        if (pointer.on) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < REACH * REACH && d2 > 0) {
            const dist = Math.sqrt(d2);
            const push = ((1 - dist / REACH) * 7) / dist;
            vx += dx * push;
            vy += dy * push;
          }
        }
        vx *= 0.82;
        vy *= 0.82;
        x += vx;
        y += vy;
        pos[k] = x;
        pos[k + 1] = y;
        vel[k] = vx;
        vel[k + 1] = vy;
        const moving = Math.abs(vx) + Math.abs(vy);
        if (moving > energy) energy = moving;
      }
      settled = energy < 0.04;
    };

    const tick = (_: number, dt: number) => {
      if (!count || (settled && !dirty)) return;
      // Stay scattered behind the title card.
      started ||= !document.querySelector('.opening:not(.opening--leaving)');
      if (started) age += dt;
      if (pointer.on) {
        const box = canvas.getBoundingClientRect();
        pointer.x = pointer.cx - box.left;
        pointer.y = pointer.cy - box.top;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
      if (!settled) {
        for (let n = Math.max(1, Math.min(3, Math.round(dt * 60))); n > 0; n--) step();
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
      }
      gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      colour(238, 233, 223);
      gl.drawArrays(gl.POINTS, 0, cold);
      colour(255, 59, 18);
      gl.drawArrays(gl.POINTS, cold, count - cold);
      dirty = false;
    };

    const move = (e: PointerEvent) => {
      pointer.cx = e.clientX;
      pointer.cy = e.clientY;
      pointer.on = true;
      wake();
    };
    const leave = () => {
      pointer.on = false;
      wake();
    };
    // A click sends a shockwave through the name.
    const burst = (e: PointerEvent) => {
      move(e);
      const box = canvas.getBoundingClientRect();
      for (let k = 0; k < pos.length; k += 2) {
        const dx = pos[k] - (e.clientX - box.left);
        const dy = pos[k + 1] - (e.clientY - box.top);
        const dist = Math.hypot(dx, dy) || 1;
        const kick = 38 * Math.exp(-dist / 260);
        vel[k] += (dx / dist) * kick;
        vel[k + 1] += (dy / dist) * kick;
      }
    };
    cover.addEventListener('pointermove', move);
    cover.addEventListener('pointerdown', burst);
    cover.addEventListener('pointerup', leaveTouch);
    cover.addEventListener('pointerleave', leave);
    cover.addEventListener('pointercancel', leave);
    function leaveTouch(e: PointerEvent) {
      if (e.pointerType !== 'mouse') leave();
    }

    // Nothing runs while the cover is off screen.
    let unsubscribe: (() => void) | undefined;
    const stop = () => {
      unsubscribe?.();
      unsubscribe = undefined;
    };
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return stop();
      dirty = true;
      unsubscribe ??= subscribe(tick);
    });
    let frame = 0;
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(build);
    });
    const lost = () => {
      stop();
      title.classList.remove('cover__name--particles');
    };
    canvas.addEventListener('webglcontextlost', lost);

    let disposed = false;
    void document.fonts.load('900 100px "Big Shoulders Display"').finally(() => {
      if (disposed) return;
      title.classList.add('cover__name--particles');
      resize.observe(canvas);
      resize.observe(title);
      view.observe(canvas);
    });

    return () => {
      disposed = true;
      stop();
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      title.classList.remove('cover__name--particles');
      canvas.removeEventListener('webglcontextlost', lost);
      cover.removeEventListener('pointermove', move);
      cover.removeEventListener('pointerdown', burst);
      cover.removeEventListener('pointerup', leaveTouch);
      cover.removeEventListener('pointerleave', leave);
      cover.removeEventListener('pointercancel', leave);
      gl.deleteBuffer(dotBuffer);
      gl.deleteProgram(program);
    };
  }, [reduced]);

  // Without motion the heading itself is the cover.
  return reduced ? null : <canvas ref={ref} className="cover__field" aria-hidden="true" />;
}
