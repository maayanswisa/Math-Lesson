import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import AnswerField from '../components/quiz/AnswerField';
import { StepList } from '../components/quiz/SolutionSteps';
import MathRenderer from '../components/ui/MathRenderer';
import { getTopicById } from '../data/curriculum';
import { getTrack } from '../data/journey';
import { getSet } from '../data/sets';
import { answerText, emptyValue, isFilled, isRight } from '../lib/openAnswer';

const LETTERS = ['א', 'ב', 'ג', 'ד', 'ה'];
const btn = 'min-h-11 rounded-xl px-5 text-sm font-bold disabled:opacity-40';
const card = 'rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6';

function Head({ set, children }) {
  const track = getTrack(set.grade);
  return (
    <header>
      <Link to={`/grade/${set.grade}/topics`} className="text-sm text-[var(--color-teal)] hover:underline print:hidden">← לכל הנושאים של {track.name}</Link>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)] sm:text-4xl"><span aria-hidden="true">{set.emoji} </span>{set.title}</h1>
      <p className="mt-2 text-lg text-[var(--color-slate)]">{set.about}</p>
      {children}
    </header>
  );
}

/** חידה: רמז אחרי רמז, אפשר לנסות כמה פעמים, והפתרון רק כשמבקשים. */
function Riddle({ n, item }) {
  const [v, setV] = useState(emptyValue(item));
  const [hints, setHints] = useState(0);
  const [state, setState] = useState('open');
  const check = (e) => {
    e.preventDefault();
    if (isFilled(item, v)) setState(isRight(item, v) ? 'right' : 'wrong');
  };
  const done = state === 'right' || state === 'shown';
  return (
    <section className={card} aria-label={`חידה ${n}`}>
      <p className="text-sm font-semibold text-[var(--color-teal)]">חידה {n}</p>
      <MathRenderer className="mt-1 text-lg text-[var(--color-ink)]">{item.q}</MathRenderer>
      <form onSubmit={check} className="mt-4 flex flex-wrap items-center gap-3">
        <AnswerField part={item} value={v} disabled={done} onChange={(x) => { setV(x); setState('open'); }} />
        {!done && <button type="submit" disabled={!isFilled(item, v)} className={`${btn} bg-[var(--color-teal)] text-white`}>בדיקה</button>}
      </form>
      <div aria-live="polite">
        {state === 'wrong' && <p className="mt-3 font-semibold text-[var(--color-coral-dark)]">עוד לא. אפשר לנסות שוב, או לקחת רמז.</p>}
        {state === 'right' && <p className="mt-3 text-lg font-bold text-[var(--color-success)]">מעולה, פתרתם!</p>}
        {hints > 0 && (
          <ul className="mt-3 space-y-2">
            {item.h.slice(0, hints).map((h) => <li key={h} className="rounded-xl bg-[var(--color-sunshine)]/12 px-4 py-2"><MathRenderer inline>{h}</MathRenderer></li>)}
          </ul>
        )}
        {done && (
          <div className="mt-4 rounded-xl bg-[var(--color-paper)] p-4">
            <p className="mb-2 font-bold text-[var(--color-ink)]">התשובה: <MathRenderer inline>{answerText(item)}</MathRenderer></p>
            <StepList steps={item.s} />
          </div>
        )}
      </div>
      {!done && (
        <div className="mt-3 flex flex-wrap gap-2">
          {hints < item.h.length && <button type="button" onClick={() => setHints((k) => k + 1)} className={`${btn} bg-white text-[var(--color-ink)] ring-1 ring-black/15`}>💡 {hints ? 'עוד רמז' : 'רמז'}</button>}
          <button type="button" onClick={() => setState('shown')} className={`${btn} text-[var(--color-slate)] hover:underline`}>לראות את הפתרון</button>
        </div>
      )}
    </section>
  );
}

function Exam({ set, onRestart }) {
  const [values, setValues] = useState(() => set.questions.map((q) => q.parts.map(emptyValue)));
  const [checked, setChecked] = useState(false);
  const put = (i, j, x) => setValues((all) => all.map((row, a) => (a === i ? row.map((c, b) => (b === j ? x : c)) : row)));
  const scores = set.questions.map((q, i) => (q.pts * q.parts.filter((p, j) => isRight(p, values[i][j])).length) / q.parts.length);
  const total = Math.round(scores.reduce((a, b) => a + b, 0));
  const missing = set.questions.reduce((s, q, i) => s + q.parts.filter((p, j) => !isFilled(p, values[i][j])).length, 0);
  const weak = set.questions.filter((q, i) => scores[i] < q.pts);
  const finish = () => {
    setChecked(true);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6" dir="rtl">
      <Head set={set}>
        <p className="mt-3 rounded-xl bg-[var(--color-sunshine)]/12 px-4 py-3 text-sm text-[var(--color-ink)]">
          {`${set.questions.length} שאלות, 100 נקודות. מומלץ לשבת כ-${set.minutes} דקות, עם דף, עט ומחשבון. פותרים על הדף, וכותבים כאן רק את התשובות.`}
        </p>
        <button type="button" onClick={() => window.print()} className={`${btn} mt-3 bg-white text-[var(--color-ink)] ring-1 ring-black/15 print:hidden`}>להדפיס את המבחן</button>
      </Head>
      {checked && (
        <section className={`${card} text-center`} aria-live="polite">
          <p className="text-sm font-semibold text-[var(--color-teal)]">הציון שלך</p>
          <p className="font-[family-name:var(--font-display)] text-5xl text-[var(--color-ink)]">{total}</p>
          {weak.length > 0 && (
            <div className="mt-4">
              <p className="font-semibold text-[var(--color-ink)]">כדאי לחזור על:</p>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {[...new Set(weak.map((q) => q.topicId))].map((id) => <Link key={id} to={`/station/${id}`} className={`${btn} flex items-center bg-white ring-1 ring-black/15`}>{getTopicById(id).title}</Link>)}
              </div>
            </div>
          )}
          <button type="button" onClick={onRestart} className={`${btn} mt-4 bg-[var(--color-teal)] text-white print:hidden`}>להתחיל מחדש</button>
        </section>
      )}
      {set.questions.map((q, i) => (
        <section key={q.text} className={`${card} print:break-inside-avoid`} aria-label={`שאלה ${i + 1}`}>
          <p className="flex justify-between text-sm font-semibold text-[var(--color-teal)]">
            <span>שאלה {i + 1}</span>
            <span>{checked ? `${Math.round(scores[i] * 10) / 10} מתוך ${q.pts} נקודות` : `${q.pts} נקודות`}</span>
          </p>
          <MathRenderer className="mt-1 text-lg text-[var(--color-ink)]">{q.text}</MathRenderer>
          <ol className="mt-4 space-y-5">
            {q.parts.map((p, j) => {
              const ok = isRight(p, values[i][j]);
              return (
                <li key={p.q} className="border-t border-black/5 pt-4">
                  <div id={`q${i}-${j}`} className="mb-3 flex gap-2 text-[var(--color-ink)]">
                    <span className="font-bold">{LETTERS[j]}.</span>
                    <MathRenderer className="min-w-0 flex-1">{p.q}</MathRenderer>
                  </div>
                  <AnswerField id={`q${i}-${j}`} part={p} value={values[i][j]} disabled={checked} onChange={(x) => put(i, j, x)} />
                  {checked && (
                    <div className={`mt-3 rounded-xl p-4 ${ok ? 'bg-[var(--color-success)]/8' : 'bg-[var(--color-coral)]/8'}`}>
                      <p className="mb-2 font-bold text-[var(--color-ink)]">{ok ? '✓ נכון.' : '✗ התשובה:'} <MathRenderer inline>{answerText(p)}</MathRenderer></p>
                      <StepList steps={p.s} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      {!checked && (
        <div className="text-center print:hidden">
          {missing > 0 && <p className="mb-2 text-sm text-[var(--color-slate)]">{missing === 1 ? 'סעיף אחד עוד ריק.' : `${missing} סעיפים עוד ריקים.`} אפשר לבדוק גם ככה.</p>}
          <button type="button" onClick={finish} className={`${btn} bg-[var(--color-teal)] text-white`}>לבדוק את המבחן ולראות פתרונות</button>
        </div>
      )}
    </div>
  );
}

/** חוברת שאלות פתוחות: מבחן מסכם או חידות אתגר. */
export default function SetPage() {
  const { setId } = useParams();
  const [round, setRound] = useState(0);
  const set = getSet(setId);
  if (!set) return <Navigate to="/" replace />;
  if (set.kind === 'exam') return <Exam key={`${setId}-${round}`} set={set} onRestart={() => { setRound((n) => n + 1); window.scrollTo({ top: 0 }); }} />;
  return (
    <div key={setId} className="mx-auto w-full max-w-2xl space-y-6" dir="rtl">
      <Head set={set}><p className="mt-2 text-[var(--color-slate)]">לא חייבים לפתור מהר, ולא חייבים לפתור הכול. קחו דף, ציירו, ונסו.</p></Head>
      {set.questions.map((q, i) => <Riddle key={q.q} n={i + 1} item={q} />)}
    </div>
  );
}
