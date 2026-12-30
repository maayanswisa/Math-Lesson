import { useEffect, useRef, useState } from 'react';
import MathRenderer from '../ui/MathRenderer';
import { SCENES } from './index.js';

const STEP_MS = 5200;

/**
 * "הרעיון בתנועה": הנפשה קצרה שמסבירה את הרעיון שלב אחרי שלב.
 * מתנגנת לבד כשהיא נכנסת למסך; אפשר לעצור, לחזור ולדלג לשלב.
 */
export default function Explainer({ id }) {
  const scene = SCENES[id];
  const n = scene?.steps.length ?? 0;
  const [s, setS] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setPlaying(true);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [id]);

  useEffect(() => {
    if (!playing) return undefined;
    if (s >= n - 1) {
      setPlaying(false);
      return undefined;
    }
    const t = setTimeout(() => setS((v) => v + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, s, n]);

  if (!scene) return null;
  const { Draw } = scene;
  const go = (v) => {
    setPlaying(false);
    setS(Math.min(n - 1, Math.max(0, v)));
  };
  const ended = s >= n - 1 && !playing;
  const btn = 'flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-bold transition disabled:opacity-35';

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5" dir="rtl">
      <svg viewBox="0 0 360 220" className="block w-full bg-[#fbfaf7]" role="img" aria-label={scene.steps.join(' ').replace(/[$*\\]/g, '')}>
        <Draw s={s} />
      </svg>
      <div className="border-t border-black/5 p-4 sm:p-5">
        <div className="min-h-[4.6rem] sm:min-h-[3.6rem]" aria-live="polite">
          <MathRenderer className="text-lg text-[var(--color-ink)] [&_.katex]:whitespace-nowrap">{scene.steps[s]}</MathRenderer>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <button type="button" onClick={() => go(s - 1)} disabled={s === 0} className={`${btn} bg-white text-[var(--color-ink)] ring-1 ring-black/15`}>
            → הקודם
          </button>
          <div className="flex items-center" role="group" aria-label="שלבי ההסבר">
            {scene.steps.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={`שלב ${i + 1}`} aria-current={i === s} className="flex h-8 w-5 items-center justify-center">
                <span className={`block h-2.5 rounded-full transition-all ${i === s ? 'w-4 bg-[var(--color-teal)]' : 'w-2.5 bg-[var(--color-slate)]/30'}`} />
              </button>
            ))}
          </div>
          {ended ? (
            <button type="button" onClick={() => { setS(0); setPlaying(true); }} className={`${btn} bg-[var(--color-teal)] text-white`}>
              ↺ שוב
            </button>
          ) : (
            <button type="button" onClick={() => go(s + 1)} className={`${btn} bg-[var(--color-teal)] text-white`}>
              הבא ←
            </button>
          )}
        </div>
        {!ended && (
          <button type="button" onClick={() => setPlaying((v) => !v)} className="mt-2 text-sm font-semibold text-[var(--color-teal)] hover:underline">
            {playing ? '❚❚ לעצור את הניגון' : '▶ לנגן לבד'}
          </button>
        )}
      </div>
    </div>
  );
}
