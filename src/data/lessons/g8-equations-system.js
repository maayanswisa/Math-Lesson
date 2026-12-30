import { c, GREEN, m } from './tex.js';
import base from './g8-equations-brackets.js';

const pick = (id) => base.sections.find((s) => s.id === id);

export default {
  id: 'g8-equations-system',
  topicId: 'g8-equations-system',
  grade: 8,
  emoji: '✖️',
  title: 'מערכת משוואות',
  subtitle: 'שני נעלמים, שתי משוואות, ונקודה אחת שמתאימה לשתיהן',
  sections: [
    {
      id: 'meaning',
      emoji: '🤔',
      title: 'מה בעצם מחפשים?',
      blocks: [
        { type: 'text', md: m`למשוואה $x+y=5$ יש הרבה פתרונות: $(1,4)$, $(2,3)$, $(5,0)$… כל אחד מהם הוא נקודה על ישר.

במערכת יש **שתי** משוואות. מחפשים זוג $(x,y)$ שמתאים **לשתיהן יחד**.` },
        { type: 'steps', title: m`האם $(2,3)$ פותר את $x+y=5$ וגם $2x-y=1$?`, steps: [
          { math: m`2+3=5`, note: 'הראשונה מתקיימת ✔️' },
          { math: m`2\cdot2-3=${c(GREEN, '1')}`, note: 'גם השנייה ✔️ זה הפתרון.' },
        ] },
      ],
      challenge: { type: 'choice', prompt: m`איזה זוג פותר את $x+y=7$ וגם $x-y=1$?`, options: [m`$(3,4)$`, m`$(4,3)$`, m`$(5,2)$`, m`$(6,1)$`], answer: 1, hint: 'בדקו את שתי המשוואות.', explain: m`$4+3=7$ וגם $4-3=1$.` },
    },
    pick('system-substitution'),
    pick('system-elimination'),
    {
      id: 'multiply',
      emoji: '🏆',
      title: 'כשהמקדמים לא מתאימים',
      blocks: [
        { type: 'text', md: m`לפעמים חיבור או חיסור לא מעלימים אף נעלם. אז **כופלים משוואה שלמה** במספר, כדי ליצור מקדמים מתאימים.` },
        { type: 'steps', title: m`$2x+3y=12$ וגם $x-y=1$`, steps: [
          { math: m`3x-3y=3`, note: m`כופלים את השנייה ב-$3$, **את כל האיברים**.` },
          { math: m`5x=15`, note: m`מחברים לראשונה: $+3y$ ו-$-3y$ מתבטלים.` },
          { math: m`x=${c(GREEN, '3')}`, note: 'מחלקים.' },
          { math: m`3-y=1,\ y=${c(GREEN, '2')}`, note: 'מציבים באחת המשוואות.' },
        ] },
        { type: 'card', tone: 'tip', title: 'תמיד בודקים', md: m`מציבים $(3,2)$ בשתי המשוואות: $2\cdot3+3\cdot2=12$ וגם $3-2=1$ ✔️` },
      ],
      challenge: { type: 'number', label: 'x =', prompt: m`$3x+2y=16$ וגם $x+y=6$. כמה זה $x$?`, answer: 4, hint: m`כפלו את השנייה ב-$2$ וחסרו.`, explain: m`$2x+2y=12$. מחסרים: $x=4$.` },
    },
  ],
};
