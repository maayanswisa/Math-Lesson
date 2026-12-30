/**
 * עזרים משותפים לכתיבת תוכן מדריכים.
 *
 * m — String.raw, כדי ש-LaTeX (\frac, \cdot…) לא יצטרך לוכסנים כפולים.
 * c(color, tex) — הדגשת חלק מנוסחה בצבע מפלטת האתר.
 */
export const m = String.raw;

export const RED = '#c45c48';
export const GREEN = '#2d7a4f';
export const VIOLET = '#7c4dcc';
export const SKY = '#1670b3';

export const c = (color, tex) => m`\textcolor{${color}}{${tex}}`;

const TD = "style='padding:4px 12px;border:1px solid #cdd6e0'";
/** טבלת x/y קטנה, משמאל לימין. כל שורה: [כותרת, ...ערכים]. */
export const table = (...rows) =>
  `<div class='diagram-box'><table dir='ltr' style='border-collapse:collapse;text-align:center;margin:auto'>${rows
    .map((r) => `<tr>${r.map((v, i) => `<td ${TD}>${i ? String(v).replace('-', '−') : `<b>${v}</b>`}</td>`).join('')}</tr>`)
    .join('')}</table></div>`;
