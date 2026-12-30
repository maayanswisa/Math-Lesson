/**
 * תרגול שבו כותבים את התשובה (בלי אפשרויות). התשובה נלקחת מהאפשרות הנכונה של השאלה,
 * ולכן כל שאלה אמריקאית עם תשובה מספרית יכולה להפוך לשאלת כתיבה.
 */
const NUM = String.raw`-?\d+(?:\{,\}\d{3})*(?:\.\d+)?`;
const RE_NUM = new RegExp(String.raw`^\$(x=)?(${NUM})(\\pi)?(\\%|°)?\$(?:\s+(\S.*))?$`);
const RE_FRAC = /^\$(\d*)\\d?frac\{(\d+)\}\{(\d+)\}\$(?:\s+(\S.*))?$/;

/** תשובה → { value, form, unit, pi } או null אם אי אפשר לכתוב אותה כמספר. */
export function parseAnswer(option) {
  const s = String(option ?? '').trim();
  const f = s.match(RE_FRAC);
  if (f) return { value: Number(f[1] || 0) + f[2] / f[3], form: 'fraction', n: Number(f[1] || 0) * f[3] + Number(f[2]), d: Number(f[3]), unit: f[4] ?? '' };
  const n = s.match(RE_NUM);
  if (!n || /שארית|וגם/.test(n[5] ?? '')) return null;
  return { value: Number(n[2].replaceAll('{,}', '')), form: 'number', label: n[1] ? 'x =' : '', pi: Boolean(n[3]), unit: n[4] === '\\%' ? '%' : n[4] === '°' ? '°' : n[5] ?? '' };
}

/** שאלות שהניסוח שלהן נשען על האפשרויות, או שיש להן יותר מתשובה אחת. */
const NEEDS_OPTIONS = /מהבאים|מהמספרים|\*\*לא\*\*|יכול להיות|אפשרי|איזה מספר מקיים|בערך|קרוב ביותר|בלי לחשב|איזה שבר שווה|איזה מספר מעורב|נמצאת על|\[\[/;
/** כאן צורת הכתיבה היא העניין: צריך בדיוק את השבר המצומצם. */
const EXACT = /^(red-reduce)$/;

export function canType(q) {
  return Boolean(q?.kind && (q.type ?? 'mcq') === 'mcq' && Array.isArray(q.options) && !NEEDS_OPTIONS.test(q.question_text) && parseAnswer(q.options[q.correct_index]));
}

/** מה שהתלמיד כתב → { value, form, n, d }. מקבל 7, 7.5, 7,000, 3/4, 1 3/4, -2, x=4, 25%, 12 ס"מ. */
export function parseTyped(raw) {
  let s = String(raw ?? '').replace(/[−–]/g, '-').replace(/[\u200e\u200f]/g, '').trim();
  s = s.replace(/^x\s*=\s*/i, '').replace(/[%°]\s*$/, '').replace(/\s*π\s*$/, '').replace(/\s*[א-ת][א-ת"'׳״.\s]*$/, '').trim();
  const mix = s.match(/^(-?)(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
  if (mix) {
    const [w, n, d] = [Number(mix[2] || 0), Number(mix[3]), Number(mix[4])];
    if (!d) return null;
    const top = w * d + n;
    return { value: ((mix[1] ? -1 : 1) * top) / d, form: 'fraction', n: top, d, fracPart: n };
  }
  s = s.replace(/\s+/g, '');
  s = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  return /^-?(\d+(\.\d+)?|\.\d+)$/.test(s) ? { value: Number(s), form: 'number' } : null;
}

const same = (a, b) => Math.abs(a - b) < 1e-6;

/**
 * בודק תשובה כתובה. מחזיר { status, why }:
 *   'correct' · 'wrong' · 'form' (הערך נכון, אבל ביקשו צורה אחרת) · 'unreadable'
 */
export function checkTyped(q, raw) {
  const want = parseAnswer(q.options[q.correct_index]);
  const got = parseTyped(raw);
  if (!got) return { status: 'unreadable' };
  if (same(got.value, want.value)) {
    if (want.form === 'number' && got.form === 'fraction' && !Number.isInteger(want.value)) return { status: 'form', why: 'הערך נכון! עכשיו כתבו אותו כמספר עשרוני.' };
    if (EXACT.test(q.kind) && (got.n !== want.n || got.d !== want.d)) return { status: 'form', why: 'השבר שווה, אבל אפשר לצמצם עוד.' };
    return { status: 'correct' };
  }
  const hit = Object.entries(q.whys ?? {}).find(([opt]) => {
    const p = parseAnswer(opt);
    return p && same(p.value, got.value);
  });
  return { status: 'wrong', why: hit?.[1] ?? null };
}
