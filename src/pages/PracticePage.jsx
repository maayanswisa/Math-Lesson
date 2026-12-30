import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import QuizCard from '../components/quiz/QuizCard';
import { getTopicById } from '../data/curriculum';
import { getStation, getTrack, neighbours, trackOf } from '../data/journey';
import { getAllQuestionsForTopic } from '../data/questions';
import { buildReview, LEVELS, levelPool, levelsFor, pickVaried } from '../lib/practice';
import { logQuizAttempt } from '../lib/progressLog';
import { seenMap } from '../lib/seenQuestions';

/** תרגול של נושא (/practice/:topicId/:level) או חזרה על חודש / על השנה (/review/:grade/:month). */
export default function PracticePage() {
  const { topicId, level, month, grade = '8' } = useParams();
  const track = topicId ? trackOf(topicId) : getTrack(grade);
  const [draw, setDraw] = useState(0);
  const [questions, setQuestions] = useState(null);
  const [failed, setFailed] = useState(false);
  const [levels, setLevels] = useState([]);

  const mo = track?.months.find((x) => x.id === month && x.stations.length);
  const topic = topicId ? getTopicById(topicId) : null;
  const valid = month ? Boolean(track && (month === 'year' || mo)) : Boolean(getStation(topicId) && LEVELS[level]);

  useEffect(() => {
    if (!valid) return undefined;
    let off = false;
    setQuestions(null);
    setFailed(false);
    const job = month
      ? buildReview(mo ? mo.stations.map((s) => s.id) : track.stations.filter((s) => s.month).map((s) => s.id), mo ? 12 : 20, seenMap())
      : getAllQuestionsForTopic(topicId).then((all) => {
        if (!off) setLevels(levelsFor(all));
        return pickVaried(levelPool(all, level), 10, seenMap());
      });
    job.then((q) => !off && setQuestions(q)).catch(() => !off && setFailed(true));
    return () => {
      off = true;
    };
  }, [topicId, level, month, mo, track, valid, draw]);

  const again = useCallback(() => setDraw((n) => n + 1), []);
  if (!valid) return <Navigate to="/" replace />;

  const title = month ? (mo ? `חזרה על ${mo.name}` : 'חזרה על כל השנה') : topic.title;
  const back = month ? `/grade/${track.grade}/topics` : `/station/${topicId}`;
  const next = topicId ? neighbours(topicId).next : null;
  const link = 'flex min-h-11 items-center justify-center rounded-xl px-5 text-sm font-bold';

  /** מה עושים עכשיו — לפי התוצאה. */
  const after = ({ score, answers }) => {
    if (month) {
      const weak = [...new Set(answers.filter((a) => !a.isCorrect).map((a) => a.question.topic_id))].map(getTopicById).filter(Boolean);
      return weak.length ? (
        <div>
          <p className="font-semibold text-[var(--color-ink)]">כדאי לחזור על:</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {weak.map((t) => <Link key={t.id} to={`/station/${t.id}`} className={`${link} bg-white ring-1 ring-black/15`}>{t.title}</Link>)}
          </div>
        </div>
      ) : null;
    }
    if (score < 70) {
      return (
        <div>
          <p className="text-[var(--color-ink)]">זה הזמן לחזור להסבר ולדוגמאות, ואז לנסות שוב עם שאלות חדשות.</p>
          <Link to={`/learn/${topicId}`} className={`${link} mx-auto mt-3 w-fit bg-white ring-1 ring-black/15`}>חזרה להסבר</Link>
        </div>
      );
    }
    const up = { basic: 'advanced', advanced: levels.some((l) => l.id === 'write') ? 'write' : 'mix' }[level];
    return up ? (
      <Link to={`/practice/${topicId}/${up}`} className={`${link} mx-auto w-fit bg-white ring-1 ring-black/15`}>להמשיך ל{LEVELS[up].title} ←</Link>
    ) : next ? (
      <Link to={`/station/${next.id}`} className={`${link} mx-auto w-fit bg-white ring-1 ring-black/15`}>הנושא הבא: {getTopicById(next.id).title} ←</Link>
    ) : null;
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <Link to={back} className="text-sm text-[var(--color-teal)] hover:underline">← {month ? `לכל הנושאים של ${track.name}` : `חזרה ל${topic.title}`}</Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">{title}</h1>
        {!month && (
          <div className="mt-3 flex flex-wrap gap-2">
            {levels.map((l) => (
              <Link key={l.id} to={`/practice/${topicId}/${l.id}`} replace aria-current={l.id === level ? 'page' : undefined} className={`flex min-h-10 items-center rounded-full px-4 text-sm font-bold ${l.id === level ? 'bg-[var(--color-teal)] text-white' : 'bg-white text-[var(--color-ink)] ring-1 ring-black/10'}`}>
                {l.title}
              </Link>
            ))}
          </div>
        )}
      </div>
      {failed ? (
        <div className="rounded-2xl bg-white p-8 text-center">
          <p>השאלות לא נטענו.</p>
          <button type="button" onClick={again} className={`${link} mx-auto mt-3 bg-[var(--color-teal)] text-white`}>לנסות שוב</button>
        </div>
      ) : !questions ? (
        <p className="rounded-2xl bg-white/80 p-8 text-center text-[var(--color-slate)]">טוען שאלות…</p>
      ) : (
        <QuizCard
          key={`${topicId}-${level}-${grade}-${month}-${draw}`}
          questions={questions}
          topicExplanation={topic?.explanation ?? null}
          topicKeyFormulas={topic?.keyFormulas ?? null}
          grade={track.grade}
          autoStart
          summaryTitle="סיכום התרגול"
          retryLabel="עוד שאלות חדשות"
          renderAfter={after}
          onRetry={again}
          onComplete={(r) => logQuizAttempt({ topicId: topicId ?? null, title, grade: track.grade, score: r.score, correctCount: r.correctCount, total: r.total, custom: Boolean(month) })}
        />
      )}
    </div>
  );
}
