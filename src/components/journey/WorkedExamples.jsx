import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MathRenderer from '../ui/MathRenderer';

/** דוגמאות פתורות: רואים שאלה, מנסים לחשוב, וחושפים את הפתרון צעד אחרי צעד. */
export default function WorkedExamples({ items }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  if (!items.length) return null;
  const q = items[i];
  // קודם הרמז, אחריו כל צעד, ובסוף התשובה
  const parts = [...(q.hints?.[0] ? [{ t: 'רמז', md: q.hints[0] }] : []), ...q.steps.map((md, k) => ({ t: `צעד ${k + 1}`, md })), { t: 'תשובה', md: q.options[q.correct_index] }];
  const go = (n) => {
    setI(n);
    setShown(0);
  };
  const btn = 'min-h-11 rounded-xl px-4 text-sm font-bold disabled:opacity-35';

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
      <p className="text-sm font-semibold text-[var(--color-slate)]">
        דוגמה {i + 1} מתוך {items.length}
      </p>
      <MathRenderer className="mt-2 text-lg text-[var(--color-ink)]">{q.question_text}</MathRenderer>

      <ol className="mt-4 space-y-2" aria-live="polite">
        <AnimatePresence initial={false}>
          {parts.slice(0, shown).map((p) => (
            <motion.li
              key={`${q.id}-${p.t}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-3 rounded-xl px-3 py-2.5 ${p.t === 'תשובה' ? 'bg-[var(--color-success)]/10' : p.t === 'רמז' ? 'bg-[var(--color-sunshine)]/12' : 'bg-[var(--color-mist)]'}`}
            >
              <span className="w-14 shrink-0 pt-0.5 text-sm font-bold text-[var(--color-ink)]">{p.t}</span>
              <MathRenderer className="min-w-0 flex-1 text-[var(--color-ink)]">{p.md}</MathRenderer>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {shown < parts.length ? (
          <>
            <button type="button" onClick={() => setShown((n) => n + 1)} className={`${btn} bg-[var(--color-teal)] text-white hover:bg-[var(--color-teal-dark)]`}>
              {shown === 0 ? 'איך מתחילים?' : 'ומה עכשיו?'}
            </button>
            <button type="button" onClick={() => setShown(parts.length)} className={`${btn} text-[var(--color-teal)] hover:underline`}>
              להראות הכול
            </button>
          </>
        ) : (
          i < items.length - 1 && (
            <button type="button" onClick={() => go(i + 1)} className={`${btn} bg-[var(--color-teal)] text-white hover:bg-[var(--color-teal-dark)]`}>
              לדוגמה הבאה ←
            </button>
          )
        )}
        <span className="ms-auto flex gap-1">
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="הדוגמה הקודמת" className={`${btn} bg-white ring-1 ring-black/15`}>→</button>
          <button type="button" onClick={() => go(i + 1)} disabled={i === items.length - 1} aria-label="הדוגמה הבאה" className={`${btn} bg-white ring-1 ring-black/15`}>←</button>
        </span>
      </div>
    </div>
  );
}
