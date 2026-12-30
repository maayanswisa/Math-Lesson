import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import AnswerField from '../components/quiz/AnswerField';
import { StepList } from '../components/quiz/SolutionSteps';
import MathRenderer from '../components/ui/MathRenderer';
import { getTopicById } from '../data/curriculum';
import { storiesFor } from '../data/stories';
import { answerText, emptyValue, isFilled, isRight } from '../lib/openAnswer';

const btn = 'min-h-11 rounded-xl px-5 text-sm font-bold disabled:opacity-40';
const shuffle = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

function Stage({ n, title, done, active, children }) {
  if (!active && !done) return <li className="flex items-center gap-3 px-1 text-[var(--color-slate)]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-sm font-bold">{n}</span>{title}</li>;
  return (
    <li className={`rounded-2xl p-4 sm:p-5 ${done ? 'bg-[var(--color-success)]/8' : 'bg-white shadow-sm ring-1 ring-black/5'}`}>
      <p className="mb-3 flex items-center gap-3 font-bold text-[var(--color-ink)]">
        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm text-white ${done ? 'bg-[var(--color-success)]' : 'bg-[var(--color-teal)]'}`}>{done ? '✓' : n}</span>
        {title}
      </p>
      {children}
    </li>
  );
}

function Pick({ options, done, onDone }) {
  const list = useMemo(() => shuffle(options.map((t, i) => ({ t, ok: i === 0 }))), [options]);
  const [wrong, setWrong] = useState([]);
  if (done) return <MathRenderer className="text-[var(--color-ink)]">{options[0]}</MathRenderer>;
  return (
    <div className="space-y-2">
      {list.map((o) => (
        <button key={o.t} type="button" disabled={wrong.includes(o.t)} onClick={() => (o.ok ? onDone() : setWrong((w) => [...w, o.t]))} className={`block min-h-12 w-full rounded-xl px-4 py-2 text-right ring-1 ${wrong.includes(o.t) ? 'text-[var(--color-coral-dark)] line-through ring-[var(--color-coral)]/40' : 'bg-white ring-black/12 hover:ring-[var(--color-teal)]'}`}>
          <MathRenderer inline>{o.t}</MathRenderer>
        </button>
      ))}
      <p role="status" className="min-h-5 text-sm text-[var(--color-coral-dark)]">{wrong.length > 0 && 'לא זה. קראו שוב את השאלה ונסו עוד פעם.'}</p>
    </div>
  );
}

function Facts({ facts, done, onDone }) {
  const [on, setOn] = useState([]);
  const [msg, setMsg] = useState('');
  const toggle = (i) => {
    setMsg('');
    setOn((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));
  };
  const check = () => {
    const extra = on.some((i) => !facts[i][1]);
    const miss = facts.some((f, i) => f[1] && !on.includes(i));
    if (!extra && !miss) onDone();
    else setMsg(extra ? 'סימנתם פרט שלא עוזר לענות על השאלה.' : 'חסר עוד נתון שצריך.');
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {facts.map((f, i) => {
          const sel = done ? f[1] : on.includes(i);
          return (
            <button key={f[0]} type="button" aria-pressed={Boolean(sel)} disabled={done} onClick={() => toggle(i)} className={`min-h-11 rounded-full px-4 py-1 ring-1 ${sel ? 'bg-[var(--color-teal)]/12 font-bold ring-2 ring-[var(--color-teal)]' : done ? 'text-[var(--color-slate)] line-through ring-black/10' : 'bg-white ring-black/15'}`}>
              <MathRenderer inline>{f[0]}</MathRenderer>
            </button>
          );
        })}
      </div>
      {!done && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" disabled={!on.length} onClick={check} className={`${btn} bg-[var(--color-teal)] text-white`}>זהו, סימנתי</button>
          <span role="status" className="text-sm text-[var(--color-coral-dark)]">{msg}</span>
        </div>
      )}
    </div>
  );
}

function Story({ story, onNext, last }) {
  const [stage, setStage] = useState(0);
  const [v, setV] = useState(emptyValue(story));
  const [state, setState] = useState('open');
  const solved = stage === 4;
  const check = (e) => {
    e.preventDefault();
    if (!isFilled(story, v)) return;
    if (isRight(story, v)) setStage(4);
    else setState('wrong');
  };
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[var(--color-sunshine)]/12 p-5 text-lg leading-relaxed text-[var(--color-ink)] sm:p-6"><MathRenderer>{story.text}</MathRenderer></div>
      <ol className="space-y-3">
        <Stage n={1} title="מה שואלים?" active={stage === 0} done={stage > 0}><Pick options={story.ask} done={stage > 0} onDone={() => setStage(1)} /></Stage>
        <Stage n={2} title="אילו נתונים צריך? סמנו את כולם" active={stage === 1} done={stage > 1}><Facts facts={story.facts} done={stage > 1} onDone={() => setStage(2)} /></Stage>
        <Stage n={3} title="מה עושים קודם?" active={stage === 2} done={stage > 2}><Pick options={story.first} done={stage > 2} onDone={() => setStage(3)} /></Stage>
        <Stage n={4} title="עכשיו פותרים" active={stage === 3} done={solved}>
          {solved ? (
            <div>
              <p className="mb-2 font-bold text-[var(--color-ink)]">התשובה: <MathRenderer inline>{answerText(story)}</MathRenderer></p>
              <StepList steps={story.steps} />
              <p className="mt-4 rounded-xl bg-white/70 px-4 py-3 text-[var(--color-ink)]"><span className="font-bold">האם זה הגיוני? </span><MathRenderer inline>{story.check}</MathRenderer></p>
            </div>
          ) : (
            <form onSubmit={check}>
              <div className="flex flex-wrap items-center gap-3">
                <AnswerField part={story} value={v} onChange={(x) => { setV(x); setState('open'); }} />
                <button type="submit" disabled={!isFilled(story, v)} className={`${btn} bg-[var(--color-teal)] text-white`}>בדיקה</button>
              </div>
              <p role="status" className="mt-2 min-h-5 text-sm text-[var(--color-coral-dark)]">{state === 'wrong' && 'עוד לא. האם ענית על מה ששאלו? בדקו שוב את החישוב.'}</p>
              {state === 'wrong' && <button type="button" onClick={() => setStage(4)} className="text-sm font-bold text-[var(--color-teal)] hover:underline">לראות את הפתרון</button>}
            </form>
          )}
        </Stage>
      </ol>
      {solved && <button type="button" onClick={onNext} className={`${btn} bg-[var(--color-teal)] text-white`}>{last ? 'לשאלה הראשונה שוב' : 'לשאלה הבאה ←'}</button>}
    </div>
  );
}

/** שאלות מילוליות, צעד אחר צעד. */
export default function StoryPage() {
  const { topicId } = useParams();
  const list = storiesFor(topicId);
  const [i, setI] = useState(0);
  if (!list.length) return <Navigate to="/" replace />;
  const go = (n) => {
    setI(n);
    window.scrollTo({ top: 0 });
  };
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6" dir="rtl">
      <header>
        <Link to={`/station/${topicId}`} className="text-sm text-[var(--color-teal)] hover:underline">← חזרה ל{getTopicById(topicId).title}</Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">שאלות מילוליות, צעד אחר צעד</h1>
        <nav aria-label="בחירת שאלה" className="mt-3 flex gap-2">
          {list.map((s, k) => <button key={s.id} type="button" onClick={() => go(k)} aria-current={k === i ? 'true' : undefined} aria-label={`שאלה ${k + 1}`} className={`h-11 w-11 rounded-full text-sm font-bold ${k === i ? 'bg-[var(--color-teal)] text-white' : 'bg-white ring-1 ring-black/15'}`}>{k + 1}</button>)}
        </nav>
      </header>
      <Story key={`${topicId}-${i}`} story={list[i]} last={i === list.length - 1} onNext={() => go((i + 1) % list.length)} />
    </div>
  );
}
