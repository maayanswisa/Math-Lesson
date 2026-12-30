import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import MathRenderer from '../components/ui/MathRenderer';
import { getTopicById } from '../data/curriculum';
import { proofsFor, REASONS } from '../data/proofs';

const btn = 'min-h-11 rounded-xl px-5 text-sm font-bold disabled:opacity-40';
const shuffle = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

/** בונים הוכחה: בוחרים את הטענה הבאה, ואז את הנימוק שלה. */
function Proof({ proof, last, onNext }) {
  const pool = useMemo(() => shuffle(proof.lines.map((l, i) => ({ ...l, i }))), [proof]);
  const [done, setDone] = useState([]);
  const [current, setCurrent] = useState(null);
  const [msg, setMsg] = useState('');
  const [wrong, setWrong] = useState([]);
  const [showIdea, setShowIdea] = useState(false);

  // ארבעה נימוקים: הנכון, ושלושה מההוכחה עצמה או מהמאגר
  const reasons = useMemo(() => {
    if (current == null) return [];
    const right = proof.lines[current].r;
    const own = shuffle([...new Set(proof.lines.map((l) => l.r))].filter((r) => r !== right));
    const rest = shuffle(REASONS.filter((r) => r !== right && !own.includes(r)));
    return shuffle([right, ...[...own.slice(0, 2), ...rest].slice(0, 3)]);
  }, [current, proof]);

  const choose = (l) => {
    const miss = l.after.find((k) => !done.includes(k));
    if (miss != null) {
      setMsg(l.i === proof.lines.length - 1 ? 'זה מה שרוצים להוכיח. עוד לא הגענו לשם!' : 'עוד מוקדם: הטענה הזו נשענת על משהו שעוד לא כתבנו.');
      return;
    }
    setMsg('');
    setWrong([]);
    setCurrent(l.i);
  };
  const reason = (r) => {
    if (r === proof.lines[current].r) {
      setDone((d) => [...d, current]);
      setCurrent(null);
      setMsg('');
    } else {
      setWrong((w) => [...w, r]);
      setMsg('הנימוק הזה לא מסביר את הטענה. נסו אחר.');
    }
  };
  const finished = done.length === proof.lines.length;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
        <div className="grid items-center gap-4 sm:grid-cols-2">
          <div className="space-y-3 text-lg text-[var(--color-ink)]">
            <div><span className="text-sm font-bold text-[var(--color-teal)]">נתון</span>{proof.given.map((g) => <MathRenderer key={g}>{g}</MathRenderer>)}</div>
            <div><span className="text-sm font-bold text-[var(--color-coral-dark)]">צריך להוכיח</span><MathRenderer>{proof.prove}</MathRenderer></div>
          </div>
          <MathRenderer>{proof.svg}</MathRenderer>
        </div>
        {showIdea ? <MathRenderer className="mt-3 rounded-xl bg-[var(--color-sunshine)]/12 px-4 py-2">{proof.idea}</MathRenderer> : <button type="button" onClick={() => setShowIdea(true)} className={`${btn} mt-2 bg-white ring-1 ring-black/15`}>💡 רמז להתחלה</button>}
      </section>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5" aria-label="ההוכחה">
        <div className="grid grid-cols-[4fr_3fr] gap-2 bg-[var(--color-mist)] px-4 py-2 text-sm font-bold text-[var(--color-ink)]"><span>טענה</span><span>נימוק</span></div>
        <ol aria-live="polite">
          {[...done, ...(current != null ? [current] : [])].map((k, n) => (
            <li key={k} className={`grid grid-cols-[4fr_3fr] items-center gap-2 border-t border-black/5 px-4 py-3 ${k === proof.lines.length - 1 && k !== current ? 'bg-[var(--color-success)]/10 font-bold' : ''}`}>
              <span className="flex gap-2"><span className="text-[var(--color-slate)]">{n + 1}.</span><MathRenderer inline>{proof.lines[k].s}</MathRenderer></span>
              <span>{k === current ? <span className="font-bold text-[var(--color-violet)]">למה?</span> : <MathRenderer inline>{proof.lines[k].r}</MathRenderer>}</span>
            </li>
          ))}
          {!done.length && current == null && <li className="px-4 py-4 text-[var(--color-slate)]">עוד לא כתבנו כלום. מאיזו טענה מתחילים?</li>}
        </ol>
      </section>

      {finished ? (
        <section className="rounded-2xl bg-[var(--color-success)]/10 p-5">
          <p className="text-lg font-bold text-[var(--color-success)]">מש"ל. ההוכחה שלמה!</p>
          <p className="mt-1 text-[var(--color-ink)]">עכשיו נסו לכתוב אותה לבד במחברת, בלי להסתכל.</p>
          <button type="button" onClick={onNext} className={`${btn} mt-3 bg-[var(--color-teal)] text-white`}>{last ? 'להוכחה הראשונה שוב' : 'להוכחה הבאה ←'}</button>
        </section>
      ) : (
        <section>
          <p className="mb-2 font-bold text-[var(--color-ink)]">{current == null ? 'בחרו את הטענה הבאה' : 'מה הנימוק?'}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {current == null
              ? pool.filter((l) => !done.includes(l.i)).map((l) => <button key={l.i} type="button" onClick={() => choose(l)} className="min-h-12 rounded-xl bg-white px-4 py-2 text-right ring-1 ring-black/15 hover:ring-[var(--color-teal)]"><MathRenderer inline>{l.s}</MathRenderer></button>)
              : reasons.map((r) => <button key={r} type="button" disabled={wrong.includes(r)} onClick={() => reason(r)} className={`min-h-12 rounded-xl px-4 py-2 text-right ring-1 ${wrong.includes(r) ? 'text-[var(--color-coral-dark)] line-through ring-[var(--color-coral)]/40' : 'bg-white ring-black/15 hover:ring-[var(--color-violet)]'}`}><MathRenderer inline>{r}</MathRenderer></button>)}
          </div>
          <p role="status" className="mt-3 min-h-6 font-semibold text-[var(--color-coral-dark)]">{msg}</p>
        </section>
      )}
    </div>
  );
}

export default function ProofPage() {
  const { topicId } = useParams();
  const list = proofsFor(topicId);
  const [i, setI] = useState(0);
  if (!list.length) return <Navigate to="/" replace />;
  const n = Math.min(i, list.length - 1);
  const next = () => {
    setI((n + 1) % list.length);
    window.scrollTo({ top: 0 });
  };
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6" dir="rtl">
      <header>
        <Link to={`/station/${topicId}`} className="text-sm text-[var(--color-teal)] hover:underline">← חזרה ל{getTopicById(topicId).title}</Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">מוכיחים צעד אחר צעד</h1>
        {list.length > 1 && (
          <nav aria-label="בחירת הוכחה" className="mt-3 flex gap-2">
            {list.map((p, k) => <button key={p.id} type="button" onClick={() => setI(k)} aria-current={k === n ? 'true' : undefined} aria-label={`הוכחה ${k + 1}`} className={`h-11 w-11 rounded-full text-sm font-bold ${k === n ? 'bg-[var(--color-teal)] text-white' : 'bg-white ring-1 ring-black/15'}`}>{k + 1}</button>)}
          </nav>
        )}
        <h2 className="mt-4 text-xl font-bold text-[var(--color-ink)]"><MathRenderer inline>{list[n].title}</MathRenderer></h2>
      </header>
      <Proof key={list[n].id} proof={list[n]} last={n === list.length - 1} onNext={next} />
    </div>
  );
}
