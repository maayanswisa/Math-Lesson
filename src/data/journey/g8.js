/**
 * מסלול כיתה ח' לפי פריסת ההוראה של משרד החינוך לתשפ"ז (prisa_8.pdf).
 * כל נושא מופיע בחודש שבו מתחילים ללמד אותו; until — אם ההוראה נמשכת לחודש נוסף.
 * need — מה כדאי לדעת לפני (מזהי נושאים), כדי שתלמיד שמתחיל לבד יידע מאיפה.
 */
export const G8_MONTHS = [
  { id: 'sep', num: 9, name: 'ספטמבר', stations: [
    { id: 'g8-ratio-proportion-scale', emoji: '⚖️', until: 'אוקטובר' },
    { id: 'g8-parallel-angles', emoji: '🛤️' },
  ] },
  { id: 'oct', num: 10, name: 'אוקטובר', stations: [
    { id: 'g8-percent', emoji: '💯', need: ['g8-ratio-proportion-scale'] },
    { id: 'g8-pythagoras', emoji: '📐' },
    { id: 'g8-circle', emoji: '⭕' },
    { id: 'g8-cylinder-cone', emoji: '🥫', until: 'נובמבר', need: ['g8-circle'] },
  ] },
  { id: 'nov', num: 11, name: 'נובמבר', stations: [
    { id: 'g8-frequency', emoji: '📊', need: ['g8-percent'] },
    { id: 'g8-transformations', emoji: '🔄' },
    { id: 'g8-functions-intro', emoji: '⚙️' },
  ] },
  { id: 'dec', num: 12, name: 'דצמבר', stations: [
    { id: 'g8-rate-of-change', emoji: '⛰️', need: ['g8-functions-intro'] },
    { id: 'g8-linear-fn', emoji: '📈', need: ['g8-rate-of-change'] },
    { id: 'g8-linear-eq-of-line', emoji: '✏️', need: ['g8-linear-fn'] },
    { id: 'g8-equations', emoji: '🟰', until: 'ינואר' },
    { id: 'g8-stats-prob', emoji: '🎯', until: 'ינואר', need: ['g8-frequency'] },
  ] },
  { id: 'jan', num: 1, name: 'ינואר', stations: [
    { id: 'g8-word-problems', emoji: '📖', until: 'פברואר', need: ['g8-equations'] },
    { id: 'g8-data-models', emoji: '🔮', need: ['g8-rate-of-change', 'g8-stats-prob'] },
    { id: 'g8-congruence', emoji: '👯', until: 'פברואר', need: ['g8-transformations'] },
  ] },
  { id: 'feb', num: 2, name: 'פברואר', stations: [
    { id: 'g8-triangle-sides', emoji: '🔺' },
    { id: 'g8-equations-system', emoji: '✖️', until: 'מאי', need: ['g8-equations', 'g8-linear-fn'] },
  ] },
  { id: 'mar', num: 3, name: 'מרץ', stations: [
    { id: 'g8-exterior-angle', emoji: '↗️' },
    { id: 'g8-triangle-median-isosceles', emoji: '⛺', need: ['g8-congruence', 'g8-triangle-sides'] },
    { id: 'g8-similarity', emoji: '🔍', until: 'אפריל', need: ['g8-ratio-proportion-scale'] },
    { id: 'g8-probability', emoji: '🎲', need: ['g8-frequency'] },
  ] },
  { id: 'apr', num: 4, name: 'אפריל', stations: [
    { id: 'g8-system-solutions', emoji: '♾️', need: ['g8-equations-system'] },
  ] },
  { id: 'may', num: 5, name: 'מאי', stations: [
    { id: 'g8-pythagoras-3d', emoji: '📦', until: 'יוני', need: ['g8-pythagoras'] },
    { id: 'g8-linear-inequalities', emoji: '↔️', need: ['g8-equations', 'g8-linear-fn'] },
    { id: 'g8-system-word-problems', emoji: '🧩', need: ['g8-equations-system', 'g8-word-problems'] },
  ] },
  { id: 'jun', num: 6, name: 'יוני', stations: [] },
];

/** נושאים שיש באתר ואינם מופיעים בסיכום הפריסה — העשרה והכנה לכיתה ט'. */
export const G8_EXTRA = [
  { id: 'g8-irrational-numbers', emoji: '√' },
  { id: 'g8-algebra-technique', emoji: '🧰' },
  { id: 'g8-factoring', emoji: '✂️' },
];

export const G8_STATIONS = [...G8_MONTHS.flatMap((mo) => mo.stations.map((s) => ({ ...s, month: mo }))), ...G8_EXTRA];

export const getStation = (topicId) => G8_STATIONS.find((s) => s.id === topicId) ?? null;

/** הנושא הקודם והבא במסלול. */
export function neighbours(topicId) {
  const i = G8_STATIONS.findIndex((s) => s.id === topicId);
  return { prev: G8_STATIONS[i - 1] ?? null, next: i >= 0 ? G8_STATIONS[i + 1] ?? null : null };
}
