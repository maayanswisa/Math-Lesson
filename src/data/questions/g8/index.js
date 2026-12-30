import { PART1 } from './part1.js';
import { PART2 } from './part2.js';

const ALL = [...PART1, ...PART2];
/** שאלות התרגול של מסלול כיתה ח', והרמזים והפתרונות שלהן. */
export const G8_JOURNEY_QUESTIONS = ALL.flatMap((t) => t.questions);
export const G8_JOURNEY_SOLUTIONS = Object.assign({}, ...ALL.map((t) => t.solutions));
