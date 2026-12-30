import { describe, expect, it } from 'vitest';
import { SCENES } from '../../components/journey/index.js';
import { kindOf, levelPool, pickVaried, workedExamples } from '../../lib/practice.js';
import { hasCheatSheet } from '../cheatsheets/index.js';
import { getAllTopicsForGrade, getTopicById } from '../curriculum/index.js';
import { hasLesson, loadLesson } from '../lessons/index.js';
import { G5_JOURNEY_QUESTIONS } from '../questions/g5/index.js';
import { G8_JOURNEY_QUESTIONS } from '../questions/g8/index.js';
import { getAllQuestionsForTopic } from '../questions/index.js';
import { TRACKS } from './index.js';

/** הערך של תשובה, כדי לתפוס שתי תשובות שונות בכתיב ושוות בערך. */
const value = (o) => {
  const f = o.replaceAll('{,}', '').match(/^\$(\d*)\\d?frac\{(\d+)\}\{(\d+)\}\$(.*)$/);
  return f ? `${Number(f[1] || 0) + f[2] / f[3]}|${f[4]}` : o;
};

describe.each(Object.values(TRACKS))('מסלול $name', (track) => {
  it('כל נושא של הכיתה מופיע פעם אחת, וכל מה שכדאי לדעת קודם מופיע לפניו', () => {
    const ids = track.stations.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(getAllTopicsForGrade(track.grade).map((t) => t.id).sort());
    track.stations.forEach((s, i) => (s.need ?? []).forEach((n) => expect(ids.indexOf(n), `${s.id} ← ${n}`).toBeLessThan(i)));
    // "ממשיכים החודש" — רק נושאים שכבר התחילו
    track.months.forEach((mo, i) => (mo.more ?? []).forEach((id) => expect(track.months.slice(0, i).some((x) => x.stations.some((s) => s.id === id)), id).toBe(true)));
  });

  it.each(track.stations.map((s) => s.id))('%s: הנפשה, הסבר, דוגמאות ומספיק תרגול מגוון', async (id) => {
    expect(getTopicById(id)).not.toBeNull();
    expect(SCENES[id].steps.length).toBeGreaterThanOrEqual(3);
    expect(hasLesson(id)).toBe(true);
    const { sections } = await loadLesson(id);
    expect(new Set(sections.map((s) => s.id)).size).toBe(sections.length);
    if (track.grade === 8) expect(hasCheatSheet(id)).toBe(true);
    const all = await getAllQuestionsForTopic(id);
    expect(all.length).toBeGreaterThanOrEqual(15);
    for (const level of ['basic', 'advanced', 'mix']) {
      const round = pickVaried(levelPool(all, level), 10);
      expect(round.length).toBe(10);
      expect(new Set(round.map((q) => q.id)).size).toBe(10);
    }
    // אף סוג לא חוזר לפני שכל הסוגים הופיעו
    const kinds = new Set(all.map(kindOf)).size;
    expect(new Set(pickVaried(all, 10).map(kindOf)).size).toBe(Math.min(10, kinds));
    const ex = workedExamples(all);
    if (track.grade === 5 || track.stations.find((s) => s.id === id).month) expect(ex.length).toBeGreaterThan(0);
    for (const q of ex) expect(q.steps.length).toBeGreaterThan(0);
  });
});

it.each([...G5_JOURNEY_QUESTIONS, ...G8_JOURNEY_QUESTIONS].map((q) => [q.id, q]))('%s: ארבע תשובות שונות', (id, q) => {
  expect(new Set(q.options).size).toBe(4);
  // ב"איזה שבר לא שווה ל…" שלוש התשובות האחרות שוות זו לזו בכוונה
  if (!id.includes('-red-equal-')) expect(new Set(q.options.map(value)).size).toBe(4);
});
