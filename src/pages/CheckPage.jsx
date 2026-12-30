import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import QuizCard from '../components/quiz/QuizCard';
import { getTopicById } from '../data/curriculum';
import { checkTopics, getStation, getTrack } from '../data/journey';
import { buildCheck } from '../lib/practice';
import { logQuizAttempt } from '../lib/progressLog';
import { seenMap } from '../lib/seenQuestions';

const hrefOf = (id) => (getStation(id) ? `/station/${id}` : `/learn/${id}`);

/** מפת התוצאות: מה כבר יושב, ומה כדאי לחזק, מהחלש לחזק. */
function ResultMap({ answers }) {
  const by = new Map();
  for (const a of answers) {
    const id = a.question.topic_id;
    const r = by.get(id) ?? { id, ok: 0, n: 0 };
    r.n += 1;
    r.ok += a.isCorrect ? 1 : 0;
    by.set(id, r);
  }
  const rows = [...by.values()].filter((r) => getTopicById(r.id)).sort((a, b) => a.ok / a.n - b.ok / b.n);
  const weak = rows.filter((r) => r.ok < r.n);
  return (
    <div className="mx-auto max-w-lg text-right">
      <p className="font-bold text-[var(--color-ink)]">
        {weak.length === 0 ? 'הכול יושב מצוין. אפשר להתקדם!' : `כדאי להתחיל מ: ${getTopicById(weak[0].id).title}`}
      </p>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => {
          const s = r.ok === r.n ? ['✅', 'יושב טוב', 'success'] : r.ok ? ['🟡', 'כמעט, עוד קצת תרגול', 'sunshine-dark'] : ['🔸', 'כדאי לחזור על ההסבר', 'coral-dark'];
          return (
            <li key={r.id}>
              <Link to={hrefOf(r.id)} className="flex min-h-12 items-center gap-3 rounded-xl bg-white px-4 py-2 ring-1 ring-black/10 hover:ring-[var(--color-teal)]">
                <span aria-hidden="true">{s[0]}</span>
                <span className="flex-1">
                  <span className="block font-semibold text-[var(--color-ink)]">{getTopicById(r.id).title}</span>
                  <span className="block text-sm font-semibold" style={{ color: `var(--color-${s[2]})` }}>{s[1]}</span>
                </span>
                <span aria-hidden="true" className="text-[var(--color-slate)]">←</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** בדיקה קצרה: /check/:grade/now (עד עכשיו) או /check/:grade/:month (מוכנים לחודש?). */
export default function CheckPage() {
  const { grade, month } = useParams();
  const track = getTrack(grade);
  const [draw, setDraw] = useState(0);
  const [questions, setQuestions] = useState(null);
  const [failed, setFailed] = useState(false);
  const mo = track?.months.find((x) => x.id === month);
  const valid = Boolean(track && (month === 'now' || mo));

  useEffect(() => {
    if (!valid) return undefined;
    let off = false;
    setQuestions(null);
    setFailed(false);
    const ids = checkTopics(track, month);
    buildCheck(ids, ids.length > 6 ? 1 : 2, seenMap()).then((q) => !off && setQuestions(q)).catch(() => !off && setFailed(true));
    return () => {
      off = true;
    };
  }, [track, month, valid, draw]);

  const again = useCallback(() => setDraw((n) => n + 1), []);
  if (!valid) return <Navigate to="/" replace />;
  const title = mo ? `מוכנים ל${mo.name}?` : 'איפה אני עומד?';

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <Link to={`/grade/${track.grade}/topics`} className="text-sm text-[var(--color-teal)] hover:underline">← לכל הנושאים של {track.name}</Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">{title}</h1>
        <p className="mt-2 max-w-2xl text-[var(--color-slate)]">
          {mo ? `כמה שאלות על מה שכדאי לדעת לפני הנושאים של ${mo.name}.` : 'כמה שאלות על מה שכבר למדתם השנה.'} זה לא מבחן: בסוף תראו מה כבר יושב טוב, ולאיזה הסבר כדאי לחזור.
        </p>
      </div>
      {failed ? (
        <div className="rounded-2xl bg-white p-8 text-center">
          <p>השאלות לא נטענו.</p>
          <button type="button" onClick={again} className="mt-3 min-h-11 rounded-xl bg-[var(--color-teal)] px-5 text-sm font-bold text-white">לנסות שוב</button>
        </div>
      ) : !questions ? (
        <p className="rounded-2xl bg-white/80 p-8 text-center text-[var(--color-slate)]">טוען שאלות…</p>
      ) : (
        <QuizCard
          key={`${grade}-${month}-${draw}`}
          questions={questions}
          grade={track.grade}
          autoStart
          gentle
          summaryTitle="המפה שלך"
          retryLabel="לבדוק שוב, עם שאלות אחרות"
          renderAfter={({ answers }) => <ResultMap answers={answers} />}
          onRetry={again}
          onComplete={(r) => logQuizAttempt({ topicId: null, title: `${title} (${track.name})`, grade: track.grade, score: r.score, correctCount: r.correctCount, total: r.total, custom: true })}
        />
      )}
    </div>
  );
}
