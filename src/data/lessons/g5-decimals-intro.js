import { m } from './tex.js';
import { G5_EXTRA } from './g5Extra.js';

export default {
  id: 'g5-decimals-intro',
  topicId: 'g5-decimals-intro',
  grade: 5,
  emoji: '🔹',
  title: 'שברים עשרוניים — הכרה',
  subtitle: 'עשיריות, מאיות ואלפיות, והקסם של כפל וחילוק ב-10',
  sections: [
    {
      id: 'places',
      emoji: '📍',
      title: 'מה יש אחרי הנקודה?',
      blocks: [
        {
          type: 'text',
          md: m`שבר עשרוני הוא שבר שהמכנה שלו $10$, $100$ או $1000$ — כתוב עם **נקודה**:

- ספרה ראשונה אחרי הנקודה: **עשיריות** — $0.3=\frac{3}{10}$
- שנייה: **מאיות** — $0.07=\frac{7}{100}$
- שלישית: **אלפיות** — $0.005=\frac{5}{1000}$`,
        },
        {
          type: 'place',
          caption: 'המספר 0.35 בטבלת המקומות:',
          start: '0.35',
          places: [1, 0, -1, -2, -3],
          shift: false,
        },
      ],
      challenge: {
        type: 'choice',
        prompt: m`איך כותבים $\frac{7}{100}$ כשבר עשרוני?`,
        options: ['0.7', '0.07', '0.007', '7.00'],
        answer: 1,
        hint: 'מאיות — הספרה השנייה אחרי הנקודה.',
        explain: m`7 מאיות: $0.07$.`,
      },
    },
    {
      id: 'shift',
      emoji: '✨',
      title: 'הקסם: כפל וחילוק ב-10',
      blocks: [
        {
          type: 'place',
          caption: 'לחצו על הכפתורים וראו לאן זזות הספרות:',
          start: '3.4',
          places: [3, 2, 1, 0, -1, -2, -3],
        },
        {
          type: 'card',
          tone: 'key',
          title: 'הכלל',
          md: m`**כפל** ב-10 / 100 / 1000 → הנקודה זזה **ימינה** 1 / 2 / 3 מקומות: $3.4\times10=34$

**חילוק** → הנקודה זזה **שמאלה**: $3.4\div10=0.34$`,
        },
        {
          type: 'card',
          tone: 'tip',
          title: 'בחיים',
          md: m`$250$ ס"מ $=2.5$ מטר (מחלקים ב-100). $1.2$ ק"מ $=1200$ מטר (כופלים ב-1000).`,
        },
      ],
      challenge: {
        type: 'number',
        label: '',
        prompt: m`כמה זה $4.56\times100$?`,
        answer: 456,
        hint: 'הנקודה זזה 2 מקומות ימינה.',
        explain: m`$4.56\to45.6\to456$`,
      },
    },
    {
      id: 'compare',
      emoji: '⚖️',
      title: 'מי גדול יותר?',
      blocks: [
        {
          type: 'card',
          tone: 'warn',
          title: 'מלכודת: יותר ספרות ≠ גדול יותר',
          md: m`$0.5$ **גדול** מ-$0.35$! כי $0.5=0.50$, ו-50 מאיות גדול מ-35 מאיות.`,
        },
        {
          type: 'card',
          tone: 'tip',
          title: 'טריק',
          md: 'מוסיפים אפסים בסוף עד שלשני המספרים יש אותו מספר ספרות אחרי הנקודה — ואז משווים כרגיל.',
        },
      ],
      challenge: {
        type: 'choice',
        prompt: 'איזה מספר הכי גדול?',
        options: ['0.8', '0.75', '0.089', '0.799'],
        answer: 0,
        hint: 'השלימו אפסים: 0.800, 0.750, 0.089, 0.799.',
        explain: '0.800 הוא הגדול ביותר.',
      },
    },
    ...G5_EXTRA['g5-decimals-intro'],
  ],
};
