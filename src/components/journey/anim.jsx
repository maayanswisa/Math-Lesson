import { useEffect, useRef, useState } from 'react';

/** ערך מספרי שנע בהדרגה אל היעד. מי שביקש "פחות תנועה" במכשיר מקבל מעבר מיידי. */
export function useAnim(target, ms = 1100) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    const from = cur.current;
    if (from === target) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      cur.current = target;
      setV(target);
      return undefined;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / ms));
      const e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      cur.current = from + (target - from) * e;
      setV(cur.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

/** התקדמות 0→1 שמתחילה כשמגיעים לשלב n. */
export const useP = (s, n, ms) => useAnim(s >= n ? 1 : 0, ms);

/** 0→1 פעם אחת, כשהציור מופיע. */
export function useEntry(ms) {
  const [on, setOn] = useState(0);
  useEffect(() => setOn(1), []);
  return useAnim(on, ms);
}

export const C = { teal: '#0d6e6e', coral: '#c45c48', violet: '#7c4dcc', sky: '#1f8fe0', sun: '#e2a020', ink: '#1a2b3c', slate: '#4a5d73', grid: '#dfe5ec', grass: '#2f7d45' };
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (t) => Math.min(1, Math.max(0, t));
/** חלק מתוך התקדמות: כדי שפריטים יזוזו זה אחרי זה. */
export const stagger = (t, i, n, overlap = 0.6) => {
  const w = 1 / (1 + (n - 1) * (1 - overlap));
  return clamp((t - i * w * (1 - overlap)) / w);
};
export const rad = (d) => (d * Math.PI) / 180;

/** טקסט: עברית מימין לשמאל, מתמטיקה (math) משמאל לימין. */
export function T({ x, y, children, c = C.ink, size = 14, o = 1, a = 'middle', math = false, w = 700 }) {
  if (o <= 0.01) return null;
  return (
    <text x={x} y={y} fill={c} fontSize={size} fontWeight={w} textAnchor={a} opacity={o} style={{ direction: math ? 'ltr' : 'rtl', unicodeBidi: 'plaintext' }}>
      {children}
    </text>
  );
}
/** קו שמצטייר לפי p. */
export function Ln({ x1, y1, x2, y2, p = 1, c = C.ink, w = 2.5, dash, o = 1 }) {
  if (p <= 0.001) return null;
  return <line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" opacity={o} />;
}
/** גזרת זווית: מ-a0 עד a1 במעלות, נגד כיוון השעון מימין. */
export function Wedge({ x, y, r = 26, a0, a1, c = C.coral, o = 0.45 }) {
  if (o <= 0.01) return null;
  const p = (d) => `${x + r * Math.cos(rad(d))},${y - r * Math.sin(rad(d))}`;
  return <path d={`M${x},${y} L${p(a0)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${p(a1)} Z`} fill={c} opacity={o} stroke={c} strokeWidth="1.5" />;
}
/** מערכת צירים קטנה. מחזיר גם פונקציות המרה. */
export const grid = ({ x0 = 40, y0 = 190, u = 24, nx = 10, ny = 7 } = {}) => ({ x0, y0, u, nx, ny, X: (x) => x0 + x * u, Y: (y) => y0 - y * u });
export function Axes({ g, minX = 0, minY = 0, labels = true }) {
  const xs = Array.from({ length: g.nx - minX + 1 }, (_, i) => minX + i);
  const ys = Array.from({ length: g.ny - minY + 1 }, (_, i) => minY + i);
  return (
    <g>
      {xs.map((x) => <line key={`x${x}`} x1={g.X(x)} x2={g.X(x)} y1={g.Y(minY)} y2={g.Y(g.ny)} stroke={C.grid} />)}
      {ys.map((y) => <line key={`y${y}`} y1={g.Y(y)} y2={g.Y(y)} x1={g.X(minX)} x2={g.X(g.nx)} stroke={C.grid} />)}
      <line x1={g.X(minX)} x2={g.X(g.nx)} y1={g.Y(0)} y2={g.Y(0)} stroke={C.ink} strokeWidth="1.5" />
      <line x1={g.X(0)} x2={g.X(0)} y1={g.Y(minY)} y2={g.Y(g.ny)} stroke={C.ink} strokeWidth="1.5" />
      {labels && xs.filter((x) => x !== 0 && x % 2 === 0).map((x) => <T key={`lx${x}`} x={g.X(x)} y={g.Y(0) + 13} size={9} w={500} math>{String(x).replace('-', '−')}</T>)}
      {labels && ys.filter((y) => y !== 0 && y % 2 === 0).map((y) => <T key={`ly${y}`} x={g.X(0) - 8} y={g.Y(y) + 3} size={9} w={500} math>{String(y).replace('-', '−')}</T>)}
    </g>
  );
}
/** ישר y=mx+b חתוך לגבולות הרשת. */
export function Line({ g, m, b, c = C.teal, p = 1, minX = 0, minY = 0, dash, o = 1 }) {
  const cand = [];
  const add = (x, y) => { if (x >= minX - 1e-6 && x <= g.nx + 1e-6 && y >= minY - 1e-6 && y <= g.ny + 1e-6) cand.push([x, y]); };
  add(minX, m * minX + b);
  add(g.nx, m * g.nx + b);
  if (Math.abs(m) > 1e-6) { add((minY - b) / m, minY); add((g.ny - b) / m, g.ny); }
  if (cand.length < 2) return null;
  cand.sort((q, r) => q[0] - r[0]);
  const [q, r] = [cand[0], cand[cand.length - 1]];
  return <Ln x1={g.X(q[0])} y1={g.Y(q[1])} x2={g.X(r[0])} y2={g.Y(r[1])} c={c} p={p} dash={dash} o={o} w={3} />;
}
export const Dot = ({ x, y, r = 5, c = C.coral, o = 1 }) => (o > 0.01 ? <circle cx={x} cy={y} r={r} fill={c} opacity={o} /> : null);
