import { getAllQuestionsForTopic } from '../data/questions/index.js';
import { canType } from './typed.js';

/** סוג השאלה: לשאלות חדשות יש kind; בישנות — הטקסט בלי המספרים. */
export const kindOf = (q) => q.kind ?? `${q.topic_id}:${q.question_text.replace(/\$[^$]*\$/g, '').replace(/[\d\s.,?]/g, '').slice(0, 40)}`;

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * בוחר count שאלות כך שכל סוג יופיע פעם אחת לפני שסוג כלשהו חוזר.
 * בתוך כל סוג — קודם שאלות שעוד לא נענו במכשיר הזה. התוצאה מסודרת מהקל לקשה.
 */
export function pickVaried(pool, count, seen = {}) {
  const groups = new Map();
  for (const q of shuffle(pool)) {
    const k = kindOf(q);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(q);
  }
  const at = (q) => seen[q.id] || 0;
  const queues = shuffle([...groups.values()]).map((g) => g.sort((a, b) => at(a) - at(b)));
  queues.sort((a, b) => at(a[0]) - at(b[0]));
  const out = [];
  for (let round = 0; out.length < count && queues.some((g) => g.length > round); round += 1) {
    for (const g of queues) if (g.length > round && out.length < count) out.push(g[round]);
  }
  return out.sort((a, b) => a.difficulty - b.difficulty);
}

export const LEVELS = {
  basic: { id: 'basic', title: 'תרגול בסיסי', blurb: 'להתחיל בקל ולבנות ביטחון', emoji: '🌱', test: (q) => q.difficulty <= 2 },
  advanced: { id: 'advanced', title: 'תרגול מתקדם', blurb: 'שאלות כמו במבחן', emoji: '💪', test: (q) => q.difficulty >= 3 },
  mix: { id: 'mix', title: 'הכול מעורבב', blurb: 'בדיקה: האם הנושא באמת יושב?', emoji: '🎯', test: () => true },
  write: { id: 'write', title: 'כותבים לבד', blurb: 'בלי אפשרויות לבחור מהן, כמו במבחן', emoji: '✍️', test: canType },
};

const MIN_POOL = 10;
const MIN_WRITE = 8;

/** הרמות שיש להן מספיק שאלות בנושא. */
export const levelsFor = (all) => Object.values(LEVELS).filter((l) => l.id !== 'write' || all.filter(canType).length >= MIN_WRITE);

/** מאגר השאלות של נושא ברמה מסוימת. אם אין מספיק, משלימים מהרמה הקרובה. */
export function levelPool(all, level) {
  if (level === 'write') return all.filter(canType).map((q) => ({ ...q, type: 'typed' }));
  const inLevel = all.filter(LEVELS[level].test);
  if (inLevel.length >= MIN_POOL) return inLevel;
  const rest = all.filter((q) => !LEVELS[level].test(q)).sort((a, b) => (level === 'basic' ? a.difficulty - b.difficulty : b.difficulty - a.difficulty));
  return [...inLevel, ...rest.slice(0, MIN_POOL - inLevel.length)];
}

/** חזרה על כמה נושאים: מספר שווה של שאלות מכל נושא. */
export async function buildReview(topicIds, count, seen) {
  const pools = await Promise.all(topicIds.map(getAllQuestionsForTopic));
  const per = Math.max(1, Math.ceil(count / topicIds.length));
  const picked = pools.map((p) => pickVaried(p, per, seen));
  const out = [];
  for (let i = 0; i < per; i += 1) for (const list of shuffle(picked)) if (list[i] && out.length < count) out.push(list[i]);
  return out;
}

/** בדיקה קצרה: per שאלות מכל נושא — אחת קלה ואחת מאתגרת יותר. מסודר לפי הנושאים. */
export async function buildCheck(topicIds, per, seen) {
  const pools = await Promise.all(topicIds.map(getAllQuestionsForTopic));
  return pools.flatMap((all) => {
    if (per === 1) return pickVaried(all.filter((q) => q.difficulty === 2 || q.difficulty === 3), 1, seen).concat(pickVaried(all, 1, seen)).slice(0, 1);
    const easy = pickVaried(all.filter((q) => q.difficulty <= 2), 1, seen);
    const hard = pickVaried(all.filter((q) => q.difficulty >= 3 && !easy.includes(q)), 1, seen);
    const out = [...easy, ...hard];
    return out.length === 2 ? out : [...out, ...pickVaried(all.filter((q) => !out.includes(q)), 2 - out.length, seen)];
  });
}

/** דוגמאות פתורות: שאלה אחת מכל סוג, מהקל לקשה. */
export function workedExamples(all, max = 8) {
  const last = new Map();
  for (const q of all) if (q.kind && q.steps?.length) last.set(q.kind, q);
  return [...last.values()].sort((a, b) => a.difficulty - b.difficulty).slice(0, max);
}
