import { describe, expect, it } from 'vitest';
import { answerText, isFilled, isRight, kindOfPart } from '../lib/openAnswer.js';
import { findRtlIssues } from '../lib/rtlMath.js';
import { canType, checkTyped, parseAnswer } from '../lib/typed.js';
import { getTopicById } from './curriculum/index.js';
import { checkTopics, TRACKS } from './journey/index.js';
import { PROOFS } from './proofs/index.js';
import { G5_JOURNEY_QUESTIONS } from './questions/g5/index.js';
import { G8_JOURNEY_QUESTIONS } from './questions/g8/index.js';
import { WHYS } from './questions/whys.js';
import { SETS } from './sets/index.js';
import { STORIES } from './stories/index.js';

const ALL = [...G5_JOURNEY_QUESTIONS, ...G8_JOURNEY_QUESTIONS];
const balanced = (s) => (s.match(/(?<!\\)\$/g) || []).length % 2 === 0;
const clean = (t) => t.replace(/<div[\s\S]*?<\/div>/g, '').split('\n').filter(Boolean).map((l) => l.replace(/^\s*(?:[-*]|\d+\.)\s+/, ''));
const okText = (t) => {
  expect(balanced(t), t).toBe(true);
  for (const l of clean(t)) expect(findRtlIssues(l), l).toEqual([]);
};
/** מה שהתלמיד היה מקליד לתשובה הנכונה. */
const typeRight = (part) => {
  const k = kindOfPart(part);
  if (k === 'choice') return part.a;
  if (k === 'pair') return part.a.map(String);
  if (k === 'fraction') return { w: '', n: part.a.split('/')[0], d: part.a.split('/')[1] };
  return String(part.a);
};
const okPart = (part) => {
  expect(isFilled(part, typeRight(part))).toBe(true);
  expect(isRight(part, typeRight(part))).toBe(true);
  okText(answerText(part));
  if (part.o) expect(new Set(part.o).size).toBe(part.o.length);
};

describe('הסבר לפי הטעות', () => {
  it('כל מפתח הוא סוג שאלה קיים, והטקסטים תקינים', () => {
    const kinds = new Set(ALL.map((q) => q.kind));
    for (const [k, v] of Object.entries(WHYS)) {
      expect(kinds.has(k), k).toBe(true);
      for (const t of Object.values(v)) if (t) okText(t);
    }
  });
  it('אף הסבר לא מוצמד לתשובה הנכונה', () => {
    for (const q of ALL) expect(Object.keys(q.whys ?? {})).not.toContain(q.options[q.correct_index]);
  });
});

describe('כתיבת תשובה', () => {
  it('כל תשובה נכונה מתקבלת, וכל מסיח נדחה', () => {
    const typed = ALL.filter(canType);
    expect(typed.length).toBeGreaterThan(700);
    const raw = (o) => {
      const p = parseAnswer(o);
      return p && (p.form === 'fraction' ? `${p.n}/${p.d}` : String(p.value));
    };
    for (const q of typed) {
      expect(checkTyped(q, raw(q.options[0])).status, q.id).toBe('correct');
      for (const o of q.options.slice(1)) if (raw(o)) expect(checkTyped(q, raw(o)).status, `${q.id} ${o}`).toBe('wrong');
    }
  });
  it('מקבל את הדרכים הרגילות לכתוב מספר', () => {
    const q = { kind: 'x', options: ['$1{,}200$ ש"ח'], correct_index: 0 };
    for (const t of ['1200', '1,200', ' 1200 ', '1200 ש"ח']) expect(checkTyped(q, t).status, t).toBe('correct');
    const f = { kind: 'x', options: [String.raw`$1\frac{3}{4}$`], correct_index: 0 };
    for (const t of ['7/4', '1 3/4', '1.75', '14/8']) expect(checkTyped(f, t).status, t).toBe('correct');
    expect(checkTyped(f, 'אבג').status).toBe('unreadable');
    expect(checkTyped({ kind: 'red-reduce', options: [String.raw`$\frac{3}{5}$`], correct_index: 0 }, '6/10').status).toBe('form');
  });
});

it.each(SETS.map((s) => [s.id, s]))('%s: תשובות, ניקוד וטקסטים', (_id, set) => {
  if (set.kind === 'exam') {
    expect(set.questions.reduce((s, q) => s + q.pts, 0)).toBe(100);
    for (const q of set.questions) {
      expect(getTopicById(q.topicId)).not.toBeNull();
      okText(q.text);
      for (const p of q.parts) {
        okPart(p);
        [p.q, ...p.s, ...(p.o ?? [])].forEach(okText);
      }
    }
  } else {
    for (const q of set.questions) {
      okPart(q);
      [q.q, ...q.h, ...q.s].forEach(okText);
    }
  }
});

it.each(STORIES.map((s) => [s.id, s]))('%s: שאלה מילולית תקינה', (_id, s) => {
  expect(getTopicById(s.topicId)).not.toBeNull();
  okPart(s);
  expect(s.facts.some((f) => f[1])).toBe(true);
  for (const list of [s.ask, s.first]) expect(new Set(list).size).toBe(3);
  [s.text, ...s.ask, ...s.first, ...s.steps, s.check, ...s.facts.map((f) => f[0])].forEach(okText);
});

it.each(PROOFS.map((p) => [p.title, p]))('%s: אפשר להשלים את ההוכחה', (_t, p) => {
  expect(getTopicById(p.topicId)).not.toBeNull();
  p.lines.forEach((l, i) => l.after.forEach((k) => expect(k).toBeLessThan(i)));
  // השורה האחרונה היא מה שצריך להוכיח, והיא נשענת על כל האחרות
  expect(p.lines.at(-1).s).toBe(p.prove);
  const used = new Set(p.lines.flatMap((l) => l.after));
  expect(used.size).toBe(p.lines.length - 1);
  [p.title, p.idea, ...p.given, p.prove, ...p.lines.flatMap((l) => [l.s, l.r])].forEach(okText);
});

describe.each(Object.values(TRACKS))('בדיקה "איפה אני עומד" — $name', (track) => {
  it('לכל חודש יש נושאים אמיתיים שנלמדו לפניו', () => {
    track.months.forEach((mo, i) => {
      const ids = checkTopics(track, mo.id);
      expect(ids.length).toBeGreaterThanOrEqual(4);
      ids.forEach((id) => expect(getTopicById(id), id).not.toBeNull());
      const later = track.months.slice(i).flatMap((x) => x.stations.map((s) => s.id));
      if (i) ids.forEach((id) => expect(later).not.toContain(id));
    });
    for (let n = 1; n <= 12; n += 1) expect(checkTopics(track, 'now', n).length).toBeGreaterThan(1);
  });
});
