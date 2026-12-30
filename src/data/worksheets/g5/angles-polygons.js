import { m, svgParts } from '../helpers.js';

const { svg, INK } = svgParts;
const KINDS = ['חדה', 'ישרה', 'קהה', 'שטוחה'];
const kind = (d) => (d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : 3);
const classify = (d) => ({ q: m`$${d}°$`, options: KINDS, answer: kind(d) });

function draw(d) {
  const a = (d * Math.PI) / 180;
  const [x, y] = [80 + 60 * Math.cos(a), 75 - 60 * Math.sin(a)].map((v) => v.toFixed(1));
  return svg(160, 90, `<line x1="80" y1="75" x2="145" y2="75" stroke="${INK}" stroke-width="2.5"/><line x1="80" y1="75" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="2.5"/><circle cx="80" cy="75" r="3" fill="${INK}"/>`);
}
const see = (d) => ({ q: `${draw(d)}\n\nאיזו זווית זו?`, options: KINDS, answer: kind(d) });
const flat = (a) => ({ q: m`$${a}° +$ [[${180 - a}]] $= 180°$` });
const third = (a, b) => ({ q: m`$${a}°$ ו-$${b}°$. הזווית השלישית: [[${180 - a - b}]] מעלות` });
const fourth = (a, b, c) => ({ q: m`$${a}°$, $${b}°$, $${c}°$. הזווית הרביעית: [[${360 - a - b - c}]] מעלות` });
const diagonals = (name, n) => ({ q: m`${name} ($${n}$ צלעות): [[${n - 3}]]` });
const word = (q, a, u = 'מעלות') => ({ q, a: `[[${a}]]${u ? ` ${u}` : ''}` });

export default {
  id: 'g5-angles-polygons',
  grade: 5,
  emoji: '📐',
  title: 'זוויות ומצולעים',
  reminder: [
    { title: 'סוגי זוויות', md: m`**חדה**: קטנה מ-$90°$. **ישרה**: $90°$. **קהה**: בין $90°$ ל-$180°$. **שטוחה**: $180°$.` },
    { title: 'סכומים', md: m`במשולש $180°$. במרובע $360°$. שתי זוויות צמודות על קו ישר: $180°$.` },
    { title: 'אלכסונים', md: m`מקודקוד אחד יוצאים אלכסונים לכל הקודקודים, חוץ מעצמו ומשני השכנים. במחומש: $5 - 3 = 2$.` },
  ],
  pages: [
    { title: 'סוגי זוויות', exercises: [
      { title: 'איזה סוג של זווית?', cols: 2, items: [classify(35), classify(90), classify(142), classify(89), classify(180), classify(91)] },
      { title: 'הסתכלו וענו.', cols: 2, items: [see(50), see(90), see(125), see(20)] },
      { title: 'השלימו לזווית שטוחה.', cols: 2, items: [flat(60), flat(115), flat(38), flat(90)] },
    ] },
    { title: 'מצולעים', exercises: [
      { title: 'שתי זוויות במשולש. מה השלישית?', cols: 1, items: [third(60, 60), third(90, 35), third(48, 72), third(110, 25)] },
      { title: 'שלוש זוויות במרובע. מה הרביעית?', cols: 1, items: [fourth(90, 90, 100), fourth(70, 110, 80)] },
      { title: 'כמה אלכסונים יוצאים מקודקוד אחד?', cols: 2, items: [diagonals('מרובע', 4), diagonals('משושה', 6), diagonals('מתומן', 8), diagonals('מצולע', 12)] },
      { title: 'שאלות מילוליות.', cols: 1, items: [
        word(m`השעה בדיוק $4:00$. מה הזווית בין המחוגים?`, 120),
        word(m`במשולש יש זווית ישרה, ושתי הזוויות האחרות שוות. מה גודל כל אחת מהן?`, 45),
      ] },
    ] },
  ],
  quiz: { exercises: [
    { title: 'איזה סוג של זווית?', cols: 2, items: [classify(95), classify(12), see(150), see(70)] },
    { title: 'מצאו את הזווית החסרה.', cols: 1, items: [third(33, 90), fourth(120, 60, 95), flat(74)] },
    { title: 'אלכסונים.', cols: 1, items: [diagonals('משובע', 7)] },
    { title: 'שאלה מילולית.', cols: 1, items: [word(m`השעה בדיוק $5:00$. מה הזווית הקטנה בין המחוגים?`, 150)] },
  ] },
};
