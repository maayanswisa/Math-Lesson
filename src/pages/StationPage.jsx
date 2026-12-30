import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Explainer from '../components/journey/Explainer';
import WorkedExamples from '../components/journey/WorkedExamples';
import MathRenderer from '../components/ui/MathRenderer';
import { getTopicById } from '../data/curriculum';
import { getStation, neighbours, trackOf } from '../data/journey';
import { loadLesson } from '../data/lessons';
import { getAllQuestionsForTopic } from '../data/questions';
import { hasCheatSheet } from '../data/cheatsheets';
import { hasWorksheet } from '../data/worksheets';
import { proofsFor } from '../data/proofs';
import { storiesFor } from '../data/stories';
import { levelsFor, workedExamples } from '../lib/practice';

function Part({ n, title, sub, children }) {
  return (
    <section aria-labelledby={`p${n}`} className="scroll-mt-6">
      <div className="mb-3 flex items-baseline gap-3">
        <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-teal)]">{n}</span>
        <div>
          <h2 id={`p${n}`} className="text-xl font-bold text-[var(--color-ink)]">{title}</h2>
          {sub && <p className="text-sm text-[var(--color-slate)]">{sub}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

/** דף נושא: רעיון בתנועה ← הסבר ← דוגמאות פתורות ← תרגול. הכול פתוח מההתחלה. */
export default function StationPage() {
  const { topicId } = useParams();
  const station = getStation(topicId);
  const topic = getTopicById(topicId);
  const [lesson, setLesson] = useState(null);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    let off = false;
    setLesson(null);
    setQuestions([]);
    loadLesson(topicId).then((l) => !off && setLesson(l)).catch(() => {});
    getAllQuestionsForTopic(topicId).then((q) => !off && setQuestions(q)).catch(() => {});
    return () => {
      off = true;
    };
  }, [topicId]);

  if (!station || !topic) return <Navigate to="/" replace />;
  const { prev, next } = neighbours(topicId);
  const track = trackOf(topicId);
  const examples = workedExamples(questions);
  const extras = [
    storiesFor(topicId).length > 0 && { to: `/story/${topicId}`, emoji: '📖', title: 'שאלות מילוליות, צעד אחר צעד', blurb: 'מה שואלים, מה חשוב, ומה עושים קודם' },
    proofsFor(topicId).length > 0 && { to: `/proof/${topicId}`, emoji: '🧱', title: 'מוכיחים צעד אחר צעד', blurb: 'בונים הוכחה: טענה ונימוק' },
  ].filter(Boolean);
  const need = (station.need ?? []).map(getTopicById).filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-10" dir="rtl">
      <header>
        <Link to={`/grade/${track.grade}/topics`} className="text-sm text-[var(--color-teal)] hover:underline">← לכל הנושאים של {track.name}</Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)] sm:text-4xl">
          <span aria-hidden="true">{station.emoji} </span>{topic.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--color-slate)]">{topic.description}</p>
        {need.length > 0 && (
          <p className="mt-3 rounded-xl bg-[var(--color-sunshine)]/12 px-4 py-3 text-sm text-[var(--color-ink)]">
            כדאי להכיר קודם:{' '}
            {need.map((t, i) => (
              <span key={t.id}>
                {i > 0 && ', '}
                <Link to={`/station/${t.id}`} className="font-bold text-[var(--color-teal-dark)] underline underline-offset-4">{t.title}</Link>
              </span>
            ))}
          </p>
        )}
      </header>

      <Part n={1} title="הרעיון בתנועה" sub="פחות מדקה. אפשר לעצור ולחזור אחורה.">
        <Explainer key={topicId} id={topicId} />
      </Part>

      <Part n={2} title="ההסבר המלא" sub="מההתחלה, בלי להניח שיודעים כלום.">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
          {lesson ? (
            <ol className="space-y-1">
              {lesson.sections.map((s, i) => (
                <li key={s.id}>
                  <Link to={`/learn/${topicId}#step-${s.id}`} className="flex min-h-11 items-center gap-3 rounded-xl px-2 text-[var(--color-ink)] hover:bg-[var(--color-mist)]">
                    <span className="w-5 text-center text-sm font-bold text-[var(--color-slate)]">{i + 1}</span>
                    <MathRenderer inline>{s.title.replace(/^שלב הבוס: /, '')}</MathRenderer>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-[var(--color-slate)]">טוען…</p>
          )}
          <Link to={`/learn/${topicId}`} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-[var(--color-teal)] px-6 font-bold text-white hover:bg-[var(--color-teal-dark)]">
            להתחיל את ההסבר ←
          </Link>
        </div>
      </Part>

      {examples.length > 0 && (
        <Part n={3} title="דוגמאות פתורות" sub="נסו לחשוב לבד, ואז חשפו את הפתרון צעד אחרי צעד.">
          <WorkedExamples key={topicId} items={examples} />
        </Part>
      )}

      <Part n={examples.length > 0 ? 4 : 3} title="תרגול" sub={questions.length ? `${questions.length} שאלות בנושא, 10 בכל פעם. לכל שאלה יש רמז ופתרון מלא.` : ' '}>
        <div className="grid gap-3 sm:grid-cols-2">
          {[...levelsFor(questions).map((l) => ({ ...l, to: `/practice/${topicId}/${l.id}` })), ...extras].map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md ">
              <span aria-hidden="true" className="text-3xl">{l.emoji}</span>
              <span>
                <span className="block font-bold text-[var(--color-ink)]">{l.title}</span>
                <span className="block text-sm text-[var(--color-slate)]">{l.blurb}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-6 text-sm">
          {hasWorksheet(topicId) && <Link className="py-2 font-semibold text-[var(--color-teal)] hover:underline" to={`/worksheet/${topicId}`}>דף עבודה להדפסה</Link>}
          {hasCheatSheet(topicId) && <Link className="py-2 font-semibold text-[var(--color-teal)] hover:underline" to={`/cheatsheet/${topicId}`}>דף עזר עם כל הכללים</Link>}
        </div>
      </Part>

      <nav aria-label="נושאים סמוכים" className="flex flex-wrap justify-between gap-3 border-t border-black/10 pt-5 text-sm">
        {prev ? <Link className="py-2 text-[var(--color-slate)] hover:underline" to={`/station/${prev.id}`}>→ {getTopicById(prev.id).title}</Link> : <span />}
        {next && <Link className="py-2 font-bold text-[var(--color-teal)] hover:underline" to={`/station/${next.id}`}>הנושא הבא: {getTopicById(next.id).title} ←</Link>}
      </nav>
    </div>
  );
}
