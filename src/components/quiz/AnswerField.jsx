import { useMemo } from 'react';
import MathRenderer from '../ui/MathRenderer';
import { kindOfPart } from '../../lib/openAnswer';

const box = 'rounded-xl bg-white text-center text-lg font-bold text-[var(--color-ink)] outline-none ring-1 ring-black/20 focus:ring-2 focus:ring-[var(--color-teal)] disabled:bg-[var(--color-paper)]';

const order = (n) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** שדה תשובה לשאלה פתוחה. value/onChange לפי lib/openAnswer. */
export default function AnswerField({ part, value, onChange, disabled = false, id }) {
  const kind = kindOfPart(part);
  const shown = useMemo(() => (part.o ? order(part.o.length) : []), [part]);

  if (kind === 'choice') {
    return (
      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-labelledby={id}>
        {shown.map((i) => (
          <button key={i} type="button" role="radio" aria-checked={value === i} disabled={disabled} onClick={() => onChange(i)} className={`min-h-12 rounded-xl px-4 py-2 text-right ring-1 ${value === i ? 'bg-[var(--color-teal)]/10 ring-2 ring-[var(--color-teal)]' : 'bg-white ring-black/12'}`}>
            <MathRenderer inline>{part.o[i]}</MathRenderer>
          </button>
        ))}
      </div>
    );
  }
  const input = (v, set, label, cls, mode = 'decimal') => (
    <input type="text" inputMode={mode} autoComplete="off" disabled={disabled} value={v} onChange={(e) => set(e.target.value)} aria-label={label} className={`${box} ${cls}`} />
  );
  const negative = kind === 'pair' ? part.a.some((x) => x < 0) : part.a < 0;
  return (
    <div className="flex w-fit max-w-full flex-wrap items-center gap-2" dir="ltr">
      {part.label && <span className="text-lg font-bold italic text-[var(--color-slate)]">{part.label}</span>}
      {kind === 'number' && input(value, onChange, 'התשובה', 'h-12 w-32', negative ? 'text' : 'decimal')}
      {kind === 'pair' && (
        <span className="flex items-center gap-1.5 text-2xl text-[var(--color-slate)]">
          (
          {input(value[0], (x) => onChange([x, value[1]]), 'x', 'h-12 w-16', 'text')}
          ,
          {input(value[1], (y) => onChange([value[0], y]), 'y', 'h-12 w-16', 'text')}
          )
        </span>
      )}
      {kind === 'fraction' && (
        <>
          {input(value.w, (w) => onChange({ ...value, w }), 'שלמים (אם יש)', 'h-12 w-14')}
          <span className="flex flex-col items-center gap-1">
            {input(value.n, (n) => onChange({ ...value, n }), 'מונה', 'h-10 w-14', 'numeric')}
            <span className="h-0.5 w-16 bg-[var(--color-ink)]" />
            {input(value.d, (d) => onChange({ ...value, d }), 'מכנה', 'h-10 w-14', 'numeric')}
          </span>
        </>
      )}
      {part.u && <span className="font-bold text-[var(--color-slate)]" dir="auto">{part.u}</span>}
    </div>
  );
}
