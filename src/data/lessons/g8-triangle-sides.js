import { m } from './tex.js';

const tri = (extra) => `<div class='diagram-box'><svg viewBox='0 0 260 150' width='280' xmlns='http://www.w3.org/2000/svg' style='direction:ltr'><polygon points='90,20 30,125 220,125' fill='rgba(13,110,110,0.07)' stroke='#0d6e6e' stroke-width='2.5'/><text x='88' y='14' font-size='13' font-weight='700' fill='#1a2b3c' text-anchor='middle'>A</text><text x='20' y='135' font-size='13' font-weight='700' fill='#1a2b3c'>B</text><text x='226' y='135' font-size='13' font-weight='700' fill='#1a2b3c'>C</text>${extra}</svg></div>`;

export default {
  id: 'g8-triangle-sides',
  topicId: 'g8-triangle-sides',
  grade: 8,
  emoji: '📐',
  title: 'צלעות במשולש ותיכון',
  subtitle: 'מתי שלוש צלעות "נסגרות" למשולש, ומה עושה התיכון',
  sections: [
    {
      id: 'closes',
      emoji: '🔒',
      title: 'האם המשולש נסגר?',
      blocks: [
        { type: 'text', md: 'קחו שלושה קשים וננסו לבנות משולש. אם שניים קצרים מדי, הם לא יצליחו להיפגש.' },
        { type: 'triangle', a: 8, b: 3, c: 4, caption: 'שנו את האורכים עד שהמשולש נסגר:' },
        { type: 'card', tone: 'key', title: 'אי-שוויון המשולש', md: 'סכום של **כל שתי צלעות גדול מהשלישית**. בפועל מספיק לבדוק: האם שתי **הקצרות** יחד ארוכות מהארוכה?' },
      ],
      challenge: { type: 'choice', prompt: m`האם קיים משולש עם צלעות $4$, $5$, $9$?`, options: ['כן', m`לא, כי $4+5=9$`, m`לא, כי $4+5<9$`], answer: 1, hint: 'הסכום חייב להיות גדול ממש.', explain: m`$4+5=9$: הצלעות "נשכבות" על קו ישר ולא נוצר משולש.` },
    },
    {
      id: 'third',
      emoji: '📏',
      title: 'בין מה למה הצלע השלישית?',
      blocks: [
        { type: 'steps', title: m`שתי צלעות הן $5$ ו-$8$. מה יכולה להיות השלישית?`, steps: [
          { math: m`x<5+8=13`, note: 'לא ארוכה מדי.' },
          { math: m`x+5>8`, note: 'וגם לא קצרה מדי.' },
          { math: m`x>8-5=3`, note: 'גדולה מההפרש.' },
          { math: m`3<x<13`, note: 'בין ההפרש לסכום, בלי הקצוות.' },
        ] },
      ],
      challenge: { type: 'choice', prompt: m`שתי צלעות הן $6$ ו-$10$. איזה אורך **לא** יכול להיות השלישית?`, options: [m`$5$`, m`$12$`, m`$4$`, m`$15$`], answer: 2, hint: m`$4<x<16$`, explain: m`$4+6=10$, והמשולש לא נסגר.` },
    },
    {
      id: 'opposite',
      emoji: '↔️',
      title: 'צלע גדולה מול זווית גדולה',
      blocks: [
        { type: 'text', md: m`ככל שפותחים זווית יותר, הצלע שמולה מתארכת — כמו פה של תנין.

${tri("<path d='M78,41 A24,24 0 0 0 107,36' fill='none' stroke='#c45c48' stroke-width='3'/><line x1='30' y1='125' x2='220' y2='125' stroke='#c45c48' stroke-width='4'/>")}` },
        { type: 'card', tone: 'key', title: 'המשפט', md: 'במשולש, מול הזווית הגדולה נמצאת הצלע הגדולה, ומול הזווית הקטנה נמצאת הצלע הקטנה.' },
        { type: 'card', tone: 'warn', title: '"מול" ולא "ליד"', md: m`הצלע שמול קודקוד $A$ היא $BC$ — זו שאין בה את האות $A$.` },
      ],
      challenge: { type: 'choice', prompt: m`במשולש $ABC$: $\angle A=70°$, $\angle B=50°$, $\angle C=60°$. מהי הצלע הארוכה?`, options: [m`$AB$`, m`$BC$`, m`$AC$`], answer: 1, hint: m`הזווית הגדולה היא $\angle A$. מי מולה?`, explain: m`מול $\angle A$ נמצאת $BC$.` },
    },
    {
      id: 'median',
      emoji: '✂️',
      title: 'תיכון במשולש',
      blocks: [
        { type: 'text', md: m`**תיכון** הוא קטע מקודקוד אל **אמצע** הצלע שמולו. כאן $M$ היא אמצע $BC$, ולכן $BM=MC$.

${tri("<line x1='90' y1='20' x2='125' y2='125' stroke='#7c4dcc' stroke-width='3'/><circle cx='125' cy='125' r='4' fill='#7c4dcc'/><text x='125' y='144' font-size='13' font-weight='700' fill='#7c4dcc' text-anchor='middle'>M</text>")}` },
        { type: 'card', tone: 'why', title: 'התיכון מחלק את השטח לחצי. למה?', md: m`למשולשים $ABM$ ו-$AMC$ יש בסיסים שווים ($BM=MC$) ואותו גובה מ-$A$. לכן השטחים שלהם שווים, אף על פי שהם נראים שונים.` },
      ],
      challenge: { type: 'number', label: '', prompt: m`שטח $ABC$ הוא $40$ סמ"ר, ו-$AM$ תיכון. מה שטח $AMC$ (בסמ"ר)?`, answer: 20, hint: 'התיכון מחלק לשני שטחים שווים.', explain: m`$40:2=20$` },
    },
  ],
};
