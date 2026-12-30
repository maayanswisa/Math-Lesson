/**
 * בונה שאלות מתבניות (כיתות ה' וח'): כל תבנית (kind) היא סוג שאלה, עם כמה סטים של מספרים.
 * התשובה מחושבת מהמספרים, ולכן השאלה, התשובה והפתרון תמיד תואמים.
 *
 * k(kind, difficulty, params, fn) — fn מחזירה { q, a, w, h, s, u }:
 *   q שאלה · a תשובה (מספר או טקסט) · w מסיחים · h רמז · s צעדי פתרון · u יחידה
 */
import { WHYS } from '../whys.js';

export const m = String.raw;

export const num = (n) => {
  const r = Math.round(n * 1e4) / 1e4;
  const [int, dec] = String(Math.abs(r)).split('.');
  const grouped = int.length > 3 ? int.replace(/\B(?=(\d{3})+$)/g, '{,}') : int;
  return `${r < 0 ? '-' : ''}${grouped}${dec ? `.${dec}` : ''}`;
};
const show = (v, u) => (typeof v === 'number' ? `$${num(v)}$${u ? (u === '%' || u === '°' ? '' : ` ${u}`) : ''}` : v);
const ONE = { שעות: 'שעה אחת', ימים: 'יום אחד', כוסות: 'כוס אחת', ילדים: 'ילד אחד', שקיות: 'שקית אחת' };
const withUnit = (v, u) => {
  if (typeof v !== 'number') return v;
  if (v === 1 && ONE[u]) return ONE[u];
  if (u === '%') return `$${num(v)}\\%$`;
  if (u === '°') return `$${num(v)}°$`;
  return show(v, u);
};

/** "3x - 2" בלי "1x" ובלי "+ -2". */
export const lin = (a, b, v = 'x') => {
  const ax = a === 0 ? '' : a === 1 ? v : a === -1 ? `-${v}` : `${num(a)}${v}`;
  if (!ax) return num(b);
  return b === 0 ? ax : `${ax}${b > 0 ? '+' : '-'}${num(Math.abs(b))}`;
};
export const sgn = (b) => (b < 0 ? `(${num(b)})` : num(b));
export const pt = (x, y) => `$(${num(x)},${num(y)})$`;
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const frac = (a, b) => {
  const g = gcd(a, b);
  return b / g === 1 ? `$${a / g}$` : m`$\frac{${a / g}}{${b / g}}$`;
};

const TD = "style='padding:4px 12px;border:1px solid #cdd6e0'";
/** טבלה: כל שורה היא [כותרת, ...ערכים]. */
export const table = (...rows) =>
  `\n\n<div class='diagram-box'><table dir='rtl' style='border-collapse:collapse;text-align:center;margin:auto'>${rows
    .map((r) => `<tr>${r.map((c, i) => `<td ${TD}>${i ? c : `<b>${c}</b>`}</td>`).join('')}</tr>`)
    .join('')}</table></div>`;
/** טבלת x/y משמאל לימין. */
export const xy = (xs, ys) => table(['x', ...xs], ['y', ...ys]).replace("dir='rtl'", "dir='ltr'").replace(/>-/g, '>−');

/** גרף קווי של נקודות [[x,y],...]. */
export const plot = (pts, { xs = 1, ys = 1, xl = 'x', yl = 'y' } = {}) => {
  const X = Math.max(...pts.map((p) => p[0]));
  const Y = Math.max(...pts.map((p) => p[1])) + ys;
  const px = (x) => 40 + (x / X) * 230;
  const py = (y) => 160 - (y / Y) * 135;
  let g = '';
  for (let x = 0; x <= X; x += xs) g += `<line x1='${px(x)}' y1='25' x2='${px(x)}' y2='160' stroke='#dfe5ec'/><text x='${px(x)}' y='175' font-size='11' text-anchor='middle' fill='#1a2b3c'>${x}</text>`;
  for (let y = 0; y <= Y; y += ys) g += `<line x1='40' y1='${py(y)}' x2='270' y2='${py(y)}' stroke='#dfe5ec'/><text x='34' y='${py(y) + 4}' font-size='11' text-anchor='end' fill='#1a2b3c'>${y}</text>`;
  return `\n\n<div class='diagram-box'><svg viewBox='0 0 300 200' width='320' xmlns='http://www.w3.org/2000/svg' style='direction:ltr'>${g}<line x1='40' y1='160' x2='275' y2='160' stroke='#1a2b3c' stroke-width='1.5'/><line x1='40' y1='160' x2='40' y2='20' stroke='#1a2b3c' stroke-width='1.5'/><polyline points='${pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')}' fill='none' stroke='#0d6e6e' stroke-width='3'/>${pts.map((p) => `<circle cx='${px(p[0])}' cy='${py(p[1])}' r='4' fill='#c45c48'/>`).join('')}<text x='155' y='194' font-size='12' text-anchor='middle' font-weight='700' fill='#0a5555'>${xl}</text><text x='44' y='14' font-size='12' font-weight='700' fill='#0a5555'>${yl}</text></svg></div>`;
};

/** שני ישרים מקבילים וחותך. labels: { pbl, pbr, par, qar, qal } — מיקומי הזוויות. */
export const parallels = (labels) => {
  const at = { par: [214, 38], pbl: [146, 66], pbr: [196, 68], qar: [154, 108], qal: [96, 108] };
  return `\n\n<div class='diagram-box'><svg viewBox='0 0 300 160' width='300' xmlns='http://www.w3.org/2000/svg' style='direction:ltr'><line x1='30' y1='48' x2='270' y2='48' stroke='#0d6e6e' stroke-width='2.5'/><line x1='30' y1='118' x2='270' y2='118' stroke='#0d6e6e' stroke-width='2.5'/><line x1='95' y1='153' x2='213' y2='8' stroke='#1a2b3c' stroke-width='2'/>${Object.entries(labels).map(([key, t]) => `<text x='${at[key][0]}' y='${at[key][1]}' font-size='14' font-weight='700' text-anchor='middle' fill='${t === '?' ? '#7c4dcc' : '#c45c48'}'>${t}</text>`).join('')}</svg></div>`;
};

/** ממלא מסיחים חסרים במספרים קרובים, ומסיר כפילויות ואת התשובה עצמה. */
function distractors(a, w, u) {
  const right = withUnit(a, u);
  const out = [];
  const add = (v) => {
    const s = withUnit(v, u);
    // מסיח עם שבר עשרוני ארוך מסגיר שהוא לא נכון
    if (/\.\d{3,}/.test(s)) return;
    if (out.length < 3 && s !== right && !out.includes(s)) out.push(s);
  };
  w.forEach(add);
  if (typeof a === 'number') {
    const step = Number.isInteger(a) ? Math.max(1, Math.round(Math.abs(a) / 10)) : 0.5;
    for (const d of [step, -step, 2 * step, -2 * step, 3 * step]) if (a <= 0 || a + d > 0) add(a + d);
  }
  const eq = typeof a === 'string' && a.match(/^\$x([=<>])(-?[\d.]+)\$$/);
  if (eq) for (const d of [1, -1, 2, -2]) add(`$x${eq[1]}${num(Number(eq[2]) + d)}$`);
  if (out.length !== 3) throw new Error(`חסרים מסיחים: ${right}`);
  return [right, ...out];
}

/** טקסט תשובה שגויה → מה כנראה קרה. כולל גם מסיחים שלא נכנסו לארבע התשובות (לתרגול בכתיבה). */
function explainWrong(kind, a, w, u) {
  const src = WHYS[kind];
  if (!src) return undefined;
  const right = withUnit(a, u);
  const out = {};
  w.forEach((v, i) => {
    const s = withUnit(v, u);
    const why = Array.isArray(src) ? src[i] : src[v];
    if (s === right || s in out) return;
    out[s] = why ?? null;
  });
  const known = Object.entries(out).filter(([, why]) => why);
  return known.length ? Object.fromEntries(known) : undefined;
}

export function topicBuilder(topicId, short) {
  const questions = [];
  const solutions = {};
  const k = (kind, difficulty, params, fn) => {
    params.forEach((p, i) => {
      const { q, a, w = [], h, s, u } = fn(...(Array.isArray(p) ? p : [p]));
      const id = `q-${topicId.split('-')[0]}j-${short}-${kind}-${i + 1}`;
      const steps = Array.isArray(s) ? s : [s];
      questions.push({ id, topic_id: topicId, kind: `${short}-${kind}`, difficulty, type: 'mcq', question_text: q, options: distractors(a, w, u), correct_index: 0, explanation: steps.join('\n\n'), whys: explainWrong(`${short}-${kind}`, a, w, u) });
      solutions[id] = { hints: [h], steps };
    });
  };
  return { k, questions, solutions };
}
