import { c, m, RED, VIOLET } from './tex.js';
import base from './g8-equations-brackets.js';

const pick = (id) => base.sections.find((s) => s.id === id);

export default {
  id: 'g8-equations',
  topicId: 'g8-equations',
  grade: 8,
  emoji: '⚖️',
  title: 'משוואות, מההתחלה ועד משוואות מיוחדות',
  subtitle: 'איזון, סוגריים, מכנים, ומשוואות בלי פתרון או עם אינסוף פתרונות',
  sections: [
    ...['what', 'inverse', 'distribute', 'minus', 'together', 'both-sides', 'denominators'].map(pick),
    {
      id: 'special',
      emoji: '🌀',
      title: 'משוואות מיוחדות',
      blocks: [
        { type: 'text', md: m`לא לכל משוואה יש פתרון אחד. לפעמים ה-$x$ **נעלם** באמצע הדרך, ואז מסתכלים על מה שנשאר.` },
        { type: 'steps', title: m`$2(x+3)=2x+10$`, steps: [
          { math: m`2x+6=2x+10`, note: 'פותחים סוגריים.' },
          { math: c(RED, '6=10'), note: m`ה-$x$ נעלם ונשאר משפט **לא נכון**. **אין פתרון.**` },
        ] },
        { type: 'steps', title: m`$2(x+3)=2x+6$`, steps: [
          { math: m`2x+6=2x+6`, note: 'שני הצדדים זהים.' },
          { math: c(VIOLET, '6=6'), note: m`נשאר משפט **תמיד נכון**. כל מספר הוא פתרון: **אינסוף פתרונות.**` },
        ] },
      ],
      challenge: { type: 'choice', prompt: m`כמה פתרונות יש ל-$3x+5=3(x+2)$?`, options: ['פתרון אחד', 'אין פתרון', 'אינסוף פתרונות'], answer: 1, hint: 'פתחו סוגריים ובדקו מה נשאר.', explain: m`$3x+5=3x+6$, כלומר $5=6$. זה לא נכון, ולכן אין פתרון.` },
    },
    pick('absolute-value'),
  ],
};
