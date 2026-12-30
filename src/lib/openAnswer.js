import { parseTyped } from './typed.js';

/** תשובה לשאלה פתוחה: מספר · "3/4" · זוג [x, y] · בחירה (o + a). */
export const kindOfPart = (part) => (part.o ? 'choice' : Array.isArray(part.a) ? 'pair' : typeof part.a === 'string' ? 'fraction' : 'number');

export const emptyValue = (part) => ({ choice: null, pair: ['', ''], fraction: { w: '', n: '', d: '' }, number: '' })[kindOfPart(part)];

export function isFilled(part, v) {
  const k = kindOfPart(part);
  if (k === 'choice') return v != null;
  if (k === 'pair') return v.every((x) => parseTyped(x));
  if (k === 'fraction') return v.n || v.d ? Boolean(parseTyped(`${v.w ? `${v.w} ` : ''}${v.n}/${v.d}`)) : Boolean(parseTyped(v.w));
  return Boolean(parseTyped(v));
}

const near = (a, b) => Math.abs(a - b) < 1e-6;

export function isRight(part, v) {
  if (!isFilled(part, v)) return false;
  const k = kindOfPart(part);
  if (k === 'choice') return v === part.a;
  if (k === 'pair') return v.every((x, i) => near(parseTyped(x).value, part.a[i]));
  if (k === 'fraction') {
    const [n, d] = part.a.split('/').map(Number);
    return near(parseTyped(v.n || v.d ? `${v.w ? `${v.w} ` : ''}${v.n}/${v.d}` : v.w).value, n / d);
  }
  return near(parseTyped(v).value, part.a);
}

/** התשובה הנכונה כטקסט להצגה. */
export function answerText(part) {
  const u = part.u ? ` ${part.u}` : '';
  switch (kindOfPart(part)) {
    case 'choice':
      return part.o[part.a];
    case 'pair':
      return `$(${part.a.join(',')})$`;
    case 'fraction': {
      const [n, d] = part.a.split('/').map(Number);
      const w = Math.floor(n / d);
      return `$${w || ''}\\frac{${n - w * d}}{${d}}$${u}`;
    }
    default:
      return part.u === '%' ? `$${part.a}\\%$` : part.u === '°' ? `$${part.a}°$` : `$${String(part.a).replace(/\B(?=(\d{3})+$)/g, part.a >= 1000 ? '{,}' : '')}$${u}`;
  }
}
