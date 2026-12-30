import { c, GREEN, m, RED } from './tex.js';

export default {
  id: 'g8-linear-fn',
  topicId: 'g8-linear-fn',
  grade: 8,
  emoji: '📈',
  title: 'הפונקציה הקווית',
  subtitle: 'מה זה $y=mx+b$, ומה אומרים $m$ ו-$b$',
  sections: [
    {
      id: 'machine',
      emoji: '⚙️',
      title: 'מה זו פונקציה קווית?',
      blocks: [
        {
          type: 'text',
          md: m`פונקציה היא כמו **מכונה**: מכניסים מספר $x$, ויוצא מספר $y$.

ב-$y=2x+1$ המכונה **כופלת ב-2 ומוסיפה 1**.`,
        },
        {
          type: 'steps',
          title: m`מכניסים מספרים ל-$y=2x+1$`,
          steps: [
            { math: m`x=0\ \Rightarrow\ y=2\cdot0+1=1`, note: m`נקודה $(0,1)$` },
            { math: m`x=1\ \Rightarrow\ y=2\cdot1+1=3`, note: m`נקודה $(1,3)$` },
            { math: m`x=2\ \Rightarrow\ y=2\cdot2+1=5`, note: m`נקודה $(2,5)$` },
            { math: m`1\ \xrightarrow{+${c(RED, '2')}}\ 3\ \xrightarrow{+${c(RED, '2')}}\ 5`, note: m`בכל צעד של $x$, ה-$y$ עולה **באותה כמות** — לכן הגרף **ישר**.` },
          ],
        },
        {
          type: 'card',
          tone: 'key',
          title: 'הצורה הכללית',
          md: m`$$y=mx+b$$
כל פונקציה שנראית כך היא **פונקציה קווית**, והגרף שלה קו ישר.`,
        },
      ],
      challenge: {
        type: 'number',
        label: 'y =',
        prompt: m`בפונקציה $y=3x-2$, מה ערך $y$ כש-$x=4$?`,
        answer: 10,
        hint: m`מציבים 4 במקום $x$: $3\cdot4-2$.`,
        explain: m`$y=3\cdot4-2=12-2=10$`,
      },
    },
    {
      id: 'slope',
      emoji: '⛰️',
      title: 'השיפוע m — כמה תלול?',
      blocks: [
        {
          type: 'text',
          md: m`$m$ נקרא **שיפוע**: כמה $y$ משתנה כש-$x$ גדל ב-1.`,
        },
        {
          type: 'line',
          caption: m`הזיזו את הסליידר של $m$ וראו מה קורה לישר:`,
          lines: [{ m: 1, b: 0, editable: true }],
        },
        {
          type: 'card',
          tone: 'tip',
          title: 'איך מזהים במבט אחד',
          md: m`$m>0$ — הישר **עולה** ↗ · $m<0$ — הישר **יורד** ↘ · $m=0$ — הישר **אופקי** →`,
        },
      ],
      challenge: {
        type: 'choice',
        prompt: 'איזה מהישרים הבאים **יורד**?',
        options: [m`$y=2x+5$`, m`$y=-3x+1$`, m`$y=4$`, m`$y=x-7$`],
        answer: 1,
        hint: m`חפשו את ה-$m$ השלילי — המספר שצמוד ל-$x$.`,
        explain: m`ב-$y=-3x+1$ השיפוע $m=-3$ שלילי, ולכן הישר יורד.`,
      },
    },
    {
      id: 'intercept',
      emoji: '🎯',
      title: 'b — איפה חותכים את ציר y',
      blocks: [
        {
          type: 'text',
          md: m`על ציר $y$ תמיד $x=0$. מציבים: $y=m\cdot0+b=b$.

כלומר **$b$ הוא הגובה שבו הישר חותך את ציר $y$** (הנקודה העגולה).`,
        },
        {
          type: 'line',
          caption: m`שנו את $b$ — הישר זז למעלה ולמטה, והשיפוע נשאר:`,
          lines: [{ m: 0.5, b: 2, editable: true, showB: true }],
        },
      ],
      challenge: {
        type: 'number',
        label: 'y =',
        prompt: m`באיזה גובה חותך הישר $y=-2x+7$ את ציר $y$?`,
        answer: 7,
        hint: m`זה $b$ — המספר הבודד. אפשר גם להציב $x=0$.`,
        explain: m`$y=-2\cdot0+7=7$, כלומר הנקודה $(0,7)$.`,
      },
    },
  ],
};
