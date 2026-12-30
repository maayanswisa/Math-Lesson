import { c, GREEN, m, SKY, VIOLET } from './tex.js';

export default {
  id: 'g5-long-division', topicId: 'g5-long-division', grade: 5, emoji: '➗',
  title: 'חילוק במספר דו-ספרתי', subtitle: 'צעד אחרי צעד, עם אומדן ובדיקה',
  sections: [
    { id: 'table', emoji: '🗒️', title: 'מתחילים מטבלת עזר', blocks: [
      { type: 'text', md: m`לפני שמחלקים ב-$12$, כותבים בצד כמה כפולות של $12$:

$12,\ 24,\ 36,\ 48,\ 60,\ 72,\ 84,\ 96,\ 108$

עם הרשימה הזו כבר לא צריך לנחש.` },
      { type: 'card', tone: 'tip', title: 'איך בונים אותה מהר?', md: m`פשוט מוסיפים $12$ בכל פעם. או: כפול $2$ הוא $24$, כפול $4$ הוא $48$, כפול $8$ הוא $96$.` },
    ], challenge: { type: 'number', label: '', prompt: m`כמה פעמים שלמות נכנס $12$ ב-$50$?`, answer: 4, hint: m`$48$ מתאים, $60$ כבר גדול מדי.`, explain: m`$4\times12=48$` } },
    { id: 'algo', emoji: '🔁', title: 'ארבעה צעדים שחוזרים', blocks: [
      { type: 'card', tone: 'key', title: 'לחלק · לכפול · לחסר · להוריד', md: 'עושים את ארבעת הצעדים, ושוב מהתחלה, עד שנגמרות הספרות.' },
      { type: 'steps', title: m`$276\div12$`, steps: [
        { math: m`27\div12\to${c(VIOLET, '2')}`, note: 'מחלקים: 12 גדול מ-2, אז לוקחים 27. נכנס פעמיים.' },
        { math: m`${c(VIOLET, '2')}\times12=24,\quad27-24=3`, note: 'כופלים ומחסרים. נשאר 3.' },
        { math: m`3${c(SKY, '6')}`, note: 'מורידים את ה-6. עכשיו יש 36.' },
        { math: m`36\div12\to${c(VIOLET, '3')},\quad36-36=0`, note: 'שוב מחלקים, כופלים ומחסרים. לא נשאר כלום.' },
        { math: m`276\div12=${c(GREEN, '23')}`, note: 'קוראים את הספרות שכתבנו למעלה.' },
      ] },
    ], challenge: { type: 'number', label: '', prompt: m`כמה זה $325\div13$?`, answer: 25, hint: m`$13$ נכנס ב-$32$ פעמיים, ונשאר $6$. מורידים את ה-$5$.`, explain: m`$2\times13=26$, נשאר $6$. $65\div13=5$. התשובה $25$.` } },
    { id: 'rem', emoji: '🍪', title: 'כשנשארת שארית', blocks: [
      { type: 'steps', title: m`$400\div15$`, steps: [
        { math: m`40\div15\to2,\quad40-30=10`, note: '15 נכנס ב-40 פעמיים. נשאר 10.' },
        { math: m`100\div15\to6,\quad100-90=10`, note: 'מורידים את ה-0. 15 נכנס ב-100 שש פעמים.' },
        { math: m`${c(GREEN, '26')}\text{ (}10\text{)}`, note: 'המנה 26 והשארית 10.' },
      ] },
      { type: 'card', tone: 'warn', title: 'השארית קטנה מהמחלק', md: m`אם נשאר $15$ או יותר, אפשר להכניס עוד פעם. חזרו ותקנו את הספרה במנה.` },
    ], challenge: { type: 'choice', prompt: m`מחלקים ב-$24$. איזו שארית **לא** אפשרית?`, options: ['$0$', '$11$', '$23$', '$24$'], answer: 3, hint: 'השארית קטנה מהמחלק.', explain: m`אם נשארו $24$, אפשר להכניס עוד פעם אחת.` } },
    { id: 'zero', emoji: '0️⃣', title: 'לא לשכוח את האפס באמצע', blocks: [
      { type: 'steps', title: m`$1{,}224\div12$`, steps: [
        { math: m`12\div12\to${c(VIOLET, '1')}`, note: 'נשאר 0. מורידים את ה-2.' },
        { math: m`2\div12\to${c(VIOLET, '0')}`, note: '12 לא נכנס ב-2. חייבים לכתוב 0 במנה!' },
        { math: m`24\div12\to${c(VIOLET, '2')}`, note: 'מורידים את ה-4 ומקבלים 24.' },
        { math: m`${c(GREEN, '102')}`, note: 'ולא 12!' },
      ] },
      { type: 'card', tone: 'tip', title: 'האומדן מציל', md: m`$1{,}200\div12=100$, אז התשובה חייבת להיות קרובה ל-$100$. אם יצא $12$, שכחנו אפס.` },
    ], challenge: { type: 'number', label: '', prompt: m`כמה זה $1{,}530\div15$?`, answer: 102, hint: m`אומדן: $1{,}500\div15=100$.`, explain: m`$15\times102=1{,}530$` } },
    { id: 'check', emoji: '✅', title: 'בודקים, וחוזרים לסיפור', blocks: [
      { type: 'card', tone: 'key', title: 'הבדיקה', md: m`מנה **כפול** מחלק **ועוד** שארית = המספר שהתחלנו ממנו.

$26\times15+10=390+10=400$ ✔️` },
      { type: 'steps', title: m`$130$ ילדים נוסעים במיניבוסים של $18$ מקומות. כמה מיניבוסים?`, steps: [
        { math: m`130\div18=7\text{ (}4\text{)}`, note: '7 מיניבוסים מלאים, ונשארים 4 ילדים.' },
        { math: m`7+1=${c(GREEN, '8')}`, note: 'גם 4 הילדים צריכים לנסוע! לכן 8 מיניבוסים.' },
      ] },
    ], challenge: { type: 'number', label: '', prompt: m`אורזים $100$ ספרים בארגזים של $24$. כמה ארגזים צריך כדי שכל הספרים ייכנסו?`, answer: 5, hint: m`$4\times24=96$. ומה עם השאר?`, explain: m`$4$ ארגזים מלאים, ועוד ארגז ל-$4$ הספרים שנשארו.` } },
  ],
};
