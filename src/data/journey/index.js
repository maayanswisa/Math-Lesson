import { G5_EXTRA_STATIONS, G5_MONTHS } from './g5.js';
import { G8_EXTRA, G8_MONTHS } from './g8.js';

const track = (o) => ({ ...o, stations: [...o.months.flatMap((mo) => mo.stations.map((s) => ({ ...s, month: mo }))), ...o.extra] });

/** הכיתות שמסודרות כמסלול חודשי. */
export const TRACKS = {
  5: track({
    grade: 5,
    name: "כיתה ה'",
    months: G5_MONTHS,
    extra: G5_EXTRA_STATIONS,
    extraTitle: 'עוד נושאים להעשרה',
    source: { url: 'https://meyda.education.gov.il/files/Merkaz/Mathematics/prisot/mathh.pdf', label: 'פריסה חודשית לכיתה ה\' באתר משרד החינוך (מחוז מרכז)' },
  }),
  8: track({
    grade: 8,
    name: "כיתה ח'",
    months: G8_MONTHS,
    extra: G8_EXTRA,
    extraTitle: "העשרה והכנה לכיתה ט'",
    formulas: true,
    source: { url: 'https://meyda.education.gov.il/files/Pop/0files/matmatika/Chativat-Beynayim/tashpaz/prisa_8.pdf', label: 'פריסת ההוראה של משרד החינוך לתשפ"ז' },
  }),
};

/** מה צריך לדעת לפני ספטמבר — נושאים מהשנה הקודמת. */
const BEFORE = {
  5: ['g4-large-numbers', 'g4-order-of-operations', 'g4-div-remainder', 'g4-fractions-meaning', 'g4-fractions-compare-numberline', 'g4-quadrilaterals'],
  8: ['g7-signed', 'g7-signed-mul-div', 'g7-combine-distribute', 'g7-equations', 'g7-coordinates', 'g7-angle-relationships'],
};

/**
 * על מה שואלים בבדיקה "איפה אני עומד?".
 * month — מזהה חודש: הנושאים שצריך לדעת לפניו (מה שנדרש בחודש, ואחריו מה שלמדו לאחרונה).
 * 'now' — כל מה שנלמד עד החודש הנוכחי (monthNum), עם העדפה לנושאים האחרונים.
 */
export function checkTopics(track, month, monthNum = new Date().getMonth() + 1) {
  if (month === 'now') {
    const at = track.months.findIndex((mo) => mo.num === monthNum);
    const done = track.months.slice(0, at < 0 ? track.months.length : at + 1).flatMap((mo) => mo.stations.map((s) => s.id));
    return done.length < 4 ? [...BEFORE[track.grade].slice(-4), ...done] : done.slice(-12);
  }
  const i = track.months.findIndex((mo) => mo.id === month);
  if (i < 0) return [];
  if (i === 0) return BEFORE[track.grade];
  const before = track.months.slice(0, i).reverse().flatMap((mo) => mo.stations.map((s) => s.id));
  const needed = track.months[i].stations.flatMap((s) => s.need ?? []).filter((id) => before.includes(id));
  return [...new Set([...needed, ...before, ...BEFORE[track.grade]])].slice(0, 6);
}

export const getTrack = (grade) => TRACKS[grade] ?? null;
export const trackOf = (topicId) => Object.values(TRACKS).find((t) => t.stations.some((s) => s.id === topicId)) ?? null;
export const getStation = (topicId) => trackOf(topicId)?.stations.find((s) => s.id === topicId) ?? null;

/** הנושא הקודם והבא במסלול. */
export function neighbours(topicId) {
  const all = trackOf(topicId)?.stations ?? [];
  const i = all.findIndex((s) => s.id === topicId);
  return { prev: all[i - 1] ?? null, next: i >= 0 ? all[i + 1] ?? null : null };
}
