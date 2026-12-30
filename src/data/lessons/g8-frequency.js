import { c, GREEN, m, VIOLET } from './tex.js';

const TD = "style='padding:4px 12px;border:1px solid #cdd6e0'";
const tbl = (...rows) => `<div class='diagram-box'><table dir='rtl' style='border-collapse:collapse;text-align:center;margin:auto'>${rows.map((r) => `<tr>${r.map((x, i) => `<td ${TD}>${i ? x : `<b>${x}</b>`}</td>`).join('')}</tr>`).join('')}</table></div>`;

export default {
  id: 'g8-frequency',
  topicId: 'g8-frequency',
  grade: 8,
  emoji: '📊',
  title: 'שכיחות ושכיחות יחסית',
  subtitle: 'איך הופכים רשימה מבולגנת של נתונים לטבלה, לגרף ולמסקנה',
  sections: [
    {
      id: 'count',
      emoji: '🧾',
      title: 'שכיחות: כמה פעמים?',
      blocks: [
        { type: 'text', md: m`שאלו 20 תלמידים איזה ספורט הם אוהבים. במקום רשימה של 20 תשובות, סופרים כמה פעמים הופיעה כל תשובה. המספר הזה נקרא **שכיחות**.

${tbl(['ספורט', 'כדורגל', 'כדורסל', 'שחייה', 'ריקוד'], ['שכיחות', 8, 5, 3, 4])}

בדיקה: $8+5+3+4=20$. **סכום השכיחויות שווה למספר הנשאלים.**` },
        { type: 'bars', items: [{ label: 'כדורגל', count: 8 }, { label: 'כדורסל', count: 5 }, { label: 'שחייה', count: 3 }, { label: 'ריקוד', count: 4 }], editable: true, caption: 'אותם נתונים בעמודות. שנו שכיחויות וראו מה קורה:' },
      ],
      challenge: { type: 'number', label: '', prompt: 'בסקר של 30 תלמידים: 12 ענו "כלב", 10 ענו "חתול", והשאר ענו "דג". מה השכיחות של "דג"?', answer: 8, hint: 'סכום כל השכיחויות הוא 30.', explain: m`$30-12-10=8$` },
    },
    {
      id: 'relative',
      emoji: '🍕',
      title: 'שכיחות יחסית: איזה חלק מהכול?',
      blocks: [
        { type: 'text', md: m`8 אוהבי כדורגל — זה הרבה או מעט? תלוי מתוך כמה! **שכיחות יחסית** אומרת איזה **חלק** מהכול זה.` },
        { type: 'steps', title: 'השכיחות היחסית של כדורגל', steps: [
          { math: m`\frac{${c(VIOLET, '8')}}{20}`, note: 'השכיחות חלקי **סך כל** הנתונים.' },
          { math: m`=0.4`, note: 'שבר עשרוני.' },
          { math: c(GREEN, m`=40\%`), note: 'כופלים ב-100 ומקבלים אחוזים.' },
        ] },
        { type: 'bars', items: [{ label: 'כדורגל', count: 8 }, { label: 'כדורסל', count: 5 }, { label: 'שחייה', count: 3 }, { label: 'ריקוד', count: 4 }], editable: true, relative: true, caption: 'עכשיו עם אחוזים. שימו לב: הסכום תמיד 100%:' },
      ],
      challenge: { type: 'number', label: '', suffix: '%', prompt: 'ב-25 משחקים הקבוצה ניצחה 15 פעמים. מה השכיחות היחסית של ניצחון, באחוזים?', answer: 60, hint: m`$\frac{15}{25}$, ואז כפול 100.`, explain: m`$\frac{15}{25}=0.6=60\%$` },
    },
    {
      id: 'compare',
      emoji: '⚖️',
      title: 'להשוות בין קבוצות בגודל שונה',
      blocks: [
        { type: 'text', md: m`בכיתה אחת 9 תלמידים מתוך 30 קוראים כל יום. בכיתה שנייה 8 מתוך 20. באיזו כיתה קוראים יותר? 9 גדול מ-8, אבל זה מטעה. משווים **שכיחות יחסית**.` },
        { type: 'steps', title: 'משווים אחוזים', steps: [
          { math: m`\frac{9}{30}=0.3=30\%`, note: 'הכיתה הראשונה.' },
          { math: m`\frac{8}{20}=0.4=${c(GREEN, m`40\%`)}`, note: 'הכיתה השנייה — החלק שלה גדול יותר!' },
        ] },
      ],
      challenge: { type: 'choice', prompt: "דנה קלעה 12 מתוך 20 זריקות. יעל קלעה 14 מתוך 28. מי קלעה טוב יותר?", options: ['דנה', 'יעל', 'אותו דבר'], answer: 0, hint: 'חשבו אחוז לכל אחת.', explain: m`דנה: $\frac{12}{20}=60\%$. יעל: $\frac{14}{28}=50\%$.` },
    },
    {
      id: 'reverse',
      emoji: '🔙',
      title: 'מהאחוז בחזרה למספר',
      blocks: [
        { type: 'steps', title: m`בסקר של 80 איש, $35\%$ בחרו "תה". כמה אנשים בחרו תה?`, steps: [
          { math: m`35\%=0.35`, note: 'הופכים לשבר עשרוני.' },
          { math: m`0.35\cdot80=${c(GREEN, '28')}`, note: 'כופלים בסך הכול.' },
        ] },
        { type: 'pie', total: 80, items: [{ label: 'תה', value: 28 }, { label: 'קפה', value: 40 }, { label: 'מים', value: 12 }], caption: 'אותו סקר בדיאגרמת עוגה. לחצו על פרוסה:' },
        { type: 'card', tone: 'tip', title: 'דיאגרמת עוגה', md: m`העוגה כולה היא $360°$. פרוסה של $25\%$ היא $0.25\cdot360°=90°$.` },
      ],
      challenge: { type: 'number', label: '', prompt: m`בבית ספר 200 תלמידים, ו-$15\%$ מהם גרים רחוק. כמה תלמידים זה?`, answer: 30, hint: m`$0.15\cdot200$`, explain: m`$0.15\cdot200=30$` },
    },
    {
      id: 'careful',
      emoji: '🕵️',
      title: 'גרפים שמטעים',
      blocks: [
        { type: 'bars', items: [{ label: "חברה א'", count: 95 }, { label: "חברה ב'", count: 98 }], truncate: 90, caption: 'לחצו על הכפתור שמשנה את תחילת הציר. אותם נתונים, רושם אחר לגמרי:' },
        { type: 'card', tone: 'warn', title: 'לפני שמסיקים', md: m`1. מאיפה מתחיל הציר? אם לא מ-$0$, הבדל קטן נראה ענק.
2. כמה נשאלו? $50\%$ מתוך 4 אנשים זה רק 2.
3. את מי שאלו? סקר על ספורט באצטדיון לא מייצג את כולם.` },
      ],
      challenge: { type: 'choice', prompt: 'בגרף הציר מתחיל ב-90. עמודה אחת מגיעה ל-92 והשנייה ל-96. השנייה נראית גבוהה פי 3. מה ההבדל האמיתי?', options: ['פי 3', 'רק 4 יחידות', 'פי 2'], answer: 1, hint: 'קוראים את המספרים, לא את הגובה.', explain: m`$96-92=4$. ההבדל קטן, והציר המקוצר הגדיל אותו לעין.` },
    },
  ],
};
