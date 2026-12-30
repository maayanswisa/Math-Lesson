import { useEffect, useRef, useState } from 'react';
import { checkTyped, parseAnswer } from '../../../lib/typed';

const box = 'rounded-xl bg-white text-center text-xl font-bold text-[var(--color-ink)] outline-none ring-1 ring-black/20 focus:ring-2 focus:ring-[var(--color-teal)]';

/** כתיבת תשובה: שדה אחד למספר, או שלם + מונה + מכנה לשבר. */
export default function TypedAnswer({ question, onAnswerReady, onEnter }) {
  const want = parseAnswer(question.options[question.correct_index]);
  const isFraction = want.form === 'fraction' || /-(add|mlw)-(?!missing|estimate)/.test(`-${question.kind}`);
  const [v, setV] = useState({ w: '', n: '', d: '' });
  const [note, setNote] = useState(null);
  const first = useRef(null);

  useEffect(() => {
    // במחשב אפשר להתחיל להקליד מיד; בטלפון לא פותחים מקלדת לפני שקראו את השאלה
    if (window.matchMedia?.('(pointer: fine)').matches) first.current?.focus({ preventScroll: true });
  }, []);

  const raw = isFraction && (v.n || v.d) ? `${v.w ? `${v.w} ` : ''}${v.n}/${v.d}` : v.w;

  function change(key, value) {
    const next = { ...v, [key]: value };
    setV(next);
    setNote(null);
    const text = isFraction && (next.n || next.d) ? `${next.w ? `${next.w} ` : ''}${next.n}/${next.d}` : next.w;
    const r = checkTyped(question, text);
    const pretty = isFraction && next.n && next.d ? `$${next.w}\\frac{${next.n}}{${next.d}}$` : text;
    onAnswerReady(r.status === 'unreadable' ? null : { value: pretty, isCorrect: r.status === 'correct', status: r.status, why: r.why, touched: true });
  }

  function submit(e) {
    e.preventDefault();
    const r = checkTyped(question, raw);
    if (r.status === 'unreadable') setNote(raw.trim() ? 'כתבו מספר בלבד, בלי מילים.' : null);
    else onEnter?.();
  }

  const unit = want.pi ? `π ${want.unit}` : want.unit;
  return (
    <form onSubmit={submit} className="mt-6">
      <p className="mb-2 text-sm font-semibold text-[var(--color-slate)]">{isFraction ? 'כתבו את התשובה. אם אין שלמים, השאירו את המשבצת הראשונה ריקה.' : 'כתבו את התשובה:'}</p>
      <div className="flex w-fit max-w-full flex-wrap items-center gap-3" dir="ltr">
        {want.label && <span className="text-xl font-bold italic text-[var(--color-slate)]">{want.label}</span>}
        <input ref={first} type="text" inputMode={want.value < 0 ? 'text' : 'decimal'} autoComplete="off" value={v.w} onChange={(e) => change('w', e.target.value)} aria-label={isFraction ? 'שלמים' : 'התשובה'} className={`${box} h-14 ${isFraction ? 'w-16' : 'w-40'}`} />
        {isFraction && (
          <span className="flex flex-col items-center gap-1">
            <input type="text" inputMode="numeric" autoComplete="off" value={v.n} onChange={(e) => change('n', e.target.value)} aria-label="מונה" className={`${box} h-11 w-16`} />
            <span className="h-0.5 w-20 bg-[var(--color-ink)]" />
            <input type="text" inputMode="numeric" autoComplete="off" value={v.d} onChange={(e) => change('d', e.target.value)} aria-label="מכנה" className={`${box} h-11 w-16`} />
          </span>
        )}
        {unit && <span className="text-lg font-bold text-[var(--color-slate)]" dir="auto">{unit}</span>}
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-[var(--color-coral-dark)]">{note}</p>
      <button type="submit" className="sr-only" tabIndex={-1}>שליחה</button>
    </form>
  );
}
