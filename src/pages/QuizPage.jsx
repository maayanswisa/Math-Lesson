import { Link, useParams } from 'react-router-dom';
import { useCallback, useEffect, useMemo, useState } from 'react';
import QuizCard from '../components/quiz/QuizCard';
import { getTopicById, GRADE_LABELS, GRADE9_TRACKS } from '../data/curriculum';
import { buildCustomQuiz, getQuestionsForTopic, QUIZ_SIZE_OPTIONS, SPEED_RUN_POOL_SIZE, TOPIC_QUIZ_SIZE } from '../data/questions';
import { seenMap } from '../lib/seenQuestions';
import { readJSON, writeJSON } from '../lib/storage.js';
import { logQuizAttempt } from '../lib/progressLog';
import { readCustomQuiz } from '../lib/customQuiz.js';
import { hasLesson } from '../data/lessons';
import { getStation } from '../data/journey/g8';

const SIZE_KEY = 'math-lesson-quiz-size-v1';

function loadSize() {
  const v = readJSON(SIZE_KEY, TOPIC_QUIZ_SIZE);
  return QUIZ_SIZE_OPTIONS.includes(v) ? v : TOPIC_QUIZ_SIZE;
}

const DIFFICULTY_BANDS = [
  { id: 'all', label: 'הכל' },
  { id: 'easy', label: 'קל' },
  { id: 'medium', label: 'בינוני' },
  { id: 'hard', label: 'קשה' },
];

/**
 * Loads the topic's whole bank, ordered for this student: the chosen
 * difficulty first, and within it questions never answered before, then the
 * ones answered longest ago. A quiz takes the first N; speed-run mode gets
 * the whole pool so a fast player never runs out before the timer ends.
 */
async function loadQuestions(topicId, isCustom, band) {
  if (isCustom) {
    const payload = readCustomQuiz();
    const questions = payload?.questions || [];
    const speedQuestions = payload?.topicIds?.length
      ? await buildCustomQuiz({ topicIds: payload.topicIds, count: SPEED_RUN_POOL_SIZE, seen: seenMap() })
      : questions;
    return { questions, speedQuestions };
  }
  const pool = await getQuestionsForTopic(topicId, band, SPEED_RUN_POOL_SIZE, seenMap());
  return { questions: pool, speedQuestions: pool };
}

export default function QuizPage() {
  const { topicId } = useParams();
  const isCustom = topicId === 'custom';
  /** Increments on "נסו שוב" to draw a fresh set from the topic bank. */
  const [drawId, setDrawId] = useState(0);
  const [band, setBand] = useState('all');
  /** How many questions in a topic quiz — 5/10/15 or 'all'; remembered on this device. */
  const [size, setSize] = useState(loadSize);
  const chooseSize = (v) => {
    setSize(v);
    writeJSON(SIZE_KEY, v);
  };

  const customPayload = useMemo(() => (isCustom ? readCustomQuiz() : null), [isCustom]);

  const topic = isCustom ? null : getTopicById(topicId);

  const [pool, setPool] = useState([]);
  const [speedQuestions, setSpeedQuestions] = useState([]);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setQuestionsLoading(true);
    setLoadError(false);
    loadQuestions(topicId, isCustom, band)
      .then(({ questions: qs, speedQuestions: sqs }) => {
        if (!cancelled) {
          setPool(qs);
          setSpeedQuestions(sqs);
          setQuestionsLoading(false);
        }
      })
      .catch(() => {
        // e.g. a question-bank chunk failed to load (stale deploy, offline blip)
        if (!cancelled) {
          setLoadError(true);
          setQuestionsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
    // drawId forces a new random pick for topic quizzes; custom stays fixed.
  }, [topicId, isCustom, band, drawId]);

  const poolSize = pool.length;
  /** 'all', or a number that already covers the whole bank, both mean "every question". */
  const takesAll = size === 'all' || size >= poolSize;
  const questions = useMemo(() => (isCustom || takesAll ? pool : pool.slice(0, size)), [isCustom, takesAll, pool, size]);

  const handleRetry = useCallback(() => {
    if (!isCustom) setDrawId((n) => n + 1);
  }, [isCustom]);

  const title = isCustom
    ? customPayload?.title || 'מבחן מותאם'
    : topic?.title ?? topicId;

  const grade = isCustom ? customPayload?.grade ?? null : topic?.grade ?? null;

  let backHref = '/';
  if (isCustom) {
    backHref = '/custom-test';
  } else if (topic) {
    if (getStation(topic.id)) {
      backHref = `/station/${topic.id}`;
    } else if (topic.units != null) {
      backHref = `/grade/${topic.grade}/units/${topic.units}`;
    } else if (topic.track) {
      backHref = `/grade/${topic.grade}/track/${topic.track}`;
    } else {
      backHref = `/grade/${topic.grade}/topics`;
    }
  }

  const trackLabel =
    topic?.track != null
      ? GRADE9_TRACKS.find((t) => t.id === topic.track)?.title
      : null;

  function handleComplete(result) {
    logQuizAttempt({
      topicId: isCustom ? null : topicId,
      title,
      grade,
      score: result.score,
      correctCount: result.correctCount,
      total: result.total,
      custom: isCustom,
    });
  }

  if (loadError) {
    return (
      <div className="space-y-4" dir="rtl">
        <Link to={backHref} className="text-sm text-[var(--color-teal)] hover:underline">
          ← {isCustom ? 'חזרה למחולל' : 'חזרה לנושאים'}
        </Link>
        <div className="space-y-4 rounded-2xl bg-white/80 p-8 text-center text-[var(--color-slate)] shadow-sm ring-1 ring-black/5">
          <p>אירעה שגיאה בטעינת השאלות. נסו שוב.</p>
          <button
            type="button"
            onClick={() => setDrawId((n) => n + 1)}
            className="rounded-xl bg-[var(--color-teal)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-teal-dark)]"
          >
            נסו שוב
          </button>
        </div>
      </div>
    );
  }

  if (isCustom && !questionsLoading && !questions.length) {
    return (
      <div className="space-y-4" dir="rtl">
        <Link to="/custom-test" className="text-sm text-[var(--color-teal)] hover:underline">
          ← חזרה למחולל
        </Link>
        <p className="rounded-2xl bg-white/80 p-8 text-[var(--color-slate)] ring-1 ring-black/5">
          לא נמצא מבחן מותאם. צרו מבחן חדש במחולל.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <Link to={backHref} className="text-sm text-[var(--color-teal)] hover:underline">
          ← {isCustom ? 'חזרה למחולל' : 'חזרה לנושאים'}
        </Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">
          {title}
        </h1>
        {topic && (
          <p className="mt-1 text-sm text-[var(--color-slate)]">
            כיתה {GRADE_LABELS[topic.grade]}
            {topic.units != null ? ` · ${topic.units} יח״ל` : ''}
            {trackLabel ? ` · ${trackLabel}` : ''}
            {topic.cluster ? ` · ${topic.cluster}` : ''}
          </p>
        )}
        {isCustom && grade != null && !questionsLoading && (
          <p className="mt-1 text-sm text-[var(--color-slate)]">
            כיתה {GRADE_LABELS[grade]} · {questions.length} שאלות
          </p>
        )}
        {!isCustom && !questionsLoading && poolSize > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[var(--color-slate)]">מספר שאלות:</span>
            {QUIZ_SIZE_OPTIONS.filter((n) => n === 'all' || n < poolSize).map((n) => {
              const active = n === 'all' ? takesAll : !takesAll && size === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => chooseSize(n)}
                  aria-pressed={active}
                  className={`flex min-h-8 items-center justify-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                    active ? 'bg-[var(--color-teal)] text-white' : 'bg-white text-[var(--color-ink)] ring-1 ring-black/10'
                  }`}
                >
                  {n === 'all' ? `הכל (${poolSize})` : n}
                </button>
              );
            })}
          </div>
        )}
        {!isCustom && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[var(--color-slate)]">רמת קושי:</span>
            {DIFFICULTY_BANDS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBand(b.id)}
                className={`flex min-h-8 items-center justify-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                  band === b.id
                    ? 'bg-[var(--color-teal)] text-white'
                    : 'bg-white text-[var(--color-ink)] ring-1 ring-black/10'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {!isCustom && hasLesson(topicId) && (
        <Link
          to={`/learn/${topicId}`}
          className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--color-sunshine)]/12 px-4 py-3 text-sm ring-1 ring-[var(--color-sunshine)]/40 hover:bg-[var(--color-sunshine)]/20"
        >
          <span className="text-[var(--color-ink)]">
            <span aria-hidden="true">📖 </span>
            מרגישים שחסר בסיס? יש הסבר מלא ואינטראקטיבי לנושא, מההתחלה.
          </span>
          <span className="shrink-0 font-bold text-[var(--color-sunshine-dark)]">להסבר המלא ←</span>
        </Link>
      )}

      {questionsLoading ? (
        <div className="rounded-2xl bg-white/80 p-8 text-center text-[var(--color-slate)] shadow-sm ring-1 ring-black/5">
          טוען שאלות…
        </div>
      ) : (
        <QuizCard
          key={`${topicId}-${band}-${drawId}-${takesAll ? 'all' : size}`}
          questions={questions}
          speedQuestions={speedQuestions}
          topicExplanation={topic?.explanation ?? null}
          topicKeyFormulas={topic?.keyFormulas ?? null}
          grade={grade}
          onComplete={handleComplete}
          onRetry={isCustom ? undefined : handleRetry}
        />
      )}
    </div>
  );
}
