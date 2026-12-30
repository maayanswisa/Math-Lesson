/**
 * מסלול כיתה ה' לפי פריסה חודשית לכיתה ה' באתר משרד החינוך, מחוז מרכז (mathh.pdf).
 * המבנה זהה ל-g8.js. more — נושאים שהתחילו קודם וממשיכים ללמוד גם בחודש הזה.
 */
export const G5_MONTHS = [
  { id: 'sep', num: 9, name: 'ספטמבר', stations: [
    { id: 'g5-numbers-million', emoji: '🏙️' },
    { id: 'g5-mul-div-adv', emoji: '🚦', until: 'אוקטובר' },
    { id: 'g5-fractions-models', emoji: '🍕' },
    { id: 'g5-fractions-meaning', emoji: '🍪', until: 'אוקטובר', need: ['g5-fractions-models'] },
    { id: 'g5-angles-polygons', emoji: '📐', until: 'אוקטובר' },
  ] },
  { id: 'oct', num: 10, name: 'אוקטובר', stations: [
    { id: 'g5-fractions-compare', emoji: '⚖️', need: ['g5-fractions-meaning'] },
    { id: 'g5-primes', emoji: '🔐' },
  ] },
  { id: 'nov', num: 11, name: 'נובמבר', stations: [
    { id: 'g5-word-problems', emoji: '🕵️', need: ['g5-mul-div-adv'] },
    { id: 'g5-fractions-reduce-expand', emoji: '🪗', need: ['g5-fractions-models'] },
    { id: 'g5-fractions-add-sub', emoji: '➕', until: 'ינואר', need: ['g5-fractions-reduce-expand'] },
    { id: 'g5-quadrilaterals', emoji: '🪁', until: 'דצמבר', need: ['g5-angles-polygons'] },
  ] },
  { id: 'dec', num: 12, name: 'דצמבר', more: ['g5-fractions-add-sub', 'g5-quadrilaterals'], stations: [
    { id: 'g5-fractions-mul-whole', emoji: '✖️', need: ['g5-fractions-reduce-expand'] },
  ] },
  { id: 'jan', num: 1, name: 'ינואר', stations: [
    { id: 'g5-long-division', emoji: '➗', need: ['g5-mul-div-adv'] },
    { id: 'g5-decimals-intro', emoji: '🔟', until: 'פברואר', need: ['g5-fractions-meaning'] },
    { id: 'g5-triangle-height', emoji: '⛰️', need: ['g5-angles-polygons'] },
    { id: 'g5-parallelogram-height', emoji: '📏', need: ['g5-quadrilaterals'] },
  ] },
  { id: 'feb', num: 2, name: 'פברואר', stations: [
    { id: 'g5-data-frequency', emoji: '📊' },
    { id: 'g5-median-average', emoji: '🧮', until: 'יוני' },
    { id: 'g5-geometry', emoji: '🟩' },
    { id: 'g5-parallelogram-area', emoji: '✂️', until: 'אפריל', need: ['g5-parallelogram-height'] },
  ] },
  { id: 'mar', num: 3, name: 'מרץ', more: ['g5-median-average', 'g5-parallelogram-area', 'g5-decimals-intro'], stations: [
    { id: 'g5-triangle-area', emoji: '🔺', until: 'אפריל', need: ['g5-triangle-height', 'g5-parallelogram-area'] },
  ] },
  { id: 'apr', num: 4, name: 'אפריל', stations: [
    { id: 'g5-decimals-ops', emoji: '💰', until: 'יוני', need: ['g5-decimals-intro'] },
    { id: 'g5-patterns', emoji: '🔢' },
  ] },
  { id: 'may', num: 5, name: 'מאי', more: ['g5-long-division', 'g5-decimals-ops', 'g5-triangle-area'], stations: [
    { id: 'g5-tessellations', emoji: '🐝', until: 'יוני', need: ['g5-angles-polygons'] },
  ] },
  { id: 'jun', num: 6, name: 'יוני', more: ['g5-tessellations', 'g5-median-average'], stations: [
    { id: 'g5-percent-intro', emoji: '🏷️', need: ['g5-decimals-intro'] },
  ] },
];

/** נושאים שיש באתר ואינם מופיעים בפריסה, או מופיעים בה כהרחבה. */
export const G5_EXTRA_STATIONS = [
  { id: 'g5-solids', emoji: '🧊' },
  { id: 'g5-trapezoid', emoji: '🛹', need: ['g5-triangle-area'] },
  { id: 'g5-roman-numerals', emoji: '🏛️' },
];
