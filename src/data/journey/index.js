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

export const getTrack = (grade) => TRACKS[grade] ?? null;
export const trackOf = (topicId) => Object.values(TRACKS).find((t) => t.stations.some((s) => s.id === topicId)) ?? null;
export const getStation = (topicId) => trackOf(topicId)?.stations.find((s) => s.id === topicId) ?? null;

/** הנושא הקודם והבא במסלול. */
export function neighbours(topicId) {
  const all = trackOf(topicId)?.stations ?? [];
  const i = all.findIndex((s) => s.id === topicId);
  return { prev: all[i - 1] ?? null, next: i >= 0 ? all[i + 1] ?? null : null };
}
