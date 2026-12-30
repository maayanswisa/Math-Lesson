import { describe, expect, it } from 'vitest';
import { SCENES } from '../../components/journey/scenes.jsx';
import { kindOf, levelPool, pickVaried, workedExamples } from '../../lib/practice.js';
import { hasCheatSheet } from '../cheatsheets/index.js';
import { getAllTopicsForGrade, getTopicById } from '../curriculum/index.js';
import { hasLesson } from '../lessons/index.js';
import { G8_JOURNEY_QUESTIONS } from '../questions/g8/index.js';
import { getAllQuestionsForTopic } from '../questions/index.js';
import { G8_STATIONS } from './g8.js';

describe("מסלול כיתה ח'", () => {
  it('כל נושא של הכיתה מופיע פעם אחת, וכל מה שכדאי לדעת קודם מופיע לפניו', () => {
    const ids = G8_STATIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(getAllTopicsForGrade(8).map((t) => t.id).sort());
    G8_STATIONS.forEach((s, i) => (s.need ?? []).forEach((n) => expect(ids.indexOf(n), `${s.id} ← ${n}`).toBeLessThan(i)));
  });

  it.each(G8_STATIONS.map((s) => s.id))('%s: הנפשה, הסבר, דף עזר ומספיק תרגול מגוון', async (id) => {
    expect(getTopicById(id)).not.toBeNull();
    expect(SCENES[id].steps.length).toBeGreaterThanOrEqual(3);
    expect(hasLesson(id) && hasCheatSheet(id)).toBe(true);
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
  });

  it('דוגמאות פתורות כוללות צעדים', async () => {
    const ex = workedExamples(await getAllQuestionsForTopic('g8-percent'));
    expect(ex.length).toBeGreaterThanOrEqual(5);
    for (const q of ex) expect(q.steps.length).toBeGreaterThan(0);
  });

  it.each(G8_JOURNEY_QUESTIONS.map((q) => [q.id, q]))('%s: ארבע תשובות שונות', (_id, q) => {
    expect(new Set(q.options).size).toBe(4);
  });
});
