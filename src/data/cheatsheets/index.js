/**
 * דפי עזר מסכמים לפי נושא (מזהה הנושא בתוכנית הלימודים).
 * התוכן נטען רק כשנכנסים לדף.
 */
const more8 = (id) => import('./g8-more.js').then((x) => ({ default: x.SHEETS[id] }));

const sheets5 = (id) => import('./g5-sheets.js').then((x) => ({ default: x.SHEETS[id] }));

const LOADERS = {
  // כיתה ה'
  'g5-numbers-million': () => sheets5('g5-numbers-million'),
  'g5-mul-div-adv': () => sheets5('g5-mul-div-adv'),
  'g5-fractions-models': () => sheets5('g5-fractions-models'),
  'g5-fractions-meaning': () => sheets5('g5-fractions-meaning'),
  'g5-angles-polygons': () => sheets5('g5-angles-polygons'),
  'g5-fractions-compare': () => sheets5('g5-fractions-compare'),
  'g5-primes': () => sheets5('g5-primes'),
  'g5-word-problems': () => sheets5('g5-word-problems'),
  'g5-fractions-reduce-expand': () => sheets5('g5-fractions-reduce-expand'),
  'g5-fractions-add-sub': () => sheets5('g5-fractions-add-sub'),
  'g5-quadrilaterals': () => sheets5('g5-quadrilaterals'),
  'g5-fractions-mul-whole': () => sheets5('g5-fractions-mul-whole'),
  'g5-long-division': () => sheets5('g5-long-division'),
  'g5-decimals-intro': () => sheets5('g5-decimals-intro'),
  'g5-triangle-height': () => sheets5('g5-triangle-height'),
  'g5-parallelogram-height': () => sheets5('g5-parallelogram-height'),
  'g5-data-frequency': () => sheets5('g5-data-frequency'),
  'g5-median-average': () => sheets5('g5-median-average'),
  'g5-geometry': () => sheets5('g5-geometry'),
  'g5-parallelogram-area': () => sheets5('g5-parallelogram-area'),
  'g5-triangle-area': () => sheets5('g5-triangle-area'),
  'g5-decimals-ops': () => sheets5('g5-decimals-ops'),
  'g5-patterns': () => sheets5('g5-patterns'),
  'g5-tessellations': () => sheets5('g5-tessellations'),
  'g5-percent-intro': () => sheets5('g5-percent-intro'),
  'g5-solids': () => sheets5('g5-solids'),
  'g5-trapezoid': () => sheets5('g5-trapezoid'),
  'g5-roman-numerals': () => sheets5('g5-roman-numerals'),
  // כיתה ח' — אלגברה
  'g8-parallel-angles': () => more8('g8-parallel-angles'),
  'g8-frequency': () => more8('g8-frequency'),
  'g8-transformations': () => more8('g8-transformations'),
  'g8-functions-intro': () => more8('g8-functions-intro'),
  'g8-rate-of-change': () => more8('g8-rate-of-change'),
  'g8-equations': () => more8('g8-equations'),
  'g8-data-models': () => more8('g8-data-models'),
  'g8-triangle-sides': () => more8('g8-triangle-sides'),
  'g8-probability': () => more8('g8-probability'),
  'g8-system-word-problems': () => more8('g8-system-word-problems'),
  'g8-linear-fn': () => import('./g8-linear-fn.js'),
  'g8-linear-eq-of-line': () => import('./g8-linear-eq-of-line.js'),
  'g8-linear-inequalities': () => import('./g8-linear-inequalities.js'),
  'g8-word-problems': () => import('./g8-word-problems.js'),
  'g8-equations-system': () => import('./g8-equations-system.js'),
  'g8-system-solutions': () => import('./g8-system-solutions.js'),
  'g8-algebra-technique': () => import('./g8-algebra-technique.js'),
  'g8-factoring': () => import('./g8-factoring.js'),
  // כיתה ח' — תחום מספרי
  'g8-ratio-proportion-scale': () => import('./g8-ratio-proportion-scale.js'),
  'g8-percent': () => import('./g8-percent.js'),
  'g8-stats-prob': () => import('./g8-stats-prob.js'),
  'g8-irrational-numbers': () => import('./g8-irrational-numbers.js'),
  // כיתה ח' — גאומטריה
  'g8-congruence': () => import('./g8-congruence.js'),
  'g8-triangle-median-isosceles': () => import('./g8-triangle-median-isosceles.js'),
  'g8-exterior-angle': () => import('./g8-exterior-angle.js'),
  'g8-similarity': () => import('./g8-similarity.js'),
  'g8-pythagoras': () => import('./g8-pythagoras.js'),
  'g8-pythagoras-3d': () => import('./g8-pythagoras-3d.js'),
  'g8-circle': () => import('./g8-circle.js'),
  'g8-cylinder-cone': () => import('./g8-cylinder-cone.js'),

  // כיתה ט' — אלגברה ופונקציות
  'g9r-powers': () => import('./g9r-powers.js'),
  'g9r-factor-expand': () => import('./g9r-factor-expand.js'),
  'g9r-algebraic-fractions': () => import('./g9r-algebraic-fractions.js'),
  'g9r-quad-eq': () => import('./g9r-quad-eq.js'),
  'g9r-inequalities': () => import('./g9r-inequalities.js'),
  'g9r-quadratic-fn': () => import('./g9r-quadratic-fn.js'),
  'g9r-quadratic-factored-form': () => import('./g9r-quadratic-factored-form.js'),
  // כיתה ט' — גאומטריה
  'g9r-geometry': () => import('./g9r-geometry.js'),
  'g9r-parallel-trapezoid': () => import('./g9r-parallel-trapezoid.js'),
  'g9r-parallelogram-proofs': () => import('./g9r-parallelogram-proofs.js'),
  'g9r-rectangle-proofs': () => import('./g9r-rectangle-proofs.js'),
  'g9r-rhombus-square': () => import('./g9r-rhombus-square.js'),
  'g9r-kite-isosceles': () => import('./g9r-kite-isosceles.js'),
  'g9r-triangle-inequality': () => import('./g9r-triangle-inequality.js'),
  'g9r-constructions': () => import('./g9r-constructions.js'),
  'g9r-proof-by-contradiction': () => import('./g9r-proof-by-contradiction.js'),
  'g9r-circle-chords': () => import('./g9r-circle-chords.js'),
  'g9r-circle-inscribed-tangent': () => import('./g9r-circle-inscribed-tangent.js'),
  'g9r-solid-prism-pyramid': () => import('./g9r-solid-prism-pyramid.js'),
  'g9r-solid-cylinder-cone': () => import('./g9r-solid-cylinder-cone.js'),
  // כיתה ט' — הסתברות
  'g9r-probability': () => import('./g9r-probability.js'),
  'g9r-probability-tree': () => import('./g9r-probability-tree.js'),
  // כיתה ט' — מסלול מצומצם
  'g9x-linear': () => import('./g9x-linear.js'),
  'g9x-quadratic': () => import('./g9x-quadratic.js'),
  'g9x-equations': () => import('./g9x-equations.js'),
  'g9x-geo': () => import('./g9x-geo.js'),
  'g9x-percent-prob': () => import('./g9x-percent-prob.js'),

  // י"א 4 יח"ל — חשבון דיפרנציאלי ואינטגרלי
  'g11-u4-precalc-rational': () => import('./g11-u4-precalc-rational.js'),
  'g11-u4-rational-transform': () => import('./g11-u4-rational-transform.js'),
  'g11-u4-rational-root': () => import('./g11-u4-rational-root.js'),
  'g11-u4-rational-params': () => import('./g11-u4-rational-params.js'),
  'g11-u4-derivative-graph': () => import('./g11-u4-derivative-graph.js'),
  'g11-u4-root-equations': () => import('./g11-u4-root-equations.js'),
  'g11-u4-function-investigation': () => import('./g11-u4-function-investigation.js'),
  'g11-u4-absolute-extrema': () => import('./g11-u4-absolute-extrema.js'),
  'g11-u4-extremum-3d': () => import('./g11-u4-extremum-3d.js'),
  'g11-u4-extremum-applied': () => import('./g11-u4-extremum-applied.js'),
  'g11-u4-extremum-geometry': () => import('./g11-u4-extremum-geometry.js'),
  'g11-u4-extremum-space': () => import('./g11-u4-extremum-space.js'),
  'g11-u4-integral': () => import('./g11-u4-integral.js'),
  'g11-u4-integral-functions': () => import('./g11-u4-integral-functions.js'),
  'g11-u4-areas': () => import('./g11-u4-areas.js'),
  'g11-u4-analysis-review': () => import('./g11-u4-analysis-review.js'),
  // גאומטריה וטריגונומטריה
  'g11-u4-plane-circle': () => import('./g11-u4-plane-circle.js'),
  'g11-u4-circle-tangents': () => import('./g11-u4-circle-tangents.js'),
  'g11-u4-trig-sine': () => import('./g11-u4-trig-sine.js'),
  'g11-u4-analytic-circle': () => import('./g11-u4-analytic-circle.js'),
  'g11-u4-geometry-review': () => import('./g11-u4-geometry-review.js'),
  // סטטיסטיקה והסתברות
  'g11-u4-normal-dist': () => import('./g11-u4-normal-dist.js'),
  'g11-u4-correlation-regression': () => import('./g11-u4-correlation-regression.js'),
  'g11-u4-normal-regression': () => import('./g11-u4-normal-regression.js'),
};

export const CHEATSHEET_TOPIC_IDS = Object.keys(LOADERS);

export const hasCheatSheet = (topicId) => topicId in LOADERS;

export async function loadCheatSheet(topicId) {
  const load = LOADERS[topicId];
  return load ? (await load()).default : null;
}
