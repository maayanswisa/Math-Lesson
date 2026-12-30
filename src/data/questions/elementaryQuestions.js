/** שאלות יסודי */

import { G5_ADDITIONS } from './g5Additions.js';
import { G5_JOURNEY_QUESTIONS } from './g5/index.js';

const BASE_QUESTIONS = [
  {
    "id": "q-g1-n100-1",
    "topic_id": "g1-numbers-100",
    "difficulty": 1,
    "question_text": "איזה מספר גדול יותר: $45$ או $54$?",
    "options": [
      "$54$",
      "$45$",
      "שווים",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא $54$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g1-numbers-100-1",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $86$ כמה עשרות?",
    "options": [
      "$8$",
      "$6$",
      "$9$",
      "$86$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $86$ היא $8$."
  },
  {
    "id": "q-q-g1-numbers-100-2",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $31$ כמה עשרות?",
    "options": [
      "$3$",
      "$1$",
      "$4$",
      "$31$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $31$ היא $3$."
  },
  {
    "id": "q-q-g1-numbers-100-3",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $62$ כמה עשרות?",
    "options": [
      "$6$",
      "$2$",
      "$7$",
      "$62$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $62$ היא $6$."
  },
  {
    "id": "q-q-g1-numbers-100-4",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $66$ כמה יחידות?",
    "options": [
      "$6$",
      "$7$",
      "$66$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $66$ היא $6$."
  },
  {
    "id": "q-q-g1-numbers-100-5",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $99$ כמה יחידות?",
    "options": [
      "$9$",
      "$10$",
      "$99$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $99$ היא $9$."
  },
  {
    "id": "q-q-g1-numbers-100-6",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $37$ כמה עשרות?",
    "options": [
      "$3$",
      "$7$",
      "$4$",
      "$37$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $37$ היא $3$."
  },
  {
    "id": "q-q-g1-numbers-100-7",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $26$ או $23$?",
    "options": [
      "$26$",
      "$23$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $26$ גדול מ-$23$."
  },
  {
    "id": "q-q-g1-numbers-100-8",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $90$ או $93$?",
    "options": [
      "$93$",
      "$90$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $93$ גדול מ-$90$."
  },
  {
    "id": "q-q-g1-numbers-100-9",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $24$ כמה עשרות?",
    "options": [
      "$2$",
      "$4$",
      "$3$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $24$ היא $2$."
  },
  {
    "id": "q-q-g1-numbers-100-10",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $20$ כמה עשרות?",
    "options": [
      "$2$",
      "$0$",
      "$3$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $20$ היא $2$."
  },
  {
    "id": "q-q-g1-numbers-100-11",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $53$ כמה עשרות?",
    "options": [
      "$5$",
      "$3$",
      "$6$",
      "$53$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $53$ היא $5$."
  },
  {
    "id": "q-q-g1-numbers-100-12",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $64$ כמה יחידות?",
    "options": [
      "$4$",
      "$6$",
      "$5$",
      "$64$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $64$ היא $4$."
  },
  {
    "id": "q-q-g1-numbers-100-13",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $96$ כמה יחידות?",
    "options": [
      "$6$",
      "$9$",
      "$7$",
      "$96$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $96$ היא $6$."
  },
  {
    "id": "q-q-g1-numbers-100-14",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $68$ כמה עשרות?",
    "options": [
      "$6$",
      "$8$",
      "$7$",
      "$68$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $68$ היא $6$."
  },
  {
    "id": "q-q-g1-numbers-100-15",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $12$ או $6$?",
    "options": [
      "$12$",
      "$6$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $12$ גדול מ-$6$."
  },
  {
    "id": "q-q-g1-numbers-100-16",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $38$ כמה יחידות?",
    "options": [
      "$8$",
      "$3$",
      "$9$",
      "$38$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $38$ היא $8$."
  },
  {
    "id": "q-q-g1-numbers-100-17",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $32$ או $35$?",
    "options": [
      "$35$",
      "$32$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $35$ גדול מ-$32$."
  },
  {
    "id": "q-q-g1-numbers-100-18",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $86$ או $92$?",
    "options": [
      "$92$",
      "$86$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $92$ גדול מ-$86$."
  },
  {
    "id": "q-q-g1-numbers-100-19",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $30$ כמה עשרות?",
    "options": [
      "$3$",
      "$0$",
      "$4$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $30$ היא $3$."
  },
  {
    "id": "q-g1-as-1",
    "topic_id": "g1-add-sub-20",
    "difficulty": 1,
    "question_text": "מהו $15-6$?",
    "options": [
      "$9$",
      "$21$",
      "$10$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $15-6=9$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g1-add-sub-20-1",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $14-3$.",
    "options": [
      "$11$",
      "$17$",
      "$12$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $14-3=11$."
  },
  {
    "id": "q-q-g1-add-sub-20-2",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $13+6$.",
    "options": [
      "$19$",
      "$7$",
      "$20$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $13+6=19$."
  },
  {
    "id": "q-q-g1-add-sub-20-3",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $8-6$.",
    "options": [
      "$2$",
      "$14$",
      "$3$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $8-6=2$."
  },
  {
    "id": "q-q-g1-add-sub-20-4",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $18$ מדבקות. היא נתנה לחברה $7$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$11$",
      "$25$",
      "$12$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $18$ ומחסירים את מה שנתנו: $18-7=11$."
  },
  {
    "id": "q-q-g1-add-sub-20-5",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $7-2$.",
    "options": [
      "$5$",
      "$9$",
      "$6$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $7-2=5$."
  },
  {
    "id": "q-q-g1-add-sub-20-6",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $9-6$.",
    "options": [
      "$3$",
      "$15$",
      "$4$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $9-6=3$."
  },
  {
    "id": "q-q-g1-add-sub-20-7",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $7+9$.",
    "options": [
      "$16$",
      "$17$",
      "$15$",
      "$26$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $7+9=16$."
  },
  {
    "id": "q-q-g1-add-sub-20-8",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $19$ מדבקות. היא נתנה לחברה $2$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$17$",
      "$21$",
      "$18$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $19$ ומחסירים את מה שנתנו: $19-2=17$."
  },
  {
    "id": "q-q-g1-add-sub-20-9",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $6$ מדבקות. היא נתנה לחברה $5$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$1$",
      "$11$",
      "$2$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $6$ ומחסירים את מה שנתנו: $6-5=1$."
  },
  {
    "id": "q-q-g1-add-sub-20-10",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $12$ מדבקות. היא נתנה לחברה $2$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$10$",
      "$14$",
      "$11$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $12$ ומחסירים את מה שנתנו: $12-2=10$."
  },
  {
    "id": "q-q-g1-add-sub-20-11",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $20$ מדבקות. היא נתנה לחברה $3$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$17$",
      "$23$",
      "$18$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $20$ ומחסירים את מה שנתנו: $20-3=17$."
  },
  {
    "id": "q-q-g1-add-sub-20-12",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $11$ מדבקות. היא נתנה לחברה $8$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$3$",
      "$19$",
      "$4$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $11$ ומחסירים את מה שנתנו: $11-8=3$."
  },
  {
    "id": "q-q-g1-add-sub-20-13",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $11+6$.",
    "options": [
      "$17$",
      "$5$",
      "$18$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $11+6=17$."
  },
  {
    "id": "q-q-g1-add-sub-20-14",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $17$ מדבקות. היא נתנה לחברה $3$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$14$",
      "$20$",
      "$15$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $17$ ומחסירים את מה שנתנו: $17-3=14$."
  },
  {
    "id": "q-q-g1-add-sub-20-15",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $15+4$.",
    "options": [
      "$19$",
      "$11$",
      "$20$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $15+4=19$."
  },
  {
    "id": "q-q-g1-add-sub-20-16",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $15-5$.",
    "options": [
      "$10$",
      "$20$",
      "$11$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $15-5=10$."
  },
  {
    "id": "q-q-g1-add-sub-20-17",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $18+1$.",
    "options": [
      "$19$",
      "$17$",
      "$20$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $18+1=19$."
  },
  {
    "id": "q-q-g1-add-sub-20-18",
    "topic_id": "g1-add-sub-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $20$ מדבקות. היא נתנה לחברה $2$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$18$",
      "$22$",
      "$19$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $20$ ומחסירים את מה שנתנו: $20-2=18$."
  },
  {
    "id": "q-q-g1-add-sub-20-19",
    "topic_id": "g1-add-sub-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $2+10$.",
    "options": [
      "$12$",
      "$13$",
      "$11$",
      "$22$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2+10=12$."
  },
  {
    "id": "q-g1-sh-1",
    "topic_id": "g1-shapes",
    "difficulty": 1,
    "question_text": "לצורה עם 3 צלעות קוראים:",
    "options": [
      "משולש",
      "ריבוע",
      "מלבן",
      "עיגול"
    ],
    "correct_index": 0,
    "explanation": "משולש יש לו 3 צלעות.",
    "type": "mcq"
  },
  {
    "id": "q-q-g1-shapes-1",
    "topic_id": "g1-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה אלכסונים לריבוע?",
    "options": [
      "$4$",
      "$2$",
      "$3$",
      "$1$"
    ],
    "correct_index": 1,
    "explanation": "לריבוע (וגם למלבן) יש $2$ אלכסונים."
  },
  {
    "id": "q-q-g1-shapes-2",
    "topic_id": "g1-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה צלעות למחומש?",
    "options": [
      "$6$",
      "$4$",
      "$3$",
      "$5$"
    ],
    "correct_index": 3,
    "explanation": "למחומש יש 5 צלעות."
  },
  {
    "id": "q-q-g1-shapes-3",
    "topic_id": "g1-shapes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה קודקודים למשולש?",
    "options": [
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "correct_index": 2,
    "explanation": "למשולש יש 3 קודקודים (נקודות שבהן נפגשות הצלעות)."
  },
  {
    "id": "q-q-g1-shapes-4",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה קודקודים לריבוע?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$3$"
    ],
    "correct_index": 2,
    "explanation": "לריבוע יש 4 קודקודים (נקודות שבהן נפגשות הצלעות)."
  },
  {
    "id": "q-q-g1-shapes-5",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ריבוע הוא גם סוג של:",
    "options": [
      "משולש",
      "עיגול",
      "מלבן",
      "מחומש"
    ],
    "correct_index": 2,
    "explanation": "ריבוע הוא מקרה פרטי של מלבן (עם כל הצלעות שוות), ולכן הוא גם מלבן."
  },
  {
    "id": "q-q-g1-shapes-6",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה נכון לגבי מלבן?",
    "options": [
      "יש לו שני זוגות של צלעות שוות",
      "אין לו קודקודים",
      "יש לו $3$ צלעות",
      "הצלעות שלו עקומות"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא זוגות צלעות שווות."
  },
  {
    "id": "q-q-g1-shapes-7",
    "topic_id": "g1-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "במלבן, הצלעות שנמצאות זו מול זו:",
    "options": [
      "שוות ומקבילות",
      "תמיד באורך שונה",
      "נפגשות בקודקוד",
      "עקומות"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא שווות ומקבילות."
  },
  {
    "id": "q-q-g1-shapes-8",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה צלעות למשולש?",
    "options": [
      "$5$",
      "$3$",
      "$2$",
      "$4$"
    ],
    "correct_index": 1,
    "explanation": "למשולש יש 3 צלעות."
  },
  {
    "id": "q-q-g1-shapes-9",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זוויות ישרות לריבוע?",
    "options": [
      "$1$",
      "$3$",
      "$2$",
      "$4$"
    ],
    "correct_index": 3,
    "explanation": "בריבוע כל 4 הזוויות הן זוויות ישרות ($90^\\circ$)."
  },
  {
    "id": "q-q-g1-shapes-10",
    "topic_id": "g1-shapes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך קוראים לצורה עם $3$ צלעות?",
    "options": [
      "ריבוע",
      "עיגול",
      "מלבן",
      "משולש"
    ],
    "correct_index": 3,
    "explanation": "התשובה הנכונה היא משולש."
  },
  {
    "id": "q-q-g1-shapes-11",
    "topic_id": "g1-shapes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לצורה יש $4$ צלעות שוות ו-$4$ זוויות ישרות. איזו צורה זו?",
    "options": [
      "עיגול",
      "משולש",
      "ריבוע",
      "מחומש"
    ],
    "correct_index": 2,
    "explanation": "הצורה בעלת 4 צלעות שוות וכל הזוויות ישרות היא ריבוע."
  },
  {
    "id": "q-q-g1-shapes-12",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך קוראים למצולע עם $5$ צלעות?",
    "options": [
      "ריבוע",
      "מחומש",
      "משולש",
      "משושה"
    ],
    "correct_index": 1,
    "explanation": "התשובה הנכונה היא מחומש."
  },
  {
    "id": "q-q-g1-shapes-13",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה צלעות לריבוע?",
    "options": [
      "$4$",
      "$5$",
      "$8$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "לריבוע יש 4 צלעות."
  },
  {
    "id": "q-q-g1-shapes-14",
    "topic_id": "g1-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה צלעות למשושה?",
    "options": [
      "$4$",
      "$5$",
      "$8$",
      "$6$"
    ],
    "correct_index": 3,
    "explanation": "למשושה יש 6 צלעות."
  },
  {
    "id": "q-q-g1-shapes-15",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לאיזו מהצורות הבאות יש הכי הרבה צלעות?",
    "options": [
      "משולש",
      "ריבוע",
      "מחומש",
      "מעגל"
    ],
    "correct_index": 2,
    "explanation": "למחומש יש 5 צלעות — יותר מלמשולש (3), לריבוע (4), ולמעגל (0 צלעות)."
  },
  {
    "id": "q-q-g1-shapes-16",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו מהצורות הבאות אינה מצולע?",
    "options": [
      "משולש",
      "עיגול",
      "מלבן",
      "ריבוע"
    ],
    "correct_index": 1,
    "explanation": "עיגול נבנה מקו עקום סגור ולא מצלעות ישרות, ולכן אינו מצולע."
  },
  {
    "id": "q-q-g1-shapes-17",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו צורה עגולה ואין לה קודקודים?",
    "options": [
      "עיגול",
      "ריבוע",
      "מלבן",
      "משולש"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא עיגול."
  },
  {
    "id": "q-q-g1-shapes-18",
    "topic_id": "g1-shapes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו מהצורות הבאות היא מצולע?",
    "options": [
      "ריבוע",
      "עיגול",
      "חצי עיגול",
      "קו עקום"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא ריבוע."
  },
  {
    "id": "q-q-g1-shapes-19",
    "topic_id": "g1-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איך קוראים למשולש שכל $3$ הצלעות שלו שוות?",
    "options": [
      "שווה-צלעות",
      "ישר-זווית",
      "ריבוע",
      "קהה"
    ],
    "correct_index": 0,
    "explanation": "משולש שכל צלעותיו שוות נקרא משולש שווה-צלעות."
  },
  {
    "id": "q-g1-m-1",
    "topic_id": "g1-measure",
    "difficulty": 1,
    "question_text": "שני פסים בנויים מקוביות זהות: באחד $3$ קוביות ובשני $5$ קוביות. איזה פס ארוך יותר?",
    "options": [
      "$5$ קוביות",
      "$3$ קוביות",
      "שווה",
      "לא ניתן לדעת"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא $5$ קוביות.",
    "type": "mcq"
  },
  {
    "id": "q-q-g1-measure-1",
    "topic_id": "g1-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה ארוך יותר: $9$ ס\"מ או $15$ ס\"מ?",
    "options": [
      "$15$ ס\"מ",
      "$9$ ס\"מ",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא 15 ס\"מ."
  },
  {
    "id": "q-q-g1-measure-2",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$250$ מ\"מ הם כמה ס\"מ?",
    "options": [
      "$2500$",
      "$25$",
      "$250$",
      "$2.5$"
    ],
    "correct_index": 1,
    "explanation": "התשובה הנכונה היא $25$."
  },
  {
    "id": "q-q-g1-measure-3",
    "topic_id": "g1-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה ההפרש בין $20$ ס\"מ ל-$5$ ס\"מ?",
    "options": [
      "$15$ ס\"מ",
      "$4$ ס\"מ",
      "$25$ ס\"מ",
      "$100$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא 15 ס\"מ."
  },
  {
    "id": "q-q-g1-measure-4",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חצי מטר הוא כמה ס\"מ?",
    "options": [
      "$5$",
      "$50$",
      "$25$",
      "$500$"
    ],
    "correct_index": 1,
    "explanation": "התשובה הנכונה היא $50$."
  },
  {
    "id": "q-q-g1-measure-5",
    "topic_id": "g1-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו מהן היא יחידה למדידת משקל?",
    "options": [
      "ק\"ג",
      "ס\"מ",
      "ליטר",
      "שעה"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא ק\"ג."
  },
  {
    "id": "q-q-g1-measure-6",
    "topic_id": "g1-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה מודדים בעזרת סרגל?",
    "options": [
      "אורך",
      "משקל",
      "זמן",
      "חום"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא אורך."
  },
  {
    "id": "q-q-g1-measure-7",
    "topic_id": "g1-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ארוך יותר: $30$ ס\"מ או $2$ מטר?",
    "options": [
      "$2$ מטר",
      "$30$ ס\"מ",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא 2 מטר."
  },
  {
    "id": "q-q-g1-measure-8",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$40$ ס\"מ הם כמה מטר?",
    "options": [
      "$40$",
      "$0.04$",
      "$0.4$",
      "$4$"
    ],
    "correct_index": 2,
    "explanation": "התשובה הנכונה היא $0.4$."
  },
  {
    "id": "q-q-g1-measure-9",
    "topic_id": "g1-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מאיזה מספר בסרגל מתחילים למדוד?",
    "options": [
      "$1$",
      "$-1$",
      "$0$",
      "$100$"
    ],
    "correct_index": 2,
    "explanation": "בכל מדידת אורך מתחילים לספור מהנקודה $0$."
  },
  {
    "id": "q-q-g1-measure-10",
    "topic_id": "g1-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מחברים קו באורך $7$ ס\"מ וקו באורך $3$ ס\"מ. מה האורך ביחד?",
    "options": [
      "$10$ ס\"מ",
      "$21$ ס\"מ",
      "$4$ ס\"מ",
      "$3$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "מחברים את אורכי הקטעים: $7+3=10$ ס\"מ."
  },
  {
    "id": "q-q-g1-measure-11",
    "topic_id": "g1-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה ארוך יותר: $80$ ס\"מ או $1$ מטר?",
    "options": [
      "$1$ מטר",
      "$80$ ס\"מ",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא 1 מ."
  },
  {
    "id": "q-q-g1-measure-12",
    "topic_id": "g1-measure-cm",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך כל צלע שלו $1$ מטר?",
    "options": [
      "$4$ מטר",
      "$1$ מטר",
      "$2$ מטר",
      "$3$ מטר"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא $4$ כפול אורך הצלע: $4\\times 1=4$ מ'."
  },
  {
    "id": "q-q-g1-measure-13",
    "topic_id": "g1-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה ההפרש בין $12$ ס\"מ ל-$8$ ס\"מ?",
    "options": [
      "$4$ ס\"מ",
      "$20$ ס\"מ",
      "$96$ ס\"מ",
      "$2$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "מחסרים בין האורכים: $12-8=4$ ס\"מ."
  },
  {
    "id": "q-q-g1-measure-14",
    "topic_id": "g1-measure-cm",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$5$ מטר הם כמה ס\"מ?",
    "options": [
      "$500$",
      "$5000$",
      "$50$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא $500$."
  },
  {
    "id": "q-q-g1-measure-15",
    "topic_id": "g1-measure-cm",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$1$ ק\"מ הוא כמה מטר?",
    "options": [
      "$1000$",
      "$100$",
      "$10$",
      "$10000$"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא $1000$."
  },
  {
    "id": "q-q-g1-measure-16",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה מ\"מ בס\"מ?",
    "options": [
      "$1$",
      "$1000$",
      "$10$",
      "$100$"
    ],
    "correct_index": 2,
    "explanation": "בכל סנטימטר יש $10$ מילימטרים."
  },
  {
    "id": "q-q-g1-measure-17",
    "topic_id": "g1-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו מהן היא יחידה למדידת אורך?",
    "options": [
      "מטר",
      "ליטר",
      "ק\"ג",
      "שעה"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא ס\"מ/מטר."
  },
  {
    "id": "q-q-g1-measure-18",
    "topic_id": "g1-measure-cm",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$2$ מטר ועוד $30$ ס\"מ — כמה ס\"מ זה בסך הכול?",
    "options": [
      "$50$",
      "$2300$",
      "$32$",
      "$230$"
    ],
    "correct_index": 3,
    "explanation": "התשובה הנכונה היא $230$."
  },
  {
    "id": "q-q-g1-measure-19",
    "topic_id": "g1-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה ס\"מ יש במטר אחד?",
    "options": [
      "$50$",
      "$10$",
      "$100$",
      "$1000$"
    ],
    "correct_index": 2,
    "explanation": "התשובה הנכונה היא $100$."
  },
  {
    "id": "q-g2-n-1",
    "topic_id": "g2-numbers-1000",
    "difficulty": 1,
    "question_text": "מהו $300+40+2$?",
    "options": [
      "$342$",
      "$324$",
      "$432$",
      "$302$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $300+40+2=342$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g2-numbers-1000-1",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $23$ כמה יחידות?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $23$ היא $3$."
  },
  {
    "id": "q-q-g2-numbers-1000-2",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $24$ כמה יחידות?",
    "options": [
      "$4$",
      "$2$",
      "$5$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $24$ היא $4$."
  },
  {
    "id": "q-q-g2-numbers-1000-3",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $15$ כמה יחידות?",
    "options": [
      "$5$",
      "$1$",
      "$6$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $15$ היא $5$."
  },
  {
    "id": "q-q-g2-numbers-1000-4",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $27$ כמה יחידות?",
    "options": [
      "$7$",
      "$2$",
      "$8$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $27$ היא $7$."
  },
  {
    "id": "q-q-g2-numbers-1000-5",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $75$ כמה יחידות?",
    "options": [
      "$5$",
      "$7$",
      "$6$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $75$ היא $5$."
  },
  {
    "id": "q-q-g2-numbers-1000-6",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $27$ או $30$?",
    "options": [
      "$30$",
      "$27$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $30$ גדול מ-$27$."
  },
  {
    "id": "q-q-g2-numbers-1000-7",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $22$ או $28$?",
    "options": [
      "$28$",
      "$22$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $28$ גדול מ-$22$."
  },
  {
    "id": "q-q-g2-numbers-1000-8",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $66$ כמה יחידות?",
    "options": [
      "$6$",
      "$7$",
      "$5$",
      "$66$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $66$ היא $6$."
  },
  {
    "id": "q-q-g2-numbers-1000-9",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $15$ כמה עשרות?",
    "options": [
      "$1$",
      "$5$",
      "$2$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $15$ היא $1$."
  },
  {
    "id": "q-q-g2-numbers-1000-10",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $86$ כמה יחידות?",
    "options": [
      "$6$",
      "$8$",
      "$7$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $86$ היא $6$."
  },
  {
    "id": "q-q-g2-numbers-1000-11",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $57$ כמה עשרות?",
    "options": [
      "$5$",
      "$7$",
      "$6$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $57$ היא $5$."
  },
  {
    "id": "q-q-g2-numbers-1000-12",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $96$ כמה עשרות?",
    "options": [
      "$9$",
      "$6$",
      "$10$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $96$ היא $9$."
  },
  {
    "id": "q-q-g2-numbers-1000-13",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $23$ כמה עשרות?",
    "options": [
      "$2$",
      "$3$",
      "$1$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $23$ היא $2$."
  },
  {
    "id": "q-q-g2-numbers-1000-14",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $15$ או $9$?",
    "options": [
      "$15$",
      "$9$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $15$ גדול מ-$9$."
  },
  {
    "id": "q-q-g2-numbers-1000-15",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $65$ כמה עשרות?",
    "options": [
      "$6$",
      "$5$",
      "$7$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $65$ היא $6$."
  },
  {
    "id": "q-q-g2-numbers-1000-16",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $66$ או $69$?",
    "options": [
      "$69$",
      "$66$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $69$ גדול מ-$66$."
  },
  {
    "id": "q-q-g2-numbers-1000-17",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $22$ כמה עשרות?",
    "options": [
      "$2$",
      "$3$",
      "$1$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $22$ היא $2$."
  },
  {
    "id": "q-q-g2-numbers-1000-18",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $55$ כמה עשרות?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות במספר $55$ היא $5$."
  },
  {
    "id": "q-q-g2-numbers-1000-19",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $49$ או $52$?",
    "options": [
      "$52$",
      "$49$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $52$ גדול מ-$49$."
  },
  {
    "id": "q-g2-as-1",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "question_text": "מהו $48+25$?",
    "options": [
      "$73$",
      "$63$",
      "$83$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $48+25=73$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g2-add-sub-100-1",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $33+12$.",
    "options": [
      "$40$",
      "$41$",
      "$45$",
      "$38$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $33+12=45$."
  },
  {
    "id": "q-q-g2-add-sub-100-2",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $89-44$.",
    "options": [
      "$38$",
      "$45$",
      "$41$",
      "$40$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $89-44=45$."
  },
  {
    "id": "q-q-g2-add-sub-100-3",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $67$ מדבקות. היא נתנה לחברה $11$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$56$",
      "$78$",
      "$57$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $67$ ומחסירים את מה שנתנו: $67-11=56$."
  },
  {
    "id": "q-q-g2-add-sub-100-4",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $50+25$.",
    "options": [
      "$75$",
      "$68$",
      "$71$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $50+25=75$."
  },
  {
    "id": "q-q-g2-add-sub-100-5",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $82+29$.",
    "options": [
      "$111$",
      "$107$",
      "$106$",
      "$104$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $82+29=111$."
  },
  {
    "id": "q-q-g2-add-sub-100-6",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $66+7$.",
    "options": [
      "$68$",
      "$73$",
      "$66$",
      "$69$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $66+7=73$."
  },
  {
    "id": "q-q-g2-add-sub-100-7",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $62$ מדבקות. היא נתנה לחברה $20$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$42$",
      "$82$",
      "$43$",
      "$41$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $62$ ומחסירים את מה שנתנו: $62-20=42$."
  },
  {
    "id": "q-q-g2-add-sub-100-8",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $6+19$.",
    "options": [
      "$20$",
      "$21$",
      "$18$",
      "$25$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $6+19=25$."
  },
  {
    "id": "q-q-g2-add-sub-100-9",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $93$ מדבקות. היא נתנה לחברה $48$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$45$",
      "$141$",
      "$46$",
      "$44$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $93$ ומחסירים את מה שנתנו: $93-48=45$."
  },
  {
    "id": "q-q-g2-add-sub-100-10",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $93$ מדבקות. היא נתנה לחברה $28$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$65$",
      "$121$",
      "$66$",
      "$64$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $93$ ומחסירים את מה שנתנו: $93-28=65$."
  },
  {
    "id": "q-q-g2-add-sub-100-11",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $35$ מדבקות. היא נתנה לחברה $24$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$11$",
      "$59$",
      "$12$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $35$ ומחסירים את מה שנתנו: $35-24=11$."
  },
  {
    "id": "q-q-g2-add-sub-100-12",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $67-28$.",
    "options": [
      "$39$",
      "$34$",
      "$32$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $67-28=39$."
  },
  {
    "id": "q-q-g2-add-sub-100-13",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $64-40$.",
    "options": [
      "$24$",
      "$19$",
      "$17$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $64-40=24$."
  },
  {
    "id": "q-q-g2-add-sub-100-14",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $80-15$.",
    "options": [
      "$60$",
      "$58$",
      "$61$",
      "$65$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $80-15=65$."
  },
  {
    "id": "q-q-g2-add-sub-100-15",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $99$ מדבקות. היא נתנה לחברה $31$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$68$",
      "$130$",
      "$69$",
      "$67$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $99$ ומחסירים את מה שנתנו: $99-31=68$."
  },
  {
    "id": "q-q-g2-add-sub-100-16",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $31$ מדבקות. היא נתנה לחברה $24$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$7$",
      "$55$",
      "$8$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $31$ ומחסירים את מה שנתנו: $31-24=7$."
  },
  {
    "id": "q-q-g2-add-sub-100-17",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $16$ מדבקות. היא נתנה לחברה $5$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$11$",
      "$21$",
      "$12$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $16$ ומחסירים את מה שנתנו: $16-5=11$."
  },
  {
    "id": "q-q-g2-add-sub-100-18",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $19+47$.",
    "options": [
      "$59$",
      "$61$",
      "$62$",
      "$66$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $19+47=66$."
  },
  {
    "id": "q-q-g2-add-sub-100-19",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $61$ מדבקות. היא נתנה לחברה $19$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$42$",
      "$80$",
      "$43$",
      "$41$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $61$ ומחסירים את מה שנתנו: $61-19=42$."
  },
  {
    "id": "q-g2-md-1",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "question_text": "מהו $4\\times 5$?",
    "options": [
      "$20$",
      "$9$",
      "$15$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $4\\times 5=20$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g2-mul-div-intro-1",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $110\\div 11$?",
    "options": [
      "$6$",
      "$10$",
      "$3$",
      "$5$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $110\\div 11=10$."
  },
  {
    "id": "q-q-g2-mul-div-intro-2",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $2\\times 8$?",
    "options": [
      "$11$",
      "$12$",
      "$16$",
      "$9$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $2\\times 8=16$."
  },
  {
    "id": "q-q-g2-mul-div-intro-3",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $10\\times 7$?",
    "options": [
      "$66$",
      "$65$",
      "$70$",
      "$63$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $10\\times 7=70$."
  },
  {
    "id": "q-q-g2-mul-div-intro-4",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $12\\times 2$?",
    "options": [
      "$20$",
      "$24$",
      "$19$",
      "$17$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $12\\times 2=24$."
  },
  {
    "id": "q-q-g2-mul-div-intro-5",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $45\\div 9$?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $45\\div 9=5$."
  },
  {
    "id": "q-q-g2-mul-div-intro-6",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $25\\div 5$?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $25\\div 5=5$."
  },
  {
    "id": "q-q-g2-mul-div-intro-7",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $6\\times 2$?",
    "options": [
      "$5$",
      "$8$",
      "$12$",
      "$7$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $6\\times 2=12$."
  },
  {
    "id": "q-q-g2-mul-div-intro-8",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $63\\div 9$?",
    "options": [
      "$0$",
      "$2$",
      "$7$",
      "$3$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $63\\div 9=7$."
  },
  {
    "id": "q-q-g2-mul-div-intro-9",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $4\\times 2$?",
    "options": [
      "$3$",
      "$8$",
      "$1$",
      "$4$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $4\\times 2=8$."
  },
  {
    "id": "q-q-g2-mul-div-intro-10",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $72\\div 12$?",
    "options": [
      "$6$",
      "$7$",
      "$5$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $72\\div 12=6$."
  },
  {
    "id": "q-q-g2-mul-div-intro-11",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $4\\times 7$?",
    "options": [
      "$24$",
      "$23$",
      "$28$",
      "$21$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $4\\times 7=28$."
  },
  {
    "id": "q-q-g2-mul-div-intro-12",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $12\\times 10$?",
    "options": [
      "$115$",
      "$116$",
      "$113$",
      "$120$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $12\\times 10=120$."
  },
  {
    "id": "q-q-g2-mul-div-intro-13",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $7\\times 2$?",
    "options": [
      "$9$",
      "$14$",
      "$10$",
      "$7$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $7\\times 2=14$."
  },
  {
    "id": "q-q-g2-mul-div-intro-14",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $6\\div 2$?",
    "options": [
      "$3$",
      "$4$",
      "$2$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $6\\div 2=3$."
  },
  {
    "id": "q-q-g2-mul-div-intro-15",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $5\\times 9$?",
    "options": [
      "$38$",
      "$40$",
      "$41$",
      "$45$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $5\\times 9=45$."
  },
  {
    "id": "q-q-g2-mul-div-intro-16",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $4\\times 3$?",
    "options": [
      "$7$",
      "$12$",
      "$5$",
      "$8$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $4\\times 3=12$."
  },
  {
    "id": "q-q-g2-mul-div-intro-17",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $11\\times 2$?",
    "options": [
      "$22$",
      "$15$",
      "$17$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $11\\times 2=22$."
  },
  {
    "id": "q-q-g2-mul-div-intro-18",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $7\\times 3$?",
    "options": [
      "$14$",
      "$16$",
      "$17$",
      "$21$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $7\\times 3=21$."
  },
  {
    "id": "q-q-g2-mul-div-intro-19",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $15\\div 3$?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $15\\div 3=5$."
  },
  {
    "id": "q-g2-fr-1",
    "topic_id": "g2-fractions-half",
    "difficulty": 2,
    "question_text": "חצי מ-$8$ הוא:",
    "options": [
      "$4$",
      "$2$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $8:2=4$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g2-fractions-half-9",
    "topic_id": "g2-fractions-half",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עוגה חולקה ל-$4$ חלקים שווים, ולקחנו שני חלקים. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$\\frac{2}{4}$",
      "$\\frac{4}{2}$",
      "$2$",
      "$\\frac{2}{6}$"
    ],
    "correct_index": 0,
    "explanation": "2 מתוך 4 נכתב כשבר $\\frac{2}{4}$."
  },
  {
    "id": "q-q-g2-fractions-half-12",
    "topic_id": "g2-fractions-half",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{4}$ מ-$12$?",
    "options": [
      "$3$",
      "$6$",
      "$2$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{4}$ מ-$12$ הוא $\\frac{1}{4}\\times 12=3$."
  },
  {
    "id": "q-q-g2-fractions-half-14",
    "topic_id": "g2-fractions-half",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עוגה חולקה ל-$2$ חלקים שווים, ולקחנו חלק אחד. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$\\frac{2}{1}$",
      "$\\frac{1}{1}$",
      "$\\frac{1}{2}$",
      "$1$"
    ],
    "correct_index": 2,
    "explanation": "1 מתוך 2 נכתב כשבר $\\frac{1}{2}$."
  },
  {
    "id": "q-q-g2-fractions-half-15",
    "topic_id": "g2-fractions-half",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עוגה חולקה ל-$4$ חלקים שווים, ולקחנו שלושה חלקים. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$\\frac{3}{4}$",
      "$3$",
      "$\\frac{4}{3}$",
      "$\\frac{1}{3}$"
    ],
    "correct_index": 0,
    "explanation": "3 מתוך 4 נכתב כשבר $\\frac{3}{4}$."
  },
  {
    "id": "q-q-g2-fractions-half-18",
    "topic_id": "g2-fractions-half",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עוגה חולקה ל-$4$ חלקים שווים, ולקחנו חלק אחד. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$\\frac{1}{1}$",
      "$\\frac{4}{1}$",
      "$\\frac{1}{4}$",
      "$1$"
    ],
    "correct_index": 2,
    "explanation": "1 מתוך 4 נכתב כשבר $\\frac{1}{4}$."
  },
  {
    "id": "q-g2-sm-1",
    "topic_id": "g2-shapes-measure",
    "difficulty": 1,
    "question_text": "מלבן באורך $5$ ס\\\"מ ורוחב $3$ ס\\\"מ. היקפו:",
    "options": [
      "$16$ ס\\\"מ",
      "$15$ ס\\\"מ",
      "$8$ ס\\\"מ",
      "$20$ ס\\\"מ"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2(5+3)=16$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g2-shapes-measure-1",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו מהצורות הבאות אינה מצולע?",
    "options": [
      "עיגול",
      "מלבן",
      "ריבוע",
      "משולש"
    ],
    "correct_index": 0,
    "explanation": "עיגול נבנה מקו עקום סגור ולא מצלעות ישרות, ולכן אינו מצולע."
  },
  {
    "id": "q-q-g2-shapes-measure-2",
    "topic_id": "g2-shapes-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לצורה יש $4$ צלעות שוות ו-$4$ זוויות ישרות. איזו צורה זו?",
    "options": [
      "מחומש",
      "משולש",
      "עיגול",
      "ריבוע"
    ],
    "correct_index": 3,
    "explanation": "הצורה בעלת 4 צלעות שוות וכל הזוויות ישרות היא ריבוע."
  },
  {
    "id": "q-q-g2-shapes-measure-3",
    "topic_id": "g2-shapes-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה קודקודים למשולש?",
    "options": [
      "$4$",
      "$2$",
      "$5$",
      "$3$"
    ],
    "correct_index": 3,
    "explanation": "למשולש יש 3 קודקודים (נקודות שבהן נפגשות הצלעות)."
  },
  {
    "id": "q-q-g2-shapes-measure-4",
    "topic_id": "g2-shapes-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה צלעות למשושה?",
    "options": [
      "$8$",
      "$5$",
      "$4$",
      "$6$"
    ],
    "correct_index": 3,
    "explanation": "למשושה יש 6 צלעות."
  },
  {
    "id": "q-q-g2-shapes-measure-5",
    "topic_id": "g2-shapes-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה צלעות למחומש?",
    "options": [
      "$5$",
      "$3$",
      "$6$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "למחומש יש 5 צלעות."
  },
  {
    "id": "q-q-g2-shapes-measure-6",
    "topic_id": "g2-shapes-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה אלכסונים לריבוע?",
    "options": [
      "$1$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "correct_index": 3,
    "explanation": "לריבוע (וגם למלבן) יש $2$ אלכסונים."
  },
  {
    "id": "q-q-g2-shapes-measure-7",
    "topic_id": "g2-shapes-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "במלבן, הצלעות שנמצאות זו מול זו:",
    "options": [
      "שוות ומקבילות",
      "תמיד באורך שונה",
      "נפגשות בקודקוד",
      "עקומות"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא שווות ומקבילות."
  },
  {
    "id": "q-q-g2-shapes-measure-8",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך קוראים למצולע עם $5$ צלעות?",
    "options": [
      "משושה",
      "מחומש",
      "משולש",
      "ריבוע"
    ],
    "correct_index": 1,
    "explanation": "התשובה הנכונה היא מחומש."
  },
  {
    "id": "q-q-g2-shapes-measure-9",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו מהצורות הבאות היא מצולע?",
    "options": [
      "ריבוע",
      "עיגול",
      "חצי עיגול",
      "קו עקום"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא ריבוע."
  },
  {
    "id": "q-q-g2-shapes-measure-10",
    "topic_id": "g2-shapes-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה צלעות למלבן?",
    "options": [
      "$3$",
      "$5$",
      "$6$",
      "$4$"
    ],
    "correct_index": 3,
    "explanation": "למלבן יש 4 צלעות."
  },
  {
    "id": "q-q-g2-shapes-measure-11",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ריבוע הוא גם סוג של:",
    "options": [
      "עיגול",
      "מחומש",
      "מלבן",
      "משולש"
    ],
    "correct_index": 2,
    "explanation": "ריבוע הוא מקרה פרטי של מלבן (עם כל הצלעות שוות), ולכן הוא גם מלבן."
  },
  {
    "id": "q-q-g2-shapes-measure-12",
    "topic_id": "g2-shapes-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זוויות יש למשולש?",
    "options": [
      "$3$",
      "$4$",
      "$2$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "סכום שלוש הזוויות בכל משולש הוא תמיד $180^\\circ$."
  },
  {
    "id": "q-q-g2-shapes-measure-13",
    "topic_id": "g2-shapes-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איך קוראים למשולש שכל $3$ הצלעות שלו שוות?",
    "options": [
      "ישר-זווית",
      "שווה-צלעות",
      "ריבוע",
      "קהה"
    ],
    "correct_index": 1,
    "explanation": "משולש שכל צלעותיו שוות נקרא משולש שווה-צלעות."
  },
  {
    "id": "q-q-g2-shapes-measure-14",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה צלעות לריבוע?",
    "options": [
      "$5$",
      "$8$",
      "$4$",
      "$3$"
    ],
    "correct_index": 2,
    "explanation": "לריבוע יש 4 צלעות."
  },
  {
    "id": "q-q-g2-shapes-measure-15",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה נכון לגבי מלבן?",
    "options": [
      "יש לו שני זוגות של צלעות שוות",
      "אין לו קודקודים",
      "יש לו $3$ צלעות",
      "הצלעות שלו עקומות"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא זוגות צלעות שווות."
  },
  {
    "id": "q-q-g2-shapes-measure-16",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה קודקודים לריבוע?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$3$"
    ],
    "correct_index": 1,
    "explanation": "לריבוע יש 4 קודקודים (נקודות שבהן נפגשות הצלעות)."
  },
  {
    "id": "q-q-g2-shapes-measure-17",
    "topic_id": "g2-shapes-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך קוראים לצורה עם $3$ צלעות?",
    "options": [
      "משולש",
      "ריבוע",
      "מלבן",
      "עיגול"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא משולש."
  },
  {
    "id": "q-q-g2-shapes-measure-18",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה צלעות למשולש?",
    "options": [
      "$3$",
      "$2$",
      "$5$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "למשולש יש 3 צלעות."
  },
  {
    "id": "q-q-g2-shapes-measure-19",
    "topic_id": "g2-shapes-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו צורה עגולה ואין לה קודקודים?",
    "options": [
      "עיגול",
      "ריבוע",
      "מלבן",
      "משולש"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא עיגול."
  },
  {
    "id": "q-g2-d-1",
    "topic_id": "g2-data",
    "difficulty": 1,
    "question_text": "בטבלה: בנים=$3$, בנות=$5$. כמה ילדים בסה\\\"כ?",
    "options": [
      "$8$",
      "$5$",
      "$3$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $3+5=8$.",
    "type": "mcq"
  },
  {
    "id": "q-g3-n-1",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "question_text": "עגל את $3{,}642$ לעשרות הקרובות:",
    "options": [
      "$3{,}600$",
      "$3{,}640$",
      "$3{,}700$",
      "$4{,}000$"
    ],
    "correct_index": 1,
    "explanation": "ספרת היחידות היא $2$, קטנה מ-$5$, לכן מעגלים כלפי מטה ל-$3{,}640$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g3-numbers-10000-1",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $281$ כמה מאות?",
    "options": [
      "$2$",
      "$1$",
      "$8$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $281$ היא $2$."
  },
  {
    "id": "q-q-g3-numbers-10000-2",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $513$ כמה מאות?",
    "options": [
      "$5$",
      "$1$",
      "$3$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $513$ היא $5$."
  },
  {
    "id": "q-q-g3-numbers-10000-3",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $507$ כמה מאות?",
    "options": [
      "$5$",
      "$0$",
      "$7$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $507$ היא $5$."
  },
  {
    "id": "q-q-g3-numbers-10000-4",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $936$ כמה מאות?",
    "options": [
      "$9$",
      "$3$",
      "$6$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $936$ היא $9$."
  },
  {
    "id": "q-q-g3-numbers-10000-5",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $761$ או $767$?",
    "options": [
      "$767$",
      "$761$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $767$ גדול מ-$761$."
  },
  {
    "id": "q-q-g3-numbers-10000-6",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $352$ או $358$?",
    "options": [
      "$358$",
      "$352$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $358$ גדול מ-$352$."
  },
  {
    "id": "q-q-g3-numbers-10000-7",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $318$ או $324$?",
    "options": [
      "$324$",
      "$318$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $324$ גדול מ-$318$."
  },
  {
    "id": "q-q-g3-numbers-10000-8",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $367$ או $364$?",
    "options": [
      "$367$",
      "$364$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $367$ גדול מ-$364$."
  },
  {
    "id": "q-q-g3-numbers-10000-9",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $203$ כמה מאות?",
    "options": [
      "$2$",
      "$0$",
      "$3$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $203$ היא $2$."
  },
  {
    "id": "q-q-g3-numbers-10000-10",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $447$ או $450$?",
    "options": [
      "$450$",
      "$447$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $450$ גדול מ-$447$."
  },
  {
    "id": "q-q-g3-numbers-10000-11",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $615$ כמה מאות?",
    "options": [
      "$6$",
      "$1$",
      "$5$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $615$ היא $6$."
  },
  {
    "id": "q-q-g3-numbers-10000-12",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $12$ או $9$?",
    "options": [
      "$12$",
      "$9$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $12$ גדול מ-$9$."
  },
  {
    "id": "q-q-g3-numbers-10000-13",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $478$ כמה מאות?",
    "options": [
      "$4$",
      "$7$",
      "$8$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $478$ היא $4$."
  },
  {
    "id": "q-q-g3-numbers-10000-14",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $278$ או $281$?",
    "options": [
      "$281$",
      "$278$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $281$ גדול מ-$278$."
  },
  {
    "id": "q-q-g3-numbers-10000-15",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $919$ כמה מאות?",
    "options": [
      "$9$",
      "$1$",
      "$10$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $919$ היא $9$."
  },
  {
    "id": "q-q-g3-numbers-10000-16",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $899$ או $896$?",
    "options": [
      "$899$",
      "$896$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $899$ גדול מ-$896$."
  },
  {
    "id": "q-q-g3-numbers-10000-17",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר $617$ כמה מאות?",
    "options": [
      "$6$",
      "$1$",
      "$7$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $617$ היא $6$."
  },
  {
    "id": "q-q-g3-numbers-10000-18",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה גדול: $936$ או $942$?",
    "options": [
      "$942$",
      "$936$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $942$ גדול מ-$936$."
  },
  {
    "id": "q-q-g3-numbers-10000-19",
    "topic_id": "g3-numbers-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במספר $52$ כמה יחידות?",
    "options": [
      "$2$",
      "$5$",
      "$3$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות במספר $52$ היא $2$."
  },
  {
    "id": "q-g3-as-1",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "question_text": "מהו $1{,}250+730$?",
    "options": [
      "$1{,}980$",
      "$1{,}880$",
      "$2{,}000$",
      "$1{,}950$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $1250+730=1980$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g3-add-sub-large-1",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $5561-4311$.",
    "options": [
      "$1245$",
      "$1246$",
      "$1243$",
      "$1250$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $5561-4311=1250$."
  },
  {
    "id": "q-q-g3-add-sub-large-2",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $1701+2347$.",
    "options": [
      "$4044$",
      "$4041$",
      "$4048$",
      "$4043$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $1701+2347=4048$."
  },
  {
    "id": "q-q-g3-add-sub-large-3",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $2166-932$.",
    "options": [
      "$1230$",
      "$1234$",
      "$1227$",
      "$1229$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $2166-932=1234$."
  },
  {
    "id": "q-q-g3-add-sub-large-4",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $7207$ מדבקות. היא נתנה לחברה $114$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$7{,}093$",
      "$7{,}321$",
      "$7{,}094$",
      "$7{,}092$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $7207$ ומחסירים את מה שנתנו: $7207-114=7093$."
  },
  {
    "id": "q-q-g3-add-sub-large-5",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $4701$ מדבקות. היא נתנה לחברה $3905$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$796$",
      "$8{,}606$",
      "$797$",
      "$795$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $4701$ ומחסירים את מה שנתנו: $4701-3905=796$."
  },
  {
    "id": "q-q-g3-add-sub-large-6",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $293+4598$.",
    "options": [
      "$4887$",
      "$4884$",
      "$4891$",
      "$4886$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $293+4598=4891$."
  },
  {
    "id": "q-q-g3-add-sub-large-7",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $9751$ מדבקות. היא נתנה לחברה $1121$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$8{,}630$",
      "$10{,}872$",
      "$8{,}631$",
      "$8{,}629$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $9751$ ומחסירים את מה שנתנו: $9751-1121=8630$."
  },
  {
    "id": "q-q-g3-add-sub-large-8",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $3084-2293$.",
    "options": [
      "$784$",
      "$786$",
      "$787$",
      "$791$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $3084-2293=791$."
  },
  {
    "id": "q-q-g3-add-sub-large-9",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $6124-1801$.",
    "options": [
      "$4319$",
      "$4318$",
      "$4323$",
      "$4316$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $6124-1801=4323$."
  },
  {
    "id": "q-q-g3-add-sub-large-10",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $8133+2451$.",
    "options": [
      "$10580$",
      "$10577$",
      "$10579$",
      "$10584$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $8133+2451=10584$."
  },
  {
    "id": "q-q-g3-add-sub-large-11",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $9454+2917$.",
    "options": [
      "$12367$",
      "$12371$",
      "$12366$",
      "$12364$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $9454+2917=12371$."
  },
  {
    "id": "q-q-g3-add-sub-large-12",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $5939+2794$.",
    "options": [
      "$8729$",
      "$8728$",
      "$8733$",
      "$8726$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $5939+2794=8733$."
  },
  {
    "id": "q-q-g3-add-sub-large-13",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $2561$ מדבקות. היא נתנה לחברה $1736$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$825$",
      "$4{,}297$",
      "$826$",
      "$824$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $2561$ ומחסירים את מה שנתנו: $2561-1736=825$."
  },
  {
    "id": "q-q-g3-add-sub-large-14",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $4538-3964$.",
    "options": [
      "$569$",
      "$567$",
      "$574$",
      "$570$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $4538-3964=574$."
  },
  {
    "id": "q-q-g3-add-sub-large-15",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $7599$ מדבקות. היא נתנה לחברה $3871$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$3{,}728$",
      "$11{,}470$",
      "$3{,}729$",
      "$3{,}727$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $7599$ ומחסירים את מה שנתנו: $7599-3871=3728$."
  },
  {
    "id": "q-q-g3-add-sub-large-16",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $9258-1630$.",
    "options": [
      "$7628$",
      "$7623$",
      "$7624$",
      "$7621$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $9258-1630=7628$."
  },
  {
    "id": "q-q-g3-add-sub-large-17",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $9025-4419$.",
    "options": [
      "$4599$",
      "$4601$",
      "$4606$",
      "$4602$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $9025-4419=4606$."
  },
  {
    "id": "q-q-g3-add-sub-large-18",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חשבו: $6916-3503$.",
    "options": [
      "$3409$",
      "$3406$",
      "$3408$",
      "$3413$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $6916-3503=3413$."
  },
  {
    "id": "q-q-g3-add-sub-large-19",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לנועה יש $2166$ מדבקות. היא נתנה לחברה $932$ מדבקות. כמה מדבקות נשארו לה?",
    "options": [
      "$1{,}234$",
      "$3{,}098$",
      "$1{,}235$",
      "$1{,}233$"
    ],
    "correct_index": 0,
    "explanation": "מתחילים עם $2166$ ומחסירים את מה שנתנו: $2166-932=1234$."
  },
  {
    "id": "q-g3-md-1",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "question_text": "מהו $7\\times 8$?",
    "options": [
      "$56$",
      "$54$",
      "$63$",
      "$48$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $7\\times 8=56$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g3-mul-div-100-1",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $36\\div 4$?",
    "options": [
      "$9$",
      "$5$",
      "$4$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $36\\div 4=9$."
  },
  {
    "id": "q-q-g3-mul-div-100-2",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $11\\times 4$?",
    "options": [
      "$44$",
      "$39$",
      "$37$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $11\\times 4=44$."
  },
  {
    "id": "q-q-g3-mul-div-100-3",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $8\\times 8$?",
    "options": [
      "$59$",
      "$60$",
      "$64$",
      "$57$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $8\\times 8=64$."
  },
  {
    "id": "q-q-g3-mul-div-100-4",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $7\\times 6$?",
    "options": [
      "$42$",
      "$37$",
      "$38$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $7\\times 6=42$."
  },
  {
    "id": "q-q-g3-mul-div-100-5",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $9\\times 4$?",
    "options": [
      "$36$",
      "$29$",
      "$32$",
      "$31$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $9\\times 4=36$."
  },
  {
    "id": "q-q-g3-mul-div-100-6",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $10\\div 2$?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $10\\div 2=5$."
  },
  {
    "id": "q-q-g3-mul-div-100-7",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $49\\div 7$?",
    "options": [
      "$3$",
      "$2$",
      "$7$",
      "$0$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $49\\div 7=7$."
  },
  {
    "id": "q-q-g3-mul-div-100-8",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $21\\div 3$?",
    "options": [
      "$0$",
      "$7$",
      "$3$",
      "$2$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $21\\div 3=7$."
  },
  {
    "id": "q-q-g3-mul-div-100-9",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $10\\times 5$?",
    "options": [
      "$45$",
      "$50$",
      "$46$",
      "$43$"
    ],
    "correct_index": 1,
    "explanation": "החישוב: $10\\times 5=50$."
  },
  {
    "id": "q-q-g3-mul-div-100-10",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $36\\div 6$?",
    "options": [
      "$6$",
      "$7$",
      "$5$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $36\\div 6=6$."
  },
  {
    "id": "q-q-g3-mul-div-100-11",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $24\\div 6$?",
    "options": [
      "$4$",
      "$5$",
      "$3$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $24\\div 6=4$."
  },
  {
    "id": "q-q-g3-mul-div-100-12",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $50\\div 5$?",
    "options": [
      "$10$",
      "$5$",
      "$3$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $50\\div 5=10$."
  },
  {
    "id": "q-q-g3-mul-div-100-13",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $35\\div 7$?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $35\\div 7=5$."
  },
  {
    "id": "q-q-g3-mul-div-100-14",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $54\\div 9$?",
    "options": [
      "$6$",
      "$7$",
      "$5$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $54\\div 9=6$."
  },
  {
    "id": "q-q-g3-mul-div-100-15",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $7\\times 5$?",
    "options": [
      "$31$",
      "$30$",
      "$28$",
      "$35$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $7\\times 5=35$."
  },
  {
    "id": "q-q-g3-mul-div-100-16",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $18\\div 6$?",
    "options": [
      "$3$",
      "$4$",
      "$2$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $18\\div 6=3$."
  },
  {
    "id": "q-q-g3-mul-div-100-17",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $80\\div 10$?",
    "options": [
      "$1$",
      "$4$",
      "$8$",
      "$3$"
    ],
    "correct_index": 2,
    "explanation": "החישוב: $80\\div 10=8$."
  },
  {
    "id": "q-q-g3-mul-div-100-18",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $12\\times 3$?",
    "options": [
      "$29$",
      "$31$",
      "$32$",
      "$36$"
    ],
    "correct_index": 3,
    "explanation": "החישוב: $12\\times 3=36$."
  },
  {
    "id": "q-q-g3-mul-div-100-19",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $12\\div 3$?",
    "options": [
      "$4$",
      "$5$",
      "$3$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $12\\div 3=4$."
  },
  {
    "id": "q-g3-fr-1",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "question_text": "איזה שבר גדול יותר: $\\frac{1}{2}$ או $\\frac{1}{5}$?",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{5}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ככל שהמכנה קטן יותר — השבר גדול יותר.",
    "type": "mcq"
  },
  {
    "id": "q-q-g3-fractions-unit-3",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פיצה חולקה ל-$6$ חלקים שווים, ולקחנו חלק אחד. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$1$",
      "$\\frac{6}{1}$",
      "$\\frac{1}{1}$",
      "$\\frac{1}{6}$"
    ],
    "correct_index": 3,
    "explanation": "1 מתוך 6 נכתב כשבר $\\frac{1}{6}$."
  },
  {
    "id": "q-q-g3-fractions-unit-7",
    "topic_id": "g3-fractions-unit",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{1}{6}$ או $\\frac{1}{4}$?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{6}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "הופכים למכנה משותף או ממירים לעשרוני כדי להשוות: $\\frac{1}{4}$ גדול יותר."
  },
  {
    "id": "q-q-g3-fractions-unit-8",
    "topic_id": "g3-fractions-unit",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{2}$ מ-$10$?",
    "options": [
      "$4$",
      "$2$",
      "$5$",
      "$10$"
    ],
    "correct_index": 2,
    "explanation": "$\\frac{1}{2}$ מ-$10$ הוא $\\frac{1}{2}\\times 10=5$."
  },
  {
    "id": "q-q-g3-fractions-unit-13",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פיצה חולקה ל-$4$ חלקים שווים, ולקחנו חלק אחד. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$\\frac{4}{1}$",
      "$\\frac{1}{1}$",
      "$1$",
      "$\\frac{1}{4}$"
    ],
    "correct_index": 3,
    "explanation": "1 מתוך 4 נכתב כשבר $\\frac{1}{4}$."
  },
  {
    "id": "q-q-g3-fractions-unit-16",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פיצה חולקה ל-$2$ חלקים שווים, ולקחנו חלק אחד. איזה שבר מתאר את מה שלקחנו?",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{1}$",
      "$\\frac{2}{1}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "1 מתוך 2 נכתב כשבר $\\frac{1}{2}$."
  },
  {
    "id": "q-g3-geo-1",
    "topic_id": "g3-geometry",
    "difficulty": 2,
    "question_text": "זווית ישרה היא:",
    "options": [
      "$90^\\circ$",
      "$45^\\circ$",
      "$180^\\circ$",
      "$60^\\circ$"
    ],
    "correct_index": 0,
    "explanation": "זווית ישרה = $90^\\circ$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g3-geometry-1",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $7$ וברוחב $8$?",
    "options": [
      "$56$",
      "$30$",
      "$15$",
      "$63$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $7\\times 8=56$."
  },
  {
    "id": "q-q-g3-geometry-2",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $6$ וברוחב $2$?",
    "options": [
      "$12$",
      "$16$",
      "$8$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $6\\times 2=12$."
  },
  {
    "id": "q-q-g3-geometry-3",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $10$ וברוחב $9$?",
    "options": [
      "$90$",
      "$38$",
      "$19$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $10\\times 9=90$."
  },
  {
    "id": "q-q-g3-geometry-4",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $2$?",
    "options": [
      "$4$",
      "$8$",
      "$6$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $2^2=4$."
  },
  {
    "id": "q-q-g3-geometry-5",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $5$?",
    "options": [
      "$20$",
      "$25$",
      "$10$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 5=20$."
  },
  {
    "id": "q-q-g3-geometry-6",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $9$?",
    "options": [
      "$36$",
      "$81$",
      "$18$",
      "$27$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 9=36$."
  },
  {
    "id": "q-q-g3-geometry-7",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $3$ וברוחב $6$?",
    "options": [
      "$18$",
      "$9$",
      "$21$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $3\\times 6=18$."
  },
  {
    "id": "q-q-g3-geometry-8",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $7$?",
    "options": [
      "$49$",
      "$28$",
      "$14$",
      "$56$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $7^2=49$."
  },
  {
    "id": "q-q-g3-geometry-9",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $3$?",
    "options": [
      "$9$",
      "$12$",
      "$6$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $3^2=9$."
  },
  {
    "id": "q-q-g3-geometry-10",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $2$ וברוחב $2$?",
    "options": [
      "$8$",
      "$4$",
      "$10$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(2+2)=8$."
  },
  {
    "id": "q-q-g3-geometry-11",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $11$?",
    "options": [
      "$121$",
      "$44$",
      "$22$",
      "$132$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $11^2=121$."
  },
  {
    "id": "q-q-g3-geometry-12",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $11$ וברוחב $5$?",
    "options": [
      "$32$",
      "$55$",
      "$16$",
      "$34$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(11+5)=32$."
  },
  {
    "id": "q-q-g3-geometry-13",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $7$ וברוחב $9$?",
    "options": [
      "$63$",
      "$32$",
      "$16$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $7\\times 9=63$."
  },
  {
    "id": "q-q-g3-geometry-14",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $7$ וברוחב $4$?",
    "options": [
      "$28$",
      "$22$",
      "$11$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $7\\times 4=28$."
  },
  {
    "id": "q-q-g3-geometry-15",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $10$ וברוחב $5$?",
    "options": [
      "$50$",
      "$30$",
      "$15$",
      "$60$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $10\\times 5=50$."
  },
  {
    "id": "q-q-g3-geometry-16",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $5$ וברוחב $7$?",
    "options": [
      "$35$",
      "$24$",
      "$12$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $5\\times 7=35$."
  },
  {
    "id": "q-q-g3-geometry-17",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $9$ וברוחב $5$?",
    "options": [
      "$45$",
      "$28$",
      "$14$",
      "$54$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $9\\times 5=45$."
  },
  {
    "id": "q-q-g3-geometry-18",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $3$?",
    "options": [
      "$12$",
      "$9$",
      "$6$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 3=12$."
  },
  {
    "id": "q-q-g3-geometry-19",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $9$?",
    "options": [
      "$81$",
      "$36$",
      "$18$",
      "$90$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $9^2=81$."
  },
  {
    "id": "q-g3-ar-1",
    "topic_id": "g3-area",
    "difficulty": 2,
    "question_text": "מה השטח של מלבן באורך $6$ וברוחב $4$?",
    "options": [
      "$24$",
      "$20$",
      "$10$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $6\\times 4=24$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g3-area-1",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $11$ וברוחב $4$?",
    "options": [
      "$44$",
      "$30$",
      "$15$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $11\\times 4=44$."
  },
  {
    "id": "q-q-g3-area-2",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $3$ וברוחב $2$?",
    "options": [
      "$6$",
      "$10$",
      "$5$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $3\\times 2=6$."
  },
  {
    "id": "q-q-g3-area-3",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $4$?",
    "options": [
      "$16$",
      "$8$",
      "$12$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 4=16$."
  },
  {
    "id": "q-q-g3-area-4",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $5$?",
    "options": [
      "$25$",
      "$20$",
      "$10$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $5^2=25$."
  },
  {
    "id": "q-q-g3-area-5",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $11$ וברוחב $5$?",
    "options": [
      "$55$",
      "$32$",
      "$16$",
      "$66$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $11\\times 5=55$."
  },
  {
    "id": "q-q-g3-area-6",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $3$ וברוחב $3$?",
    "options": [
      "$12$",
      "$9$",
      "$6$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(3+3)=12$."
  },
  {
    "id": "q-q-g3-area-7",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $6$ וברוחב $8$?",
    "options": [
      "$28$",
      "$48$",
      "$14$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(6+8)=28$."
  },
  {
    "id": "q-q-g3-area-8",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $4$ וברוחב $4$?",
    "options": [
      "$16$",
      "$8$",
      "$20$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $4\\times 4=16$."
  },
  {
    "id": "q-q-g3-area-9",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $3$ וברוחב $8$?",
    "options": [
      "$22$",
      "$24$",
      "$11$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(3+8)=22$."
  },
  {
    "id": "q-q-g3-area-10",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $7$ וברוחב $5$?",
    "options": [
      "$35$",
      "$24$",
      "$12$",
      "$42$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $7\\times 5=35$."
  },
  {
    "id": "q-q-g3-area-11",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $8$?",
    "options": [
      "$32$",
      "$64$",
      "$16$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 8=32$."
  },
  {
    "id": "q-q-g3-area-12",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $7$ וברוחב $9$?",
    "options": [
      "$63$",
      "$32$",
      "$16$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $7\\times 9=63$."
  },
  {
    "id": "q-q-g3-area-13",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $11$ וברוחב $6$?",
    "options": [
      "$34$",
      "$66$",
      "$17$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(11+6)=34$."
  },
  {
    "id": "q-q-g3-area-14",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $9$ וברוחב $3$?",
    "options": [
      "$24$",
      "$27$",
      "$12$",
      "$26$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(9+3)=24$."
  },
  {
    "id": "q-q-g3-area-16",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $10$ וברוחב $2$?",
    "options": [
      "$20$",
      "$24$",
      "$12$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $10\\times 2=20$."
  },
  {
    "id": "q-q-g3-area-17",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $5$ וברוחב $6$?",
    "options": [
      "$30$",
      "$22$",
      "$11$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $5\\times 6=30$."
  },
  {
    "id": "q-q-g3-area-18",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $11$ וברוחב $9$?",
    "options": [
      "$40$",
      "$99$",
      "$20$",
      "$42$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(11+9)=40$."
  },
  {
    "id": "q-q-g3-area-19",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $2$ וברוחב $8$?",
    "options": [
      "$20$",
      "$16$",
      "$10$",
      "$22$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(2+8)=20$."
  },
  {
    "id": "q-g4-ln-1",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "question_text": "מהו $25\\times 4$?",
    "options": [
      "$100$",
      "$50$",
      "$125$",
      "$80$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $25\\times 4=100$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g4-large-numbers-1",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $752$ או $746$?",
    "options": [
      "$752$",
      "$746$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $752$ גדול מ-$746$."
  },
  {
    "id": "q-q-g4-large-numbers-2",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $636$?",
    "options": [
      "$6$",
      "$3$",
      "$7$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $636$ היא $6$."
  },
  {
    "id": "q-q-g4-large-numbers-3",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $4{,}180$ או $4{,}183$?",
    "options": [
      "$4{,}183$",
      "$4{,}180$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4183$ גדול מ-$4180$."
  },
  {
    "id": "q-q-g4-large-numbers-4",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $4{,}201$?",
    "options": [
      "$2$",
      "$4$",
      "$0$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $4201$ היא $2$."
  },
  {
    "id": "q-q-g4-large-numbers-5",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $2{,}608$?",
    "options": [
      "$6$",
      "$2$",
      "$0$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $2608$ היא $6$."
  },
  {
    "id": "q-q-g4-large-numbers-6",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $4{,}465$ או $4{,}459$?",
    "options": [
      "$4{,}465$",
      "$4{,}459$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4465$ גדול מ-$4459$."
  },
  {
    "id": "q-q-g4-large-numbers-7",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $4{,}192$?",
    "options": [
      "$1$",
      "$4$",
      "$9$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $4192$ היא $1$."
  },
  {
    "id": "q-q-g4-large-numbers-8",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $2{,}321$ או $2{,}318$?",
    "options": [
      "$2{,}321$",
      "$2{,}318$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $2321$ גדול מ-$2318$."
  },
  {
    "id": "q-q-g4-large-numbers-9",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $3{,}237$?",
    "options": [
      "$2$",
      "$3$",
      "$7$",
      "$32$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $3237$ היא $2$."
  },
  {
    "id": "q-q-g4-large-numbers-10",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $726$?",
    "options": [
      "$7$",
      "$2$",
      "$6$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $726$ היא $7$."
  },
  {
    "id": "q-q-g4-large-numbers-11",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $1{,}764$ או $1{,}761$?",
    "options": [
      "$1{,}764$",
      "$1{,}761$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $1764$ גדול מ-$1761$."
  },
  {
    "id": "q-q-g4-large-numbers-12",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $4{,}440$?",
    "options": [
      "$4$",
      "$0$",
      "$44$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $4440$ היא $4$."
  },
  {
    "id": "q-q-g4-large-numbers-13",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $3{,}835$ או $3{,}832$?",
    "options": [
      "$3{,}835$",
      "$3{,}832$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $3835$ גדול מ-$3832$."
  },
  {
    "id": "q-q-g4-large-numbers-14",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $2{,}100$ או $2{,}097$?",
    "options": [
      "$2{,}100$",
      "$2{,}097$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $2100$ גדול מ-$2097$."
  },
  {
    "id": "q-q-g4-large-numbers-15",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאות במספר $4{,}613$?",
    "options": [
      "$6$",
      "$4$",
      "$1$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות במספר $4613$ היא $6$."
  },
  {
    "id": "q-q-g4-large-numbers-16",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $225$ או $219$?",
    "options": [
      "$225$",
      "$219$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $225$ גדול מ-$219$."
  },
  {
    "id": "q-q-g4-large-numbers-17",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $4{,}192$ או $4{,}186$?",
    "options": [
      "$4{,}192$",
      "$4{,}186$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4192$ גדול מ-$4186$."
  },
  {
    "id": "q-q-g4-large-numbers-18",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $804$ או $798$?",
    "options": [
      "$804$",
      "$798$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $804$ גדול מ-$798$."
  },
  {
    "id": "q-q-g4-large-numbers-19",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $4{,}440$ או $4{,}446$?",
    "options": [
      "$4{,}446$",
      "$4{,}440$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4446$ גדול מ-$4440$."
  },
  {
    "id": "q-g4-fr-1",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "question_text": "מהו $\\frac{1}{4}+\\frac{2}{4}$?",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{3}{8}$",
      "$\\frac{1}{2}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{1+2}{4}=\\frac{3}{4}$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g4-fractions-ops-1",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{4}{5}-\\frac{3}{5}$.",
    "options": [
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{10}$",
      "$\\frac{6}{5}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($5$), לכן מחסרים את המונים: $4-3=1$. $\\frac{4}{5}-\\frac{3}{5}=\\frac{1}{5}$"
  },
  {
    "id": "q-q-g4-fractions-ops-2",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{8}{10}-\\frac{5}{10}$.",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{3}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{20}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחסרים את המונים: $8-5=3$. $\\frac{8}{10}-\\frac{5}{10}=\\frac{3}{10}$"
  },
  {
    "id": "q-q-g4-fractions-ops-3",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{7}{8}+\\frac{5}{8}$.",
    "options": [
      "$\\frac{3}{2}$",
      "$\\frac{3}{4}$",
      "$3$",
      "$\\frac{13}{8}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($8$), לכן מחברים את המונים: $7+5=12$. $\\frac{7}{8}+\\frac{5}{8}=\\frac{12}{8}$ מצמצמים: מחלקים מונה ומכנה ב-$4$: $\\frac{12}{8}=\\frac{3}{2}$. אפשר לכתוב גם כמספר מעורב: $\\frac{3}{2}=1\\frac{1}{2}$."
  },
  {
    "id": "q-q-g4-fractions-ops-4",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{5}-\\frac{1}{5}$.",
    "options": [
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{10}$",
      "$\\frac{6}{5}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($5$), לכן מחסרים את המונים: $2-1=1$. $\\frac{2}{5}-\\frac{1}{5}=\\frac{1}{5}$"
  },
  {
    "id": "q-q-g4-fractions-ops-5",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{9}{10}+\\frac{4}{10}$.",
    "options": [
      "$\\frac{13}{10}$",
      "$\\frac{13}{20}$",
      "$\\frac{13}{5}$",
      "$\\frac{7}{5}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $9+4=13$. $\\frac{9}{10}+\\frac{4}{10}=\\frac{13}{10}$ אפשר לכתוב גם כמספר מעורב: $\\frac{13}{10}=1\\frac{3}{10}$."
  },
  {
    "id": "q-q-g4-fractions-ops-6",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{10}+\\frac{7}{10}$.",
    "options": [
      "$\\frac{9}{10}$",
      "$\\frac{9}{20}$",
      "$\\frac{9}{5}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $2+7=9$. $\\frac{2}{10}+\\frac{7}{10}=\\frac{9}{10}$"
  },
  {
    "id": "q-q-g4-fractions-ops-7",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{4}{8}-\\frac{1}{8}$.",
    "options": [
      "$\\frac{3}{8}$",
      "$\\frac{3}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{16}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($8$), לכן מחסרים את המונים: $4-1=3$. $\\frac{4}{8}-\\frac{1}{8}=\\frac{3}{8}$"
  },
  {
    "id": "q-q-g4-fractions-ops-8",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{9}{10}+\\frac{7}{10}$.",
    "options": [
      "$\\frac{8}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{16}{5}$",
      "$\\frac{17}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $9+7=16$. $\\frac{9}{10}+\\frac{7}{10}=\\frac{16}{10}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{16}{10}=\\frac{8}{5}$. אפשר לכתוב גם כמספר מעורב: $\\frac{8}{5}=1\\frac{3}{5}$."
  },
  {
    "id": "q-q-g4-fractions-ops-9",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{3}{10}-\\frac{2}{10}$.",
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{1}{5}$",
      "$\\frac{1}{20}$",
      "$\\frac{11}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחסרים את המונים: $3-2=1$. $\\frac{3}{10}-\\frac{2}{10}=\\frac{1}{10}$"
  },
  {
    "id": "q-q-g4-fractions-ops-10",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{3}{6}-\\frac{2}{6}$.",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{12}$",
      "$\\frac{7}{6}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($6$), לכן מחסרים את המונים: $3-2=1$. $\\frac{3}{6}-\\frac{2}{6}=\\frac{1}{6}$"
  },
  {
    "id": "q-q-g4-fractions-ops-11",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{6}{8}+\\frac{4}{8}$.",
    "options": [
      "$\\frac{5}{4}$",
      "$\\frac{5}{8}$",
      "$\\frac{5}{2}$",
      "$\\frac{11}{8}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($8$), לכן מחברים את המונים: $6+4=10$. $\\frac{6}{8}+\\frac{4}{8}=\\frac{10}{8}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{10}{8}=\\frac{5}{4}$. אפשר לכתוב גם כמספר מעורב: $\\frac{5}{4}=1\\frac{1}{4}$."
  },
  {
    "id": "q-q-g4-fractions-ops-12",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{3}{10}+\\frac{7}{10}$.",
    "options": [
      "$1$",
      "$\\frac{1}{2}$",
      "$2$",
      "$\\frac{11}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $3+7=10$. $\\frac{3}{10}+\\frac{7}{10}=\\frac{10}{10}$ מצמצמים: $\\frac{10}{10}=1$."
  },
  {
    "id": "q-q-g4-fractions-ops-13",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{7}{8}+\\frac{4}{8}$.",
    "options": [
      "$\\frac{11}{8}$",
      "$\\frac{11}{16}$",
      "$\\frac{11}{4}$",
      "$\\frac{3}{2}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($8$), לכן מחברים את המונים: $7+4=11$. $\\frac{7}{8}+\\frac{4}{8}=\\frac{11}{8}$ אפשר לכתוב גם כמספר מעורב: $\\frac{11}{8}=1\\frac{3}{8}$."
  },
  {
    "id": "q-q-g4-fractions-ops-14",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{8}{10}+\\frac{9}{10}$.",
    "options": [
      "$\\frac{17}{10}$",
      "$\\frac{17}{20}$",
      "$\\frac{17}{5}$",
      "$\\frac{9}{5}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $8+9=17$. $\\frac{8}{10}+\\frac{9}{10}=\\frac{17}{10}$ אפשר לכתוב גם כמספר מעורב: $\\frac{17}{10}=1\\frac{7}{10}$."
  },
  {
    "id": "q-q-g4-fractions-ops-15",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{8}{10}-\\frac{7}{10}$.",
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{1}{5}$",
      "$\\frac{1}{20}$",
      "$\\frac{11}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחסרים את המונים: $8-7=1$. $\\frac{8}{10}-\\frac{7}{10}=\\frac{1}{10}$"
  },
  {
    "id": "q-q-g4-fractions-ops-16",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{5}{8}+\\frac{5}{8}$.",
    "options": [
      "$\\frac{5}{4}$",
      "$\\frac{5}{8}$",
      "$\\frac{5}{2}$",
      "$\\frac{11}{8}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($8$), לכן מחברים את המונים: $5+5=10$. $\\frac{5}{8}+\\frac{5}{8}=\\frac{10}{8}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{10}{8}=\\frac{5}{4}$. אפשר לכתוב גם כמספר מעורב: $\\frac{5}{4}=1\\frac{1}{4}$."
  },
  {
    "id": "q-q-g4-fractions-ops-17",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{7}{10}+\\frac{9}{10}$.",
    "options": [
      "$\\frac{8}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{16}{5}$",
      "$\\frac{17}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $7+9=16$. $\\frac{7}{10}+\\frac{9}{10}=\\frac{16}{10}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{16}{10}=\\frac{8}{5}$. אפשר לכתוב גם כמספר מעורב: $\\frac{8}{5}=1\\frac{3}{5}$."
  },
  {
    "id": "q-q-g4-fractions-ops-18",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{2}+\\frac{1}{2}$.",
    "options": [
      "$1$",
      "$\\frac{1}{2}$",
      "$2$",
      "$\\frac{3}{2}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($2$), לכן מחברים את המונים: $1+1=2$. $\\frac{1}{2}+\\frac{1}{2}=\\frac{2}{2}$ מצמצמים: $\\frac{2}{2}=1$."
  },
  {
    "id": "q-q-g4-fractions-ops-19",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{5}{10}+\\frac{1}{10}$.",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{3}{10}$",
      "$\\frac{6}{5}$",
      "$\\frac{7}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $5+1=6$. $\\frac{5}{10}+\\frac{1}{10}=\\frac{6}{10}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{6}{10}=\\frac{3}{5}$."
  },
  {
    "id": "q-g4-dec-1",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "question_text": "איזה גדול יותר: $0.7$ או $0.35$?",
    "options": [
      "$0.7$",
      "$0.35$",
      "שווים",
      "$0.03$"
    ],
    "correct_index": 0,
    "explanation": "$0.7=0.70$, ו-$70$ מאיות גדול מ-$35$ מאיות.",
    "type": "mcq"
  },
  {
    "id": "q-q-g4-decimals-intro-1",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $0.25$ כשבר?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{25}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$0.25=\\frac{25}{100}$, ולאחר צמצום: $\\frac{1}{4}$."
  },
  {
    "id": "q-q-g4-decimals-intro-2",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.2$ או $0.5$?",
    "options": [
      "$0.5$",
      "$0.2$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.5$ גדול מ-$0.2$."
  },
  {
    "id": "q-q-g4-decimals-intro-3",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $2.5$ או $5.25$?",
    "options": [
      "$5.25$",
      "$2.5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $5.25$ גדול מ-$2.5$."
  },
  {
    "id": "q-q-g4-decimals-intro-4",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.5$ או $1.5$?",
    "options": [
      "$1.5$",
      "$0.5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $1.5$ גדול מ-$0.5$."
  },
  {
    "id": "q-q-g4-decimals-intro-5",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $0.5$ כשבר?",
    "options": [
      "$0.05$",
      "$\\frac{1}{2}$",
      "$5$",
      "$\\frac{1}{5}$"
    ],
    "correct_index": 1,
    "explanation": "$0.5=\\frac{5}{10}$, ולאחר צמצום: $\\frac{1}{2}$."
  },
  {
    "id": "q-q-g4-decimals-intro-6",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.7$ או $2.5$?",
    "options": [
      "$2.5$",
      "$0.7$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $2.5$ גדול מ-$0.7$."
  },
  {
    "id": "q-q-g4-decimals-intro-7",
    "topic_id": "g4-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת העשיריות במספר $0.7$?",
    "options": [
      "$7$",
      "$0$",
      "$3$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "הספרה הראשונה אחרי הנקודה העשרונית היא ספרת העשיריות: $7$."
  },
  {
    "id": "q-q-g4-decimals-intro-8",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $3.6$ או $0.2$?",
    "options": [
      "$3.6$",
      "$0.2$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $3.6$ גדול מ-$0.2$."
  },
  {
    "id": "q-q-g4-decimals-intro-9",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $1.5$ או $4.2$?",
    "options": [
      "$4.2$",
      "$1.5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4.2$ גדול מ-$1.5$."
  },
  {
    "id": "q-q-g4-decimals-intro-10",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.35$ או $1.2$?",
    "options": [
      "$1.2$",
      "$0.35$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $1.2$ גדול מ-$0.35$."
  },
  {
    "id": "q-q-g4-decimals-intro-11",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $4.2$ או $0.25$?",
    "options": [
      "$4.2$",
      "$0.25$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4.2$ גדול מ-$0.25$."
  },
  {
    "id": "q-q-g4-decimals-intro-12",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $5.25$ או $0.3$?",
    "options": [
      "$5.25$",
      "$0.3$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $5.25$ גדול מ-$0.3$."
  },
  {
    "id": "q-q-g4-decimals-intro-13",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.75$ או $0.05$?",
    "options": [
      "$0.75$",
      "$0.05$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.75$ גדול מ-$0.05$."
  },
  {
    "id": "q-q-g4-decimals-intro-14",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $1.2$ או $3.6$?",
    "options": [
      "$3.6$",
      "$1.2$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $3.6$ גדול מ-$1.2$."
  },
  {
    "id": "q-q-g4-decimals-intro-15",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.1$ או $0.35$?",
    "options": [
      "$0.35$",
      "$0.1$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.35$ גדול מ-$0.1$."
  },
  {
    "id": "q-q-g4-decimals-intro-16",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.25$ או $0.7$?",
    "options": [
      "$0.7$",
      "$0.25$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.7$ גדול מ-$0.25$."
  },
  {
    "id": "q-q-g4-decimals-intro-17",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.3$ או $0.75$?",
    "options": [
      "$0.75$",
      "$0.3$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.75$ גדול מ-$0.3$."
  },
  {
    "id": "q-q-g4-decimals-intro-18",
    "topic_id": "g4-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.05$ או $0.1$?",
    "options": [
      "$0.1$",
      "$0.05$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.1$ גדול מ-$0.05$."
  },
  {
    "id": "q-g4-geo-1",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "question_text": "היקף ריבוע עם צלע $6$:",
    "options": [
      "$24$",
      "$36$",
      "$12$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $4\\times 6=24$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g4-geometry-1",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $10$ ורוחבו $2$?",
    "options": [
      "$20$",
      "$24$",
      "$12$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $10\\times 2=20$."
  },
  {
    "id": "q-q-g4-geometry-2",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $8$?",
    "options": [
      "$64$",
      "$32$",
      "$16$",
      "$72$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $8^2=64$."
  },
  {
    "id": "q-q-g4-geometry-3",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $3$?",
    "options": [
      "$12$",
      "$9$",
      "$6$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 3=12$."
  },
  {
    "id": "q-q-g4-geometry-4",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $11$ ורוחבו $7$?",
    "options": [
      "$36$",
      "$77$",
      "$18$",
      "$38$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(11+7)=36$."
  },
  {
    "id": "q-q-g4-geometry-5",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $5$ ורוחבו $3$?",
    "options": [
      "$15$",
      "$16$",
      "$8$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $5\\times 3=15$."
  },
  {
    "id": "q-q-g4-geometry-6",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $10$ ורוחבו $4$?",
    "options": [
      "$40$",
      "$28$",
      "$14$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $10\\times 4=40$."
  },
  {
    "id": "q-q-g4-geometry-7",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $5$ ורוחבו $7$?",
    "options": [
      "$35$",
      "$24$",
      "$12$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $5\\times 7=35$."
  },
  {
    "id": "q-q-g4-geometry-8",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $3$?",
    "options": [
      "$9$",
      "$12$",
      "$6$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $3^2=9$."
  },
  {
    "id": "q-q-g4-geometry-9",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $11$?",
    "options": [
      "$121$",
      "$44$",
      "$22$",
      "$132$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $11^2=121$."
  },
  {
    "id": "q-q-g4-geometry-10",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $8$?",
    "options": [
      "$32$",
      "$64$",
      "$16$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 8=32$."
  },
  {
    "id": "q-q-g4-geometry-11",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $4$?",
    "options": [
      "$16$",
      "$20$",
      "$8$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $4^2=16$."
  },
  {
    "id": "q-q-g4-geometry-12",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $9$ ורוחבו $3$?",
    "options": [
      "$27$",
      "$24$",
      "$12$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $9\\times 3=27$."
  },
  {
    "id": "q-q-g4-geometry-13",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $4$ ורוחבו $2$?",
    "options": [
      "$12$",
      "$8$",
      "$6$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(4+2)=12$."
  },
  {
    "id": "q-q-g4-geometry-14",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $10$ ורוחבו $9$?",
    "options": [
      "$38$",
      "$90$",
      "$19$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(10+9)=38$."
  },
  {
    "id": "q-q-g4-geometry-15",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $8$ ורוחבו $9$?",
    "options": [
      "$72$",
      "$34$",
      "$17$",
      "$80$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $8\\times 9=72$."
  },
  {
    "id": "q-q-g4-geometry-16",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $6$?",
    "options": [
      "$24$",
      "$36$",
      "$12$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 6=24$."
  },
  {
    "id": "q-q-g4-geometry-17",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $10$ ורוחבו $6$?",
    "options": [
      "$32$",
      "$60$",
      "$16$",
      "$34$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(10+6)=32$."
  },
  {
    "id": "q-q-g4-geometry-18",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $11$ ורוחבו $3$?",
    "options": [
      "$33$",
      "$28$",
      "$14$",
      "$44$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $11\\times 3=33$."
  },
  {
    "id": "q-q-g4-geometry-19",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $5$ ורוחבו $9$?",
    "options": [
      "$28$",
      "$45$",
      "$14$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(5+9)=28$."
  },
  {
    "id": "q-g4-da-1",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 2,
    "question_text": "בגרף עמודות: א=$2$, ב=$5$, ג=$3$. מי הכי גבוה?",
    "options": [
      "ב",
      "א",
      "ג",
      "שווה"
    ],
    "correct_index": 0,
    "explanation": "$5$ הוא הגבוה ביותר.",
    "type": "mcq"
  },
  {
    "id": "q-q-g4-data-1",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $10, 12, 19, 21, 24$?",
    "options": [
      "$19$",
      "$12$",
      "$21$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $10, 12, 19, 21, 24$. יש 5 מספרים, והאמצעי הוא השלישי — $19$."
  },
  {
    "id": "q-q-g4-data-2",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 4, 7, 11, 27$?",
    "options": [
      "$7$",
      "$4$",
      "$11$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 4, 7, 11, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $7$."
  },
  {
    "id": "q-q-g4-data-3",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $4, 5, 6, 13, 14$?",
    "options": [
      "$6$",
      "$5$",
      "$13$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $4, 5, 6, 13, 14$. יש 5 מספרים, והאמצעי הוא השלישי — $6$."
  },
  {
    "id": "q-q-g4-data-4",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 12, 21, 22, 26$?",
    "options": [
      "$21$",
      "$12$",
      "$22$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 12, 21, 22, 26$. יש 5 מספרים, והאמצעי הוא השלישי — $21$."
  },
  {
    "id": "q-q-g4-data-5",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $3, 6, 7, 19, 26$?",
    "options": [
      "$7$",
      "$6$",
      "$19$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $3, 6, 7, 19, 26$. יש 5 מספרים, והאמצעי הוא השלישי — $7$."
  },
  {
    "id": "q-q-g4-data-6",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $3, 5, 12, 13, 23$?",
    "options": [
      "$12$",
      "$5$",
      "$13$",
      "$11$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $3, 5, 12, 13, 23$. יש 5 מספרים, והאמצעי הוא השלישי — $12$."
  },
  {
    "id": "q-q-g4-data-7",
    "topic_id": "g4-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $2, 3, 10, 22, 23$?",
    "options": [
      "$12$",
      "$10$",
      "$15$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $60$. מחלקים במספר המספרים ($5$): $60:5=12$."
  },
  {
    "id": "q-q-g4-data-8",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 7, 13, 14, 25$?",
    "options": [
      "$13$",
      "$7$",
      "$14$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 7, 13, 14, 25$. יש 5 מספרים, והאמצעי הוא השלישי — $13$."
  },
  {
    "id": "q-q-g4-data-9",
    "topic_id": "g4-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $2, 14, 18, 25, 26$?",
    "options": [
      "$17$",
      "$18$",
      "$20$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $85$. מחלקים במספר המספרים ($5$): $85:5=17$."
  },
  {
    "id": "q-q-g4-data-10",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $11, 23, 25, 27, 29$?",
    "options": [
      "$25$",
      "$23$",
      "$27$",
      "$26$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $11, 23, 25, 27, 29$. יש 5 מספרים, והאמצעי הוא השלישי — $25$."
  },
  {
    "id": "q-q-g4-data-11",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 10, 12, 21, 27$?",
    "options": [
      "$12$",
      "$10$",
      "$21$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 10, 12, 21, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $12$."
  },
  {
    "id": "q-q-g4-data-12",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $11, 14, 16, 17, 20$?",
    "options": [
      "$16$",
      "$14$",
      "$17$",
      "$11$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $11, 14, 16, 17, 20$. יש 5 מספרים, והאמצעי הוא השלישי — $16$."
  },
  {
    "id": "q-q-g4-data-13",
    "topic_id": "g4-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $8, 20, 23, 24, 25$?",
    "options": [
      "$20$",
      "$23$",
      "$25$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $100$. מחלקים במספר המספרים ($5$): $100:5=20$."
  },
  {
    "id": "q-q-g4-data-14",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 14, 18, 25, 26$?",
    "options": [
      "$18$",
      "$14$",
      "$25$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 14, 18, 25, 26$. יש 5 מספרים, והאמצעי הוא השלישי — $18$."
  },
  {
    "id": "q-q-g4-data-16",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 3, 16, 17, 28$?",
    "options": [
      "$16$",
      "$3$",
      "$17$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 3, 16, 17, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $16$."
  },
  {
    "id": "q-q-g4-data-17",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 9, 13, 24, 25$?",
    "options": [
      "$13$",
      "$9$",
      "$24$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 9, 13, 24, 25$. יש 5 מספרים, והאמצעי הוא השלישי — $13$."
  },
  {
    "id": "q-q-g4-data-18",
    "topic_id": "g4-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $10, 11, 13, 23, 27$?",
    "options": [
      "$13$",
      "$11$",
      "$23$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $10, 11, 13, 23, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $13$."
  },
  {
    "id": "q-q-g4-data-19",
    "topic_id": "g4-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $4, 5, 9, 12, 25$?",
    "options": [
      "$11$",
      "$9$",
      "$14$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $55$. מחלקים במספר המספרים ($5$): $55:5=11$."
  },
  {
    "id": "q-g5-fr-1",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 3,
    "question_text": "צמצמו: $\\frac{6}{8}$",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{6}{4}$",
      "$\\frac{2}{8}$",
      "$\\frac{4}{6}$"
    ],
    "correct_index": 0,
    "explanation": "חילוק ב-$2$: $\\frac{3}{4}$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g5-fractions-adv-17",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{5}{10}+\\frac{5}{10}$.",
    "options": [
      "$1$",
      "$\\frac{1}{2}$",
      "$2$",
      "$\\frac{11}{10}$"
    ],
    "correct_index": 0,
    "explanation": "המכנים שווים ($10$), לכן מחברים את המונים: $5+5=10$. $\\frac{5}{10}+\\frac{5}{10}=\\frac{10}{10}$ מצמצמים: $\\frac{10}{10}=1$."
  },
  {
    "id": "q-g5-dec-1",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "question_text": "מהו $1.5+0.25$?",
    "options": [
      "$1.75$",
      "$1.55$",
      "$1.7$",
      "$2.5$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $1.50+0.25=1.75$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g5-decimals-ops-1",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $1.5+0.5$.",
    "options": [
      "$2$",
      "$3$",
      "$1.9$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $1.5$ ו-$0.5$. מחברים כמו מספרים שלמים, והנקודה נשארת במקום: $1.5+0.5=2.0$. $=2$"
  },
  {
    "id": "q-q-g5-decimals-ops-2",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $1.5-0.5$.",
    "options": [
      "$1$",
      "$2$",
      "$0.9$",
      "$1.1$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $1.5$ ו-$0.5$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $1.5-0.5=1.0$. $=1$"
  },
  {
    "id": "q-q-g5-decimals-ops-3",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $4.0-0.5$.",
    "options": [
      "$3.5$",
      "$4.5$",
      "$3.4$",
      "$3.6$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $4.0$ ו-$0.5$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $4.0-0.5=3.5$."
  },
  {
    "id": "q-q-g5-decimals-ops-4",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.25$ או $0.7$?",
    "options": [
      "$0.7$",
      "$0.25$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.7$ גדול מ-$0.25$."
  },
  {
    "id": "q-q-g5-decimals-ops-5",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $3.5-1.25$.",
    "options": [
      "$2.25$",
      "$3.25$",
      "$2.15$",
      "$4.75$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $3.50$ ו-$1.25$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $3.50-1.25=2.25$."
  },
  {
    "id": "q-q-g5-decimals-ops-8",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $2.5$ או $5.25$?",
    "options": [
      "$5.25$",
      "$2.5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $5.25$ גדול מ-$2.5$."
  },
  {
    "id": "q-q-g5-decimals-ops-9",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $5.25$ או $0.3$?",
    "options": [
      "$5.25$",
      "$0.3$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $5.25$ גדול מ-$0.3$."
  },
  {
    "id": "q-q-g5-decimals-ops-10",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $4.0+0.5$.",
    "options": [
      "$4.5$",
      "$5.5$",
      "$4.4$",
      "$3.5$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $4.0$ ו-$0.5$. מחברים כמו מספרים שלמים, והנקודה נשארת במקום: $4.0+0.5=4.5$."
  },
  {
    "id": "q-q-g5-decimals-ops-11",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $2.3+1.1$.",
    "options": [
      "$3.4$",
      "$4.4$",
      "$3.3$",
      "$1.2$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $2.3$ ו-$1.1$. מחברים כמו מספרים שלמים, והנקודה נשארת במקום: $2.3+1.1=3.4$."
  },
  {
    "id": "q-q-g5-decimals-ops-12",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $1.2+0.4$.",
    "options": [
      "$1.6$",
      "$2.6$",
      "$1.5$",
      "$0.8$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $1.2$ ו-$0.4$. מחברים כמו מספרים שלמים, והנקודה נשארת במקום: $1.2+0.4=1.6$."
  },
  {
    "id": "q-q-g5-decimals-ops-13",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.2$ או $0.5$?",
    "options": [
      "$0.5$",
      "$0.2$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.5$ גדול מ-$0.2$."
  },
  {
    "id": "q-q-g5-decimals-ops-14",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $1.5$ או $4.2$?",
    "options": [
      "$4.2$",
      "$1.5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4.2$ גדול מ-$1.5$."
  },
  {
    "id": "q-q-g5-decimals-ops-15",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $2.5-0.5$.",
    "options": [
      "$2$",
      "$3$",
      "$1.9$",
      "$2.1$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $2.5$ ו-$0.5$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $2.5-0.5=2.0$. $=2$"
  },
  {
    "id": "q-q-g5-decimals-ops-17",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.35$ או $1.2$?",
    "options": [
      "$1.2$",
      "$0.35$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $1.2$ גדול מ-$0.35$."
  },
  {
    "id": "q-q-g5-decimals-ops-18",
    "topic_id": "g5-decimals-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $0.5$ כשבר?",
    "options": [
      "$\\frac{1}{2}$",
      "$0.05$",
      "$\\frac{1}{5}$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$0.5=\\frac{5}{10}$, ולאחר צמצום: $\\frac{1}{2}$."
  },
  {
    "id": "q-q-g5-decimals-ops-19",
    "topic_id": "g5-decimals-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת העשיריות במספר $0.7$?",
    "options": [
      "$7$",
      "$0$",
      "$70$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "הספרה הראשונה אחרי הנקודה העשרונית היא ספרת העשיריות: $7$."
  },
  {
    "id": "q-g5-geo-1",
    "topic_id": "g5-geometry",
    "difficulty": 3,
    "question_text": "נפח תיבה $3\\times 4\\times 5$:",
    "options": [
      "$60$",
      "$12$",
      "$45$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $3\\times 4\\times 5=60$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g5-geometry-1",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $11$, $4$ ו-$3$?",
    "options": [
      "$132$",
      "$18$",
      "$178$",
      "$44$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $11\\times 4\\times 3=132$."
  },
  {
    "id": "q-q-g5-geometry-2",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $7$ ורוחבו $2$?",
    "options": [
      "$18$",
      "$14$",
      "$9$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(7+2)=18$."
  },
  {
    "id": "q-q-g5-geometry-3",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $5$ ורוחבו $9$?",
    "options": [
      "$28$",
      "$45$",
      "$14$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(5+9)=28$."
  },
  {
    "id": "q-q-g5-geometry-4",
    "topic_id": "g5-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $2$?",
    "options": [
      "$4$",
      "$8$",
      "$6$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $2^2=4$."
  },
  {
    "id": "q-q-g5-geometry-5",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $3$ ורוחבו $7$?",
    "options": [
      "$20$",
      "$21$",
      "$10$",
      "$22$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(3+7)=20$."
  },
  {
    "id": "q-q-g5-geometry-6",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $7$, $7$ ו-$4$?",
    "options": [
      "$196$",
      "$18$",
      "$210$",
      "$49$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $7\\times 7\\times 4=196$."
  },
  {
    "id": "q-q-g5-geometry-7",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $8$ ורוחבו $5$?",
    "options": [
      "$26$",
      "$40$",
      "$13$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(8+5)=26$."
  },
  {
    "id": "q-q-g5-geometry-8",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $2$ ורוחבו $6$?",
    "options": [
      "$12$",
      "$16$",
      "$8$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $2\\times 6=12$."
  },
  {
    "id": "q-q-g5-geometry-9",
    "topic_id": "g5-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $5$?",
    "options": [
      "$25$",
      "$20$",
      "$10$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $5^2=25$."
  },
  {
    "id": "q-q-g5-geometry-10",
    "topic_id": "g5-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $7$?",
    "options": [
      "$49$",
      "$28$",
      "$14$",
      "$56$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $7^2=49$."
  },
  {
    "id": "q-q-g5-geometry-11",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $10$?",
    "options": [
      "$40$",
      "$100$",
      "$20$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 10=40$."
  },
  {
    "id": "q-q-g5-geometry-12",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $7$, $9$ ו-$6$?",
    "options": [
      "$378$",
      "$22$",
      "$318$",
      "$63$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $7\\times 9\\times 6=378$."
  },
  {
    "id": "q-q-g5-geometry-13",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $9$, $3$ ו-$5$?",
    "options": [
      "$135$",
      "$17$",
      "$174$",
      "$27$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $9\\times 3\\times 5=135$."
  },
  {
    "id": "q-q-g5-geometry-14",
    "topic_id": "g5-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $8$?",
    "options": [
      "$64$",
      "$32$",
      "$16$",
      "$72$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $8^2=64$."
  },
  {
    "id": "q-q-g5-geometry-15",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $11$?",
    "options": [
      "$44$",
      "$121$",
      "$22$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 11=44$."
  },
  {
    "id": "q-q-g5-geometry-16",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $3$, $6$ ו-$6$?",
    "options": [
      "$108$",
      "$15$",
      "$144$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $3\\times 6\\times 6=108$."
  },
  {
    "id": "q-q-g5-geometry-17",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $8$?",
    "options": [
      "$32$",
      "$64$",
      "$16$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 8=32$."
  },
  {
    "id": "q-q-g5-geometry-18",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $7$?",
    "options": [
      "$28$",
      "$49$",
      "$14$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 7=28$."
  },
  {
    "id": "q-q-g5-geometry-19",
    "topic_id": "g5-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $5$?",
    "options": [
      "$20$",
      "$25$",
      "$10$",
      "$21$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 5=20$."
  },
  {
    "id": "q-g5-da-1",
    "topic_id": "g5-median-average",
    "difficulty": 2,
    "question_text": "הממוצע של $10,20,30$:",
    "options": [
      "$20$",
      "$15$",
      "$30$",
      "$60$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $(10+20+30)/3=20$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g5-data-1",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 8, 12, 14, 19$?",
    "options": [
      "$12$",
      "$8$",
      "$14$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 8, 12, 14, 19$. יש 5 מספרים, והאמצעי הוא השלישי — $12$."
  },
  {
    "id": "q-q-g5-data-2",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 7, 20, 21, 27$?",
    "options": [
      "$20$",
      "$7$",
      "$21$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 7, 20, 21, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $20$."
  },
  {
    "id": "q-q-g5-data-3",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 11, 18, 22, 28$?",
    "options": [
      "$18$",
      "$11$",
      "$22$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 11, 18, 22, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $18$."
  },
  {
    "id": "q-q-g5-data-4",
    "topic_id": "g5-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $2, 10, 15, 20, 28$?",
    "options": [
      "$15$",
      "$2$",
      "$18$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $75$. מחלקים במספר המספרים ($5$): $75:5=15$."
  },
  {
    "id": "q-q-g5-data-5",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 7, 14, 22, 25$?",
    "options": [
      "$14$",
      "$7$",
      "$22$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 7, 14, 22, 25$. יש 5 מספרים, והאמצעי הוא השלישי — $14$."
  },
  {
    "id": "q-q-g5-data-6",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 9, 21, 24, 28$?",
    "options": [
      "$21$",
      "$9$",
      "$24$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 9, 21, 24, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $21$."
  },
  {
    "id": "q-q-g5-data-7",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 13, 14, 24, 26$?",
    "options": [
      "$14$",
      "$13$",
      "$24$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 13, 14, 24, 26$. יש 5 מספרים, והאמצעי הוא השלישי — $14$."
  },
  {
    "id": "q-q-g5-data-8",
    "topic_id": "g5-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $5, 22, 26, 28, 29$?",
    "options": [
      "$22$",
      "$26$",
      "$25$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $110$. מחלקים במספר המספרים ($5$): $110:5=22$."
  },
  {
    "id": "q-q-g5-data-9",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 11, 16, 21, 28$?",
    "options": [
      "$16$",
      "$11$",
      "$21$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 11, 16, 21, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $16$."
  },
  {
    "id": "q-q-g5-data-10",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 3, 6, 23, 25$?",
    "options": [
      "$6$",
      "$3$",
      "$23$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 3, 6, 23, 25$. יש 5 מספרים, והאמצעי הוא השלישי — $6$."
  },
  {
    "id": "q-q-g5-data-11",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $14, 19, 20, 22, 28$?",
    "options": [
      "$20$",
      "$19$",
      "$22$",
      "$21$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $14, 19, 20, 22, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $20$."
  },
  {
    "id": "q-q-g5-data-12",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 10, 14, 15, 19$?",
    "options": [
      "$14$",
      "$10$",
      "$15$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 10, 14, 15, 19$. יש 5 מספרים, והאמצעי הוא השלישי — $14$."
  },
  {
    "id": "q-q-g5-data-13",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $4, 10, 19, 22, 27$?",
    "options": [
      "$19$",
      "$10$",
      "$22$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $4, 10, 19, 22, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $19$."
  },
  {
    "id": "q-q-g5-data-14",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $3, 11, 17, 19, 22$?",
    "options": [
      "$17$",
      "$11$",
      "$19$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $3, 11, 17, 19, 22$. יש 5 מספרים, והאמצעי הוא השלישי — $17$."
  },
  {
    "id": "q-q-g5-data-15",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 10, 14, 27, 28$?",
    "options": [
      "$14$",
      "$10$",
      "$27$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 10, 14, 27, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $14$."
  },
  {
    "id": "q-q-g5-data-16",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 10, 18, 27, 28$?",
    "options": [
      "$18$",
      "$10$",
      "$27$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 10, 18, 27, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $18$."
  },
  {
    "id": "q-q-g5-data-17",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 9, 23, 25, 26$?",
    "options": [
      "$23$",
      "$9$",
      "$25$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 9, 23, 25, 26$. יש 5 מספרים, והאמצעי הוא השלישי — $23$."
  },
  {
    "id": "q-q-g5-data-18",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $7, 20, 22, 25, 27$?",
    "options": [
      "$22$",
      "$20$",
      "$25$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $7, 20, 22, 25, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $22$."
  },
  {
    "id": "q-q-g5-data-19",
    "topic_id": "g5-median-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $4, 6, 12, 13, 17$?",
    "options": [
      "$12$",
      "$6$",
      "$13$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $4, 6, 12, 13, 17$. יש 5 מספרים, והאמצעי הוא השלישי — $12$."
  },
  {
    "id": "q-g6-rp-1",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "question_text": "מהו $25\\%$ מ-$80$?",
    "options": [
      "$20$",
      "$25$",
      "$40$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $25\\%=\\frac{25}{100}$. לכן $25\\%$ מ-$80$ הוא $\\frac{25}{100}\\times 80=20$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g6-ratio-percent-1",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $5\\%$ מ-$200$?",
    "options": [
      "$10$",
      "$100$",
      "$5$",
      "$190$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $5\\%=\\frac{5}{100}$. לכן $5\\%$ מ-$200$ הוא $\\frac{5}{100}\\times 200=10$."
  },
  {
    "id": "q-q-g6-ratio-percent-2",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "הפקידו $200$ ש\"ח בחיסכון עם ריבית של $5\\%$ לשנה. כמה ש\"ח ריבית יתקבלו אחרי שנה?",
    "options": [
      "$15$",
      "$10$",
      "$5$",
      "$20$"
    ],
    "correct_index": 1,
    "explanation": "$5\\%$ מ-$200$ הוא $\\frac{5}{100}\\times 200=10$."
  },
  {
    "id": "q-q-g6-ratio-percent-3",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $40\\%$ מ-$50$?",
    "options": [
      "$20$",
      "$200$",
      "$40$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $40\\%=\\frac{40}{100}$. לכן $40\\%$ מ-$50$ הוא $\\frac{40}{100}\\times 50=20$."
  },
  {
    "id": "q-q-g6-ratio-percent-4",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $25\\%$ מ-$40$?",
    "options": [
      "$10$",
      "$100$",
      "$25$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $25\\%=\\frac{25}{100}$. לכן $25\\%$ מ-$40$ הוא $\\frac{25}{100}\\times 40=10$."
  },
  {
    "id": "q-q-g6-ratio-percent-5",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מוצר עולה $80$ ש\"ח, ויש עליו הנחה של $25\\%$. כמה ישלמו אחרי ההנחה?",
    "options": [
      "$55$",
      "$20$",
      "$60$",
      "$75$"
    ],
    "correct_index": 2,
    "explanation": "לאחר הנחה של $25\\%$ נשארים לשלם $75\\%$: $80\\times 0.75=60$."
  },
  {
    "id": "q-q-g6-ratio-percent-6",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $12\\%$ מ-$100$?",
    "options": [
      "$12$",
      "$120$",
      "$88$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $12\\%=\\frac{12}{100}$. לכן $12\\%$ מ-$100$ הוא $\\frac{12}{100}\\times 100=12$."
  },
  {
    "id": "q-q-g6-ratio-percent-7",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $10\\%$ מ-$80$?",
    "options": [
      "$8$",
      "$80$",
      "$10$",
      "$72$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $10\\%=\\frac{10}{100}$. לכן $10\\%$ מ-$80$ הוא $\\frac{10}{100}\\times 80=8$."
  },
  {
    "id": "q-q-g6-ratio-percent-8",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה אחוזים הם $20$ מתוך $100$?",
    "options": [
      "$25\\%$",
      "$20\\%$",
      "$2\\%$",
      "$80\\%$"
    ],
    "correct_index": 1,
    "explanation": "אחוז מחושב כחלק חלקי שלם כפול $100$: $\\frac{20}{100}\\times 100=20\\%$."
  },
  {
    "id": "q-q-g6-ratio-percent-9",
    "topic_id": "g6-ratio-percent",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה אחוזים הם $\\frac{1}{4}$?",
    "options": [
      "$10\\%$",
      "$4\\%$",
      "$25\\%$",
      "$40\\%$"
    ],
    "correct_index": 2,
    "explanation": "אחוז מחושב כשבר כפול $100$: $\\frac{1}{4}\\times 100=25\\%$."
  },
  {
    "id": "q-q-g6-ratio-percent-10",
    "topic_id": "g6-ratio-percent",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $50\\%$ מ-$40$?",
    "options": [
      "$20$",
      "$200$",
      "$50$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $50\\%=\\frac{50}{100}$. לכן $50\\%$ מ-$40$ הוא $\\frac{50}{100}\\times 40=20$."
  },
  {
    "id": "q-q-g6-ratio-percent-11",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $30\\%$ מ-$90$?",
    "options": [
      "$27$",
      "$270$",
      "$30$",
      "$63$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $30\\%=\\frac{30}{100}$. לכן $30\\%$ מ-$90$ הוא $\\frac{30}{100}\\times 90=27$."
  },
  {
    "id": "q-q-g6-ratio-percent-12",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $20\\%$ מ-$150$?",
    "options": [
      "$30$",
      "$300$",
      "$20$",
      "$120$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $20\\%=\\frac{20}{100}$. לכן $20\\%$ מ-$150$ הוא $\\frac{20}{100}\\times 150=30$."
  },
  {
    "id": "q-q-g6-ratio-percent-13",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $8\\%$ מ-$50$?",
    "options": [
      "$4$",
      "$40$",
      "$8$",
      "$46$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $8\\%=\\frac{8}{100}$. לכן $8\\%$ מ-$50$ הוא $\\frac{8}{100}\\times 50=4$."
  },
  {
    "id": "q-q-g6-ratio-percent-14",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $15\\%$ מ-$80$?",
    "options": [
      "$12$",
      "$120$",
      "$15$",
      "$68$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $15\\%=\\frac{15}{100}$. לכן $15\\%$ מ-$80$ הוא $\\frac{15}{100}\\times 80=12$."
  },
  {
    "id": "q-q-g6-ratio-percent-15",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $60\\%$ מ-$50$?",
    "options": [
      "$30$",
      "$300$",
      "$60$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $60\\%=\\frac{60}{100}$. לכן $60\\%$ מ-$50$ הוא $\\frac{60}{100}\\times 50=30$."
  },
  {
    "id": "q-q-g6-ratio-percent-16",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $50\\%$ מ-$60$?",
    "options": [
      "$30$",
      "$300$",
      "$50$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $50\\%=\\frac{50}{100}$. לכן $50\\%$ מ-$60$ הוא $\\frac{50}{100}\\times 60=30$."
  },
  {
    "id": "q-q-g6-ratio-percent-17",
    "topic_id": "g6-ratio-percent",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $75\\%$ מ-$80$?",
    "options": [
      "$60$",
      "$600$",
      "$75$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "אחוז הוא חלק מ-$100$: $75\\%=\\frac{75}{100}$. לכן $75\\%$ מ-$80$ הוא $\\frac{75}{100}\\times 80=60$."
  },
  {
    "id": "q-g6-fr-1",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 3,
    "question_text": "מהו $\\frac{2}{3}\\times\\frac{3}{4}$?",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{5}{7}$",
      "$\\frac{1}{4}$",
      "$\\frac{5}{6}$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{2\\cdot 3}{3\\cdot 4}=\\frac{6}{12}=\\frac{1}{2}$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g6-fractions-mul-div-1",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{2}\\div\\frac{3}{5}$.",
    "options": [
      "$\\frac{5}{6}$",
      "$\\frac{3}{10}$",
      "$\\frac{5}{3}$",
      "$\\frac{31}{30}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{1}{2}\\div\\frac{3}{5}=\\frac{1}{2}\\times\\frac{5}{3}$. מונה: $1\\times5=5$. מכנה: $2\\times3=6$. $=\\frac{5}{6}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-2",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{4}{5}\\times\\frac{1}{2}$.",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{8}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{3}{5}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $4\\times1=4$. מכנה: $5\\times2=10$. $\\frac{4}{5}\\times\\frac{1}{2}=\\frac{4}{10}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{4}{10}=\\frac{2}{5}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-3",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{2}\\div\\frac{1}{3}$.",
    "options": [
      "$\\frac{3}{2}$",
      "$\\frac{1}{6}$",
      "$3$",
      "$\\frac{11}{6}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{1}{2}\\div\\frac{1}{3}=\\frac{1}{2}\\times\\frac{3}{1}$. מונה: $1\\times3=3$. מכנה: $2\\times1=2$. $=\\frac{3}{2}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-4",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{3}\\times\\frac{3}{5}$.",
    "options": [
      "$\\frac{1}{5}$",
      "$\\frac{5}{9}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{10}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $1\\times3=3$. מכנה: $3\\times5=15$. $\\frac{1}{3}\\times\\frac{3}{5}=\\frac{3}{15}$ מצמצמים: מחלקים מונה ומכנה ב-$3$: $\\frac{3}{15}=\\frac{1}{5}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-5",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{5}\\div\\frac{3}{4}$.",
    "options": [
      "$\\frac{8}{15}$",
      "$\\frac{3}{10}$",
      "$\\frac{16}{15}$",
      "$\\frac{11}{15}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{2}{5}\\div\\frac{3}{4}=\\frac{2}{5}\\times\\frac{4}{3}$. מונה: $2\\times4=8$. מכנה: $5\\times3=15$. $=\\frac{8}{15}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-6",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{3}\\div\\frac{3}{4}$.",
    "options": [
      "$\\frac{8}{9}$",
      "$\\frac{1}{2}$",
      "$\\frac{16}{9}$",
      "$\\frac{41}{36}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{2}{3}\\div\\frac{3}{4}=\\frac{2}{3}\\times\\frac{4}{3}$. מונה: $2\\times4=8$. מכנה: $3\\times3=9$. $=\\frac{8}{9}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-7",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{4}\\times\\frac{2}{5}$.",
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{5}{8}$",
      "$\\frac{1}{5}$",
      "$\\frac{3}{10}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $1\\times2=2$. מכנה: $4\\times5=20$. $\\frac{1}{4}\\times\\frac{2}{5}=\\frac{2}{20}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{2}{20}=\\frac{1}{10}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-8",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{5}\\times\\frac{3}{4}$.",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{8}{15}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $2\\times3=6$. מכנה: $5\\times4=20$. $\\frac{2}{5}\\times\\frac{3}{4}=\\frac{6}{20}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{6}{20}=\\frac{3}{10}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-9",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{4}\\div\\frac{2}{5}$.",
    "options": [
      "$\\frac{5}{8}$",
      "$\\frac{1}{10}$",
      "$\\frac{5}{4}$",
      "$\\frac{33}{40}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{1}{4}\\div\\frac{2}{5}=\\frac{1}{4}\\times\\frac{5}{2}$. מונה: $1\\times5=5$. מכנה: $4\\times2=8$. $=\\frac{5}{8}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-10",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{2}\\times\\frac{3}{5}$.",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{5}{6}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $1\\times3=3$. מכנה: $2\\times5=10$. $\\frac{1}{2}\\times\\frac{3}{5}=\\frac{3}{10}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-11",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{7}\\div\\frac{1}{3}$.",
    "options": [
      "$\\frac{6}{7}$",
      "$\\frac{2}{21}$",
      "$\\frac{12}{7}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{2}{7}\\div\\frac{1}{3}=\\frac{2}{7}\\times\\frac{3}{1}$. מונה: $2\\times3=6$. מכנה: $7\\times1=7$. $=\\frac{6}{7}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-12",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{3}\\div\\frac{3}{5}$.",
    "options": [
      "$\\frac{5}{9}$",
      "$\\frac{1}{5}$",
      "$\\frac{10}{9}$",
      "$\\frac{34}{45}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{1}{3}\\div\\frac{3}{5}=\\frac{1}{3}\\times\\frac{5}{3}$. מונה: $1\\times5=5$. מכנה: $3\\times3=9$. $=\\frac{5}{9}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-13",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{3}{8}\\times\\frac{2}{5}$.",
    "options": [
      "$\\frac{3}{20}$",
      "$\\frac{15}{16}$",
      "$\\frac{3}{10}$",
      "$\\frac{11}{40}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $3\\times2=6$. מכנה: $8\\times5=40$. $\\frac{3}{8}\\times\\frac{2}{5}=\\frac{6}{40}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{6}{40}=\\frac{3}{20}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-14",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{3}\\times\\frac{3}{4}$.",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{8}{9}$",
      "$1$",
      "$\\frac{3}{4}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $2\\times3=6$. מכנה: $3\\times4=12$. $\\frac{2}{3}\\times\\frac{3}{4}=\\frac{6}{12}$ מצמצמים: מחלקים מונה ומכנה ב-$6$: $\\frac{6}{12}=\\frac{1}{2}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-15",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{6}\\div\\frac{2}{3}$.",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{9}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{12}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{1}{6}\\div\\frac{2}{3}=\\frac{1}{6}\\times\\frac{3}{2}$. מונה: $1\\times3=3$. מכנה: $6\\times2=12$. $=\\frac{3}{12}$ מצמצמים: מחלקים מונה ומכנה ב-$3$: $\\frac{3}{12}=\\frac{1}{4}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-16",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{3}{5}\\times\\frac{1}{2}$.",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{6}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $3\\times1=3$. מכנה: $5\\times2=10$. $\\frac{3}{5}\\times\\frac{1}{2}=\\frac{3}{10}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-17",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{5}{6}\\div\\frac{1}{4}$.",
    "options": [
      "$\\frac{10}{3}$",
      "$\\frac{5}{24}$",
      "$\\frac{20}{3}$",
      "$\\frac{7}{2}$"
    ],
    "correct_index": 0,
    "explanation": "הופכים את המחלק: $\\frac{5}{6}\\div\\frac{1}{4}=\\frac{5}{6}\\times\\frac{4}{1}$. מונה: $5\\times4=20$. מכנה: $6\\times1=6$. $=\\frac{20}{6}$ מצמצמים: מחלקים מונה ומכנה ב-$2$: $\\frac{20}{6}=\\frac{10}{3}$."
  },
  {
    "id": "q-q-g6-fractions-mul-div-18",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{7}\\times\\frac{1}{3}$.",
    "options": [
      "$\\frac{2}{21}$",
      "$\\frac{6}{7}$",
      "$\\frac{4}{21}$",
      "$\\frac{5}{21}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $2\\times1=2$. מכנה: $7\\times3=21$. $\\frac{2}{7}\\times\\frac{1}{3}=\\frac{2}{21}$"
  },
  {
    "id": "q-q-g6-fractions-mul-div-19",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{2}\\times\\frac{1}{3}$.",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{3}{2}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "מונה: $1\\times1=1$. מכנה: $2\\times3=6$. $\\frac{1}{2}\\times\\frac{1}{3}=\\frac{1}{6}$"
  },
  {
    "id": "q-g6-dec-1",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "question_text": "מהו $0.6\\times 0.5$?",
    "options": [
      "$0.3$",
      "$0.11$",
      "$3$",
      "$0.03$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $0.6\\times 0.5=0.3$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g6-decimals-mul-div-1",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.5$ או $1.5$?",
    "options": [
      "$1.5$",
      "$0.5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $1.5$ גדול מ-$0.5$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-2",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $5.5\\times 2.5$.",
    "options": [
      "$13.75$",
      "$10$",
      "$14.75$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "כופלים בלי הנקודות: $55\\times25=1{,}375$. סופרים ספרות אחרי הנקודה: $1+1=2$. שמים $2$ ספרות אחרי הנקודה: $13.75$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-3",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $4.0\\times 0.5$.",
    "options": [
      "$2$",
      "$0$",
      "$3$",
      "$4.5$"
    ],
    "correct_index": 0,
    "explanation": "כופלים בלי הנקודות: $40\\times5=200$. סופרים ספרות אחרי הנקודה: $1+1=2$. שמים $2$ ספרות אחרי הנקודה: $2$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-4",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $2.3-1.1$.",
    "options": [
      "$1.2$",
      "$2.2$",
      "$1.1$",
      "$3.4$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $2.3$ ו-$1.1$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $2.3-1.1=1.2$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-5",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $2.3+1.1$.",
    "options": [
      "$3.4$",
      "$4.4$",
      "$3.3$",
      "$1.2$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $2.3$ ו-$1.1$. מחברים כמו מספרים שלמים, והנקודה נשארת במקום: $2.3+1.1=3.4$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-6",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $1.5+0.5$.",
    "options": [
      "$2$",
      "$3$",
      "$1.9$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $1.5$ ו-$0.5$. מחברים כמו מספרים שלמים, והנקודה נשארת במקום: $1.5+0.5=2.0$. $=2$"
  },
  {
    "id": "q-q-g6-decimals-mul-div-7",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $3.6$ או $0.2$?",
    "options": [
      "$3.6$",
      "$0.2$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $3.6$ גדול מ-$0.2$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-8",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $2.5-0.5$.",
    "options": [
      "$2$",
      "$3$",
      "$1.9$",
      "$2.1$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $2.5$ ו-$0.5$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $2.5-0.5=2.0$. $=2$"
  },
  {
    "id": "q-q-g6-decimals-mul-div-9",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $6.4-1.6$.",
    "options": [
      "$4.8$",
      "$5.8$",
      "$4.7$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $6.4$ ו-$1.6$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $6.4-1.6=4.8$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-10",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $3.5-1.25$.",
    "options": [
      "$2.25$",
      "$3.25$",
      "$2.15$",
      "$4.75$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודה מתחת לנקודה, ומשלימים אפסים: $3.50$ ו-$1.25$. מחסרים כמו מספרים שלמים, והנקודה נשארת במקום: $3.50-1.25=2.25$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-11",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $4.2$ או $0.25$?",
    "options": [
      "$4.2$",
      "$0.25$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $4.2$ גדול מ-$0.25$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-12",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $2.3\\times 1.1$.",
    "options": [
      "$2.53$",
      "$2$",
      "$3.53$",
      "$3.4$"
    ],
    "correct_index": 0,
    "explanation": "כופלים בלי הנקודות: $23\\times11=253$. סופרים ספרות אחרי הנקודה: $1+1=2$. שמים $2$ ספרות אחרי הנקודה: $2.53$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-13",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $1.2\\times 0.4$.",
    "options": [
      "$0.48$",
      "$0$",
      "$1.48$",
      "$1.6$"
    ],
    "correct_index": 0,
    "explanation": "כופלים בלי הנקודות: $12\\times4=48$. סופרים ספרות אחרי הנקודה: $1+1=2$. שמים $2$ ספרות אחרי הנקודה: $0.48$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-14",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.35$ או $1.2$?",
    "options": [
      "$1.2$",
      "$0.35$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $1.2$ גדול מ-$0.35$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-15",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.25$ או $0.7$?",
    "options": [
      "$0.7$",
      "$0.25$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.7$ גדול מ-$0.25$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-16",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $5.25$ או $0.3$?",
    "options": [
      "$5.25$",
      "$0.3$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $5.25$ גדול מ-$0.3$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-17",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $3.5\\times 1.25$.",
    "options": [
      "$4.375$",
      "$3$",
      "$5.375$",
      "$4.75$"
    ],
    "correct_index": 0,
    "explanation": "כופלים בלי הנקודות: $35\\times125=4{,}375$. סופרים ספרות אחרי הנקודה: $1+2=3$. שמים $3$ ספרות אחרי הנקודה: $4.375$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-18",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.1$ או $0.35$?",
    "options": [
      "$0.35$",
      "$0.1$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.35$ גדול מ-$0.1$."
  },
  {
    "id": "q-q-g6-decimals-mul-div-19",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.05$ או $0.1$?",
    "options": [
      "$0.1$",
      "$0.05$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.1$ גדול מ-$0.05$."
  },
  {
    "id": "q-g6-ns-1",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "question_text": "מהו $3+(4\\times 2)$?",
    "options": [
      "$11$",
      "$14$",
      "$10$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "סדר פעולות: $3+8=11$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g6-number-sets-1",
    "topic_id": "g6-number-sets",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזו קבוצה היא הרחבה ביותר (מכילה את שתי האחרות)?",
    "options": [
      "הרציונליים",
      "השלמים",
      "הטבעיים",
      "כולן באותו גודל"
    ],
    "correct_index": 0,
    "explanation": "כל טבעי הוא שלם, וכל שלם הוא רציונלי. לכן הרציונליים מכילים את שתי הקבוצות האחרות."
  },
  {
    "id": "q-q-g6-number-sets-2",
    "topic_id": "g6-number-sets",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים אינו מספר שלם?",
    "options": [
      "$0.5$",
      "$10$",
      "$0$",
      "$-3$"
    ],
    "correct_index": 0,
    "explanation": "$10$, $0$ ו-$-3$ שלמים. $0.5$ — חצי, אינו שלם."
  },
  {
    "id": "q-q-g6-number-sets-3",
    "topic_id": "g6-number-sets",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמשפטים הבאים נכון?",
    "options": [
      "$-4+4=0$",
      "$-4+4=8$",
      "$-4+4=-8$",
      "$-4+4=4$"
    ],
    "correct_index": 0,
    "explanation": "$-4$ ו-$4$ — מספרים נגדיים. סכום של מספרים נגדיים הוא $0$."
  },
  {
    "id": "q-q-g6-number-sets-4",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא רציונלי אך **אינו** שלם?",
    "options": [
      "$\\frac{2}{3}$",
      "$5$",
      "$-2$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "$5$, $-2$, $0$ — שלמים (וגם רציונליים). $\\frac{2}{3}$ — שבר, רציונלי, ואינו שלם."
  },
  {
    "id": "q-q-g6-number-sets-6",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים שייך לקבוצת הטבעיים?",
    "options": [
      "$5$",
      "$0$",
      "$-1$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "טבעיים: $1, 2, 3, \\ldots$ $0$ אינו טבעי; $-1$ שלילי; $\\frac{1}{2}$ שבר. $5$ — טבעי."
  },
  {
    "id": "q-q-g6-number-sets-7",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כל מספר שלם הוא גם:",
    "options": [
      "רציונלי",
      "טבעי",
      "חיובי",
      "זוגי"
    ],
    "correct_index": 0,
    "explanation": "כל שלם אפשר לכתוב כשבר עם מכנה $1$: $-5=\\frac{-5}{1}$. לכן כל שלם הוא רציונלי. לא כל שלם טבעי או חיובי (למשל $-5$)."
  },
  {
    "id": "q-q-g6-number-sets-8",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זה $-7+7$?",
    "options": [
      "$0$",
      "$-14$",
      "$14$",
      "$-1$"
    ],
    "correct_index": 0,
    "explanation": "$-7$ ו-$7$ הם מספרים נגדיים — באותו מרחק מ-$0$ משני הצדדים. סכום של מספרים נגדיים: $0$."
  },
  {
    "id": "q-q-g6-number-sets-9",
    "topic_id": "g6-number-sets",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים **אינו** מספר שלם?",
    "options": [
      "$\\frac{7}{2}$",
      "$-4$",
      "$0$",
      "$\\frac{8}{2}$"
    ],
    "correct_index": 0,
    "explanation": "$-4$ ו-$0$ שלמים; $\\frac{8}{2}=4$ — שלם. $\\frac{7}{2}=3.5$ — לא שלם."
  },
  {
    "id": "q-q-g6-number-sets-10",
    "topic_id": "g6-number-sets",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "האם $\\frac{22}{7}$ הוא מספר רציונלי?",
    "options": [
      "כן — הוא כתוב כשבר של שני מספרים שלמים",
      "לא — הוא לא מספר שלם",
      "לא — כי הוא גדול מ-$1$",
      "רק אם מצמצמים אותו"
    ],
    "correct_index": 0,
    "explanation": "רציונלי — מספר שאפשר לכתוב כשבר $\\frac{a}{b}$ של שלמים ($b\\neq0$). $\\frac{22}{7}$ כבר כתוב כך — לכן הוא רציונלי."
  },
  {
    "id": "q-q-g6-number-sets-11",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $-2$ או $-5$?",
    "options": [
      "$-2$",
      "$-5$",
      "הם שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "התשובה הנכונה היא $-2$."
  },
  {
    "id": "q-q-g6-number-sets-12",
    "topic_id": "g6-number-sets",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאילו קבוצות שייך המספר $1$?",
    "options": [
      "לטבעיים, לשלמים ולרציונליים",
      "רק לטבעיים",
      "רק לרציונליים",
      "לאף קבוצה"
    ],
    "correct_index": 0,
    "explanation": "$1$ הוא מספר טבעי. כל טבעי הוא גם שלם. כל שלם הוא גם רציונלי: $1=\\frac{1}{1}$."
  },
  {
    "id": "q-q-g6-number-sets-13",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זה $(-6):3$?",
    "options": [
      "$-2$",
      "$2$",
      "$-3$",
      "$-18$"
    ],
    "correct_index": 0,
    "explanation": "$6:3=2$ שלילי חלקי חיובי — התוצאה שלילית. $(-6):3=-2$"
  },
  {
    "id": "q-q-g6-number-sets-14",
    "topic_id": "g6-number-sets",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לאילו קבוצות שייך המספר $\\frac{-4}{2}$?",
    "options": [
      "לשלמים ולרציונליים",
      "רק לטבעיים",
      "לאף קבוצה",
      "רק לרציונליים, לא לשלמים"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{-4}{2}=-2$ $-2$ הוא מספר שלם (שלילי), ולכן גם רציונלי. הוא אינו טבעי — טבעיים הם חיוביים."
  },
  {
    "id": "q-q-g6-number-sets-15",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא מספר שלם?",
    "options": [
      "$-3$",
      "$0.5$",
      "$\\frac{1}{3}$",
      "$2.7$"
    ],
    "correct_index": 0,
    "explanation": "שלמים — בלי חלק שברי: $\\ldots,-2,-1,0,1,2,\\ldots$ $-3$ — שלם (שלילי). $0.5$, $\\frac{1}{3}$, $2.7$ — יש חלק שברי."
  },
  {
    "id": "q-q-g6-number-sets-16",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זה $\\sqrt{9}$?",
    "options": [
      "$3$",
      "$9$",
      "$4.5$",
      "$81$"
    ],
    "correct_index": 0,
    "explanation": "$\\sqrt{9}$ — המספר החיובי שכפול עצמו נותן $9$. $3\\times3=9$, לכן $\\sqrt{9}=3$."
  },
  {
    "id": "q-q-g6-number-sets-17",
    "topic_id": "g6-number-sets",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזו קבוצה שייך המספר $0$?",
    "options": [
      "לשלמים (ולכן גם לרציונליים)",
      "רק לטבעיים",
      "לאף קבוצה",
      "רק לשברים"
    ],
    "correct_index": 0,
    "explanation": "$0$ אינו טבעי (הטבעיים מתחילים ב-$1$). $0$ הוא מספר שלם. וכל שלם הוא גם רציונלי: $0=\\frac{0}{1}$."
  },
  {
    "id": "q-q-g6-number-sets-18",
    "topic_id": "g6-number-sets",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא מספר טבעי?",
    "options": [
      "$7$",
      "$-2$",
      "$-\\frac{3}{4}$",
      "$0.5$"
    ],
    "correct_index": 0,
    "explanation": "טבעיים: $1, 2, 3, \\ldots$ $-2$ ו-$-\\frac{3}{4}$ שליליים; $0.5$ אינו שלם. $7$ — טבעי."
  },
  {
    "id": "q-q-g6-number-sets-19",
    "topic_id": "g6-number-sets",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו רשימה מתארת את קבוצת המספרים השלמים?",
    "options": [
      "$\\ldots,-2,-1,0,1,2,\\ldots$",
      "$1,2,3,\\ldots$",
      "$0,1,2,3,\\ldots$",
      "$\\frac{1}{2},\\frac{1}{3},\\frac{1}{4},\\ldots$"
    ],
    "correct_index": 0,
    "explanation": "השלמים כוללים את הטבעיים, את $0$ ואת השליליים. לכן הם נמשכים לשני הכיוונים: $\\ldots,-2,-1,0,1,2,\\ldots$"
  },
  {
    "id": "q-g6-geo-1",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "question_text": "היקף עיגול עם רדיוס $7$ (השתמשו $\\pi$):",
    "options": [
      "$14\\pi$",
      "$49\\pi$",
      "$7\\pi$",
      "$21\\pi$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2\\pi r=14\\pi$.",
    "type": "mcq"
  },
  {
    "id": "q-q-g6-geometry-1",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $11$ ורוחבו $8$?",
    "options": [
      "$88$",
      "$38$",
      "$19$",
      "$99$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $11\\times 8=88$."
  },
  {
    "id": "q-q-g6-geometry-2",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $5$?",
    "options": [
      "$20$",
      "$25$",
      "$10$",
      "$21$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 5=20$."
  },
  {
    "id": "q-q-g6-geometry-3",
    "topic_id": "g6-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $5$?",
    "options": [
      "$25$",
      "$20$",
      "$10$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $5^2=25$."
  },
  {
    "id": "q-q-g6-geometry-4",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $4$, $7$ ו-$6$?",
    "options": [
      "$168$",
      "$17$",
      "$188$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $4\\times 7\\times 6=168$."
  },
  {
    "id": "q-q-g6-geometry-5",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $11$?",
    "options": [
      "$44$",
      "$121$",
      "$22$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 11=44$."
  },
  {
    "id": "q-q-g6-geometry-6",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $10$ ורוחבו $3$?",
    "options": [
      "$26$",
      "$30$",
      "$13$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(10+3)=26$."
  },
  {
    "id": "q-q-g6-geometry-7",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $4$ ורוחבו $8$?",
    "options": [
      "$32$",
      "$24$",
      "$12$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $4\\times 8=32$."
  },
  {
    "id": "q-q-g6-geometry-8",
    "topic_id": "g6-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $11$?",
    "options": [
      "$121$",
      "$44$",
      "$22$",
      "$132$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $11^2=121$."
  },
  {
    "id": "q-q-g6-geometry-9",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $4$ ורוחבו $9$?",
    "options": [
      "$36$",
      "$26$",
      "$13$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $4\\times 9=36$."
  },
  {
    "id": "q-q-g6-geometry-10",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $10$ ורוחבו $9$?",
    "options": [
      "$90$",
      "$38$",
      "$19$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $10\\times 9=90$."
  },
  {
    "id": "q-q-g6-geometry-11",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $9$?",
    "options": [
      "$36$",
      "$81$",
      "$18$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 9=36$."
  },
  {
    "id": "q-q-g6-geometry-12",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $10$, $9$ ו-$5$?",
    "options": [
      "$450$",
      "$24$",
      "$370$",
      "$90$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $10\\times 9\\times 5=450$."
  },
  {
    "id": "q-q-g6-geometry-13",
    "topic_id": "g6-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה השטח של ריבוע שאורך צלעו $7$?",
    "options": [
      "$49$",
      "$28$",
      "$14$",
      "$56$"
    ],
    "correct_index": 0,
    "explanation": "שטח ריבוע הוא צלע בריבוע: $7^2=49$."
  },
  {
    "id": "q-q-g6-geometry-14",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $11$, $8$ ו-$3$?",
    "options": [
      "$264$",
      "$22$",
      "$290$",
      "$88$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $11\\times 8\\times 3=264$."
  },
  {
    "id": "q-q-g6-geometry-15",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $9$, $5$ ו-$5$?",
    "options": [
      "$225$",
      "$19$",
      "$230$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $9\\times 5\\times 5=225$."
  },
  {
    "id": "q-q-g6-geometry-16",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה השטח של מלבן שאורכו $5$ ורוחבו $6$?",
    "options": [
      "$30$",
      "$22$",
      "$11$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $5\\times 6=30$."
  },
  {
    "id": "q-q-g6-geometry-17",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של ריבוע שאורך צלעו $3$?",
    "options": [
      "$12$",
      "$9$",
      "$6$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "היקף ריבוע הוא 4 כפול הצלע: $4\\times 3=12$."
  },
  {
    "id": "q-q-g6-geometry-18",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן שאורכו $3$ ורוחבו $8$?",
    "options": [
      "$22$",
      "$24$",
      "$11$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן הוא סכום כל הצלעות: $2\\times(3+8)=22$."
  },
  {
    "id": "q-q-g6-geometry-19",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הנפח של תיבה שממדיה $3$, $4$ ו-$4$?",
    "options": [
      "$48$",
      "$11$",
      "$80$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $3\\times 4\\times 4=48$."
  },
  {
    "id": "q-g6-dp-1",
    "topic_id": "g6-data-prob",
    "difficulty": 2,
    "question_text": "קובייה הוגנת: $P(6)$?",
    "options": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "תוצאה אחת מתוך שש.",
    "type": "mcq"
  },
  {
    "id": "q-q-g6-data-prob-1",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 6, 7, 25, 28$?",
    "options": [
      "$7$",
      "$6$",
      "$25$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 6, 7, 25, 28$. יש 5 מספרים, והאמצעי הוא השלישי — $7$."
  },
  {
    "id": "q-q-g6-data-prob-2",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 10, 11, 17, 24$?",
    "options": [
      "$11$",
      "$10$",
      "$17$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 10, 11, 17, 24$. יש 5 מספרים, והאמצעי הוא השלישי — $11$."
  },
  {
    "id": "q-q-g6-data-prob-3",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 13, 16, 17, 19$?",
    "options": [
      "$16$",
      "$13$",
      "$17$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 13, 16, 17, 19$. יש 5 מספרים, והאמצעי הוא השלישי — $16$."
  },
  {
    "id": "q-q-g6-data-prob-4",
    "topic_id": "g6-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $4, 10, 15, 22, 24$?",
    "options": [
      "$15$",
      "$4$",
      "$18$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $75$. מחלקים במספר המספרים ($5$): $75:5=15$."
  },
  {
    "id": "q-q-g6-data-prob-5",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מטילים מטבע הוגן פעם אחת. מה ההסתברות לקבל \"עץ\"?",
    "options": [
      "$\\frac{1}{2}$",
      "$1$",
      "$0$",
      "$\\frac{1}{3}$"
    ],
    "correct_index": 0,
    "explanation": "להטלת מטבע הוגן יש שתי תוצאות שוות-סבירות (עץ או פלי), ולכן ההסתברות לעץ היא $\\frac{1}{2}$."
  },
  {
    "id": "q-q-g6-data-prob-6",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $3, 4, 10, 22, 27$?",
    "options": [
      "$10$",
      "$4$",
      "$22$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $3, 4, 10, 22, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $10$."
  },
  {
    "id": "q-q-g6-data-prob-7",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 11, 25, 26, 27$?",
    "options": [
      "$25$",
      "$11$",
      "$26$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 11, 25, 26, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $25$."
  },
  {
    "id": "q-q-g6-data-prob-8",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 10, 13, 17, 29$?",
    "options": [
      "$13$",
      "$10$",
      "$17$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 10, 13, 17, 29$. יש 5 מספרים, והאמצעי הוא השלישי — $13$."
  },
  {
    "id": "q-q-g6-data-prob-9",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $10, 13, 20, 23, 25$?",
    "options": [
      "$20$",
      "$13$",
      "$23$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $10, 13, 20, 23, 25$. יש 5 מספרים, והאמצעי הוא השלישי — $20$."
  },
  {
    "id": "q-q-g6-data-prob-10",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 3, 6, 18, 22$?",
    "options": [
      "$6$",
      "$3$",
      "$18$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 3, 6, 18, 22$. יש 5 מספרים, והאמצעי הוא השלישי — $6$."
  },
  {
    "id": "q-q-g6-data-prob-11",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $5, 11, 16, 25, 26$?",
    "options": [
      "$16$",
      "$11$",
      "$25$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $5, 11, 16, 25, 26$. יש 5 מספרים, והאמצעי הוא השלישי — $16$."
  },
  {
    "id": "q-q-g6-data-prob-12",
    "topic_id": "g6-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו הממוצע של המספרים $5, 12, 19, 25, 29$?",
    "options": [
      "$18$",
      "$19$",
      "$21$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "סכום המספרים: $90$. מחלקים במספר המספרים ($5$): $90:5=18$."
  },
  {
    "id": "q-q-g6-data-prob-13",
    "topic_id": "g6-data-prob",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו השכיח של המספרים $3, 7, 7, 2$?",
    "options": [
      "$2$",
      "$19$",
      "$7$",
      "$3$"
    ],
    "correct_index": 2,
    "explanation": "השכיח (המוד) הוא הערך שחוזר הכי הרבה פעמים ברשימה $3,7,7,2$: $7$."
  },
  {
    "id": "q-q-g6-data-prob-14",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $6, 15, 23, 26, 29$?",
    "options": [
      "$23$",
      "$15$",
      "$26$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $6, 15, 23, 26, 29$. יש 5 מספרים, והאמצעי הוא השלישי — $23$."
  },
  {
    "id": "q-q-g6-data-prob-15",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $2, 14, 17, 20, 27$?",
    "options": [
      "$17$",
      "$14$",
      "$20$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $2, 14, 17, 20, 27$. יש 5 מספרים, והאמצעי הוא השלישי — $17$."
  },
  {
    "id": "q-q-g6-data-prob-16",
    "topic_id": "g6-data-prob",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בקבוצה יש $4$ בנים ו-$6$ בנות. כמה ילדים יש בקבוצה בסך הכול?",
    "options": [
      "$4$",
      "$6$",
      "$10$",
      "$2$"
    ],
    "correct_index": 2,
    "explanation": "מחברים את שתי הקבוצות: $4+6=10$."
  },
  {
    "id": "q-q-g6-data-prob-17",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $12, 20, 23, 24, 29$?",
    "options": [
      "$23$",
      "$20$",
      "$24$",
      "$22$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $12, 20, 23, 24, 29$. יש 5 מספרים, והאמצעי הוא השלישי — $23$."
  },
  {
    "id": "q-q-g6-data-prob-18",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $4, 6, 11, 14, 29$?",
    "options": [
      "$11$",
      "$6$",
      "$14$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $4, 6, 11, 14, 29$. יש 5 מספרים, והאמצעי הוא השלישי — $11$."
  },
  {
    "id": "q-q-g6-data-prob-19",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החציון של המספרים $3, 5, 13, 15, 20$?",
    "options": [
      "$13$",
      "$5$",
      "$15$",
      "$11$"
    ],
    "correct_index": 0,
    "explanation": "ממיינים: $3, 5, 13, 15, 20$. יש 5 מספרים, והאמצעי הוא השלישי — $13$."
  },
  {
    "id": "q-g5-numbers-million-1",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה הספרה שנמצאת במקום עשרות האלפים במספר $3{,}458{,}921$?",
    "options": [
      "$5$",
      "$4$",
      "$8$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "פירוק המספר: מיליונים־$3$, מאות אלפים־$4$, עשרות אלפים־$5$, אלפים־$8$, מאות־$9$, עשרות־$2$, יחידות־$1$."
  },
  {
    "id": "q-g5-numbers-million-2",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר מתאים לתיאור \"שני מיליון שלוש מאות אלף וארבעים ואחת\"?",
    "options": [
      "$2{,}300{,}041$",
      "$2{,}340{,}041$",
      "$2{,}300{,}410$",
      "$2{,}030{,}041$"
    ],
    "correct_index": 0,
    "explanation": "$2$ מיליון $+300{,}000+41=2{,}300{,}041$."
  },
  {
    "id": "q-g5-numbers-million-3",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים גדול יותר: $4{,}502{,}300$ או $4{,}520{,}030$?",
    "options": [
      "$4{,}520{,}030$",
      "$4{,}502{,}300$",
      "שני המספרים שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה אחר ספרה: שתי הספרות הראשונות זהות ($4{,}5$), ובמקום עשרות האלפים יש $2$ מול $0$ — לכן $4{,}520{,}030$ גדול יותר."
  },
  {
    "id": "q-g5-numbers-million-4",
    "topic_id": "g5-numbers-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה המספר העוקב (הבא) של $999{,}999$?",
    "options": [
      "$1{,}000{,}000$",
      "$999{,}998$",
      "$1{,}000{,}999$",
      "$9{,}999{,}999$"
    ],
    "correct_index": 0,
    "explanation": "המספר הבא אחרי $999{,}999$ הוא $1{,}000{,}000$."
  },
  {
    "id": "q-g5-numbers-million-5",
    "topic_id": "g5-numbers-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה המספר הקודם ל-$5{,}000{,}000$?",
    "options": [
      "$4{,}999{,}999$",
      "$5{,}000{,}001$",
      "$4{,}999{,}000$",
      "$4{,}900{,}999$"
    ],
    "correct_index": 0,
    "explanation": "המספר שלפני $5{,}000{,}000$ הוא $4{,}999{,}999$."
  },
  {
    "id": "q-g5-numbers-million-6",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מי הקטן ביותר מבין $812{,}400$, $812{,}040$ ו-$821{,}004$?",
    "options": [
      "$812{,}040$",
      "$812{,}400$",
      "$821{,}004$",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "בשני המספרים הראשונים ספרת עשרות האלפים והאלפים זהה ($812$), ובמקום המאות יש $0$ מול $4$ — לכן $812{,}040$ קטן יותר; $821{,}004$ גדול משניהם."
  },
  {
    "id": "q-g5-numbers-million-7",
    "topic_id": "g5-numbers-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה אלפים יש במספר $47{,}000$?",
    "options": [
      "$47$",
      "$470$",
      "$4{,}700$",
      "$4.7$"
    ],
    "correct_index": 0,
    "explanation": "$47{,}000=47\\times 1{,}000$, כלומר $47$ אלפים."
  },
  {
    "id": "q-g5-numbers-million-8",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בנו את המספר הגדול ביותר בעל $4$ ספרות שונות זו מזו, מתוך הספרות $3,0,7,5$.",
    "options": [
      "$7{,}530$",
      "$7{,}503$",
      "$5{,}730$",
      "$3{,}750$"
    ],
    "correct_index": 0,
    "explanation": "כדי לקבל את המספר הגדול ביותר מסדרים את הספרות מהגדולה לקטנה: $7,5,3,0$ — כלומר $7{,}530$."
  },
  {
    "id": "q-g5-numbers-million-9",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה הערך של הספרה $6$ במספר $1{,}634{,}289$?",
    "options": [
      "$600{,}000$",
      "$60{,}000$",
      "$6{,}000$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "הספרה $6$ נמצאת במקום מאות האלפים, ולכן ערכה $600{,}000$."
  },
  {
    "id": "q-g5-numbers-million-10",
    "topic_id": "g5-numbers-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מי הגדול מבין $999{,}000$, $1{,}000{,}000$, $998{,}999$ ו-$999{,}999$?",
    "options": [
      "$1{,}000{,}000$",
      "$999{,}999$",
      "$999{,}000$",
      "$998{,}999$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}000{,}000$ הוא היחיד מבין הארבעה בעל $7$ ספרות, ולכן הוא הגדול ביותר."
  },
  {
    "id": "q-g5-numbers-million-11",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "השלימו: $2{,}750{,}000=2{,}000{,}000+700{,}000+\\_\\_\\_\\_$",
    "options": [
      "$50{,}000$",
      "$5{,}000$",
      "$500{,}000$",
      "$75{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$2{,}750{,}000-2{,}700{,}000=50{,}000$."
  },
  {
    "id": "q-g5-numbers-million-12",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה עשרות אלפים יש במספר $360{,}000$?",
    "options": [
      "$36$",
      "$3.6$",
      "$360$",
      "$3{,}600$"
    ],
    "correct_index": 0,
    "explanation": "$360{,}000\\div 10{,}000=36$."
  },
  {
    "id": "q-g5-numbers-million-13",
    "topic_id": "g5-numbers-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר מתאים לתיאור \"מיליון מאתיים וחמישה אלפים\"?",
    "options": [
      "$1{,}205{,}000$",
      "$1{,}250{,}000$",
      "$1{,}025{,}000$",
      "$1{,}000{,}205$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}000{,}000+205{,}000=1{,}205{,}000$."
  },
  {
    "id": "q-g5-numbers-million-14",
    "topic_id": "g5-numbers-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה גדול יותר: $6$ מיליון או $5{,}999{,}999$?",
    "options": [
      "$6$ מיליון",
      "$5{,}999{,}999$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$6$ מיליון שווה ל-$6{,}000{,}000$, וזה גדול ב-$1$ מ-$5{,}999{,}999$."
  },
  {
    "id": "q-g5-numbers-million-15",
    "topic_id": "g5-numbers-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השלימו את הסדרה: $100{,}000$, $200{,}000$, $300{,}000$, $\\_\\_\\_\\_$",
    "options": [
      "$400{,}000$",
      "$310{,}000$",
      "$350{,}000$",
      "$500{,}000$"
    ],
    "correct_index": 0,
    "explanation": "הסדרה עולה בקפיצות של $100{,}000$, ולכן האיבר הבא הוא $400{,}000$."
  },
  {
    "id": "q-g5-primes-1",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא מספר ראשוני?",
    "options": [
      "$17$",
      "$9$",
      "$15$",
      "$21$"
    ],
    "correct_index": 0,
    "explanation": "$9=3\\times 3$, $15=3\\times 5$, $21=3\\times 7$ — כולם פריקים. $17$ מתחלק רק ב-$1$ ובעצמו, ולכן הוא ראשוני."
  },
  {
    "id": "q-g5-primes-2",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא מספר פריק?",
    "options": [
      "$27$",
      "$13$",
      "$19$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "$27=3\\times 3\\times 3$ — פריק. $13,19,23$ הם מספרים ראשוניים."
  },
  {
    "id": "q-g5-primes-3",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו הפירוק לגורמים ראשוניים של $24$?",
    "options": [
      "$2\\times 2\\times 2\\times 3$",
      "$2\\times 3\\times 4$",
      "$2\\times 2\\times 6$",
      "$3\\times 8$"
    ],
    "correct_index": 0,
    "explanation": "$24=2\\times 2\\times 2\\times 3$ — כל הגורמים ראשוניים. באפשרויות האחרות מופיעים $4$, $6$ או $8$ שאינם ראשוניים."
  },
  {
    "id": "q-g5-primes-4",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מחלקים (גורמים) יש למספר $12$?",
    "options": [
      "$6$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "המחלקים של $12$ הם $1,2,3,4,6,12$ — סך הכול $6$ מחלקים."
  },
  {
    "id": "q-g5-primes-5",
    "topic_id": "g5-primes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם המספר $1$ הוא ראשוני, פריק, או אף אחד מהם?",
    "options": [
      "אף אחד מהם",
      "ראשוני",
      "פריק",
      "גם ראשוני וגם פריק"
    ],
    "correct_index": 0,
    "explanation": "$1$ אינו נחשב ראשוני (יש לו מחלק אחד בלבד) ואינו פריק — הוא אינו שייך לאף אחת מהקבוצות."
  },
  {
    "id": "q-g5-primes-6",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו הגורם המשותף הגדול ביותר של $18$ ו-$24$?",
    "options": [
      "$6$",
      "$2$",
      "$3$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "המחלקים המשותפים של $18$ ו-$24$ הם $1,2,3,6$ — הגדול שבהם הוא $6$."
  },
  {
    "id": "q-g5-primes-7",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהם הגורמים הראשוניים של $30$?",
    "options": [
      "$2,3,5$",
      "$2,3,6$",
      "$3,5,10$",
      "$2,5,6$"
    ],
    "correct_index": 0,
    "explanation": "$30=2\\times 3\\times 5$ — כל הגורמים במכפלה זו ראשוניים."
  },
  {
    "id": "q-g5-primes-8",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מספרים ראשוניים יש הקטנים מ-$20$?",
    "options": [
      "$8$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "המספרים הראשוניים הקטנים מ-$20$ הם $2,3,5,7,11,13,17,19$ — סך הכול $8$."
  },
  {
    "id": "q-g5-primes-9",
    "topic_id": "g5-primes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו המספר הראשוני הקטן ביותר?",
    "options": [
      "$2$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$2$ הוא המספר הראשוני הקטן ביותר, וגם הראשוני הזוגי היחיד."
  },
  {
    "id": "q-g5-primes-10",
    "topic_id": "g5-primes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזו מהטענות הבאות מוכיחה שהמספר $207$ אינו מספר ראשוני?",
    "options": [
      "$207=9\\times 23$",
      "$207$ הוא מספר תלת-ספרתי",
      "$207\\div 1=207$",
      "$207$ הוא מספר אי-זוגי"
    ],
    "correct_index": 0,
    "explanation": "פירוק $207$ למכפלה של שני גורמים גדולים מ-$1$ ($9\\times 23$) מוכיח שיש לו מחלקים נוספים מלבד $1$ ועצמו — לכן הוא פריק."
  },
  {
    "id": "q-g5-primes-11",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהזוגות הבאים מכיל שני מספרים ראשוניים?",
    "options": [
      "$11,13$",
      "$4,6$",
      "$9,15$",
      "$8,10$"
    ],
    "correct_index": 0,
    "explanation": "$11$ ו-$13$ מתחלקים רק ב-$1$ ובעצמם. בכל שאר הזוגות לפחות מספר אחד פריק."
  },
  {
    "id": "q-g5-primes-12",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פרקו את $18$ לגורמים ראשוניים.",
    "options": [
      "$2\\times 3\\times 3$",
      "$2\\times 9$",
      "$3\\times 6$",
      "$3\\times 3\\times 3$"
    ],
    "correct_index": 0,
    "explanation": "$18=2\\times 3\\times 3$ — כל הגורמים ראשוניים. באפשרויות האחרות מופיעים $9$ ו-$6$ (לא ראשוניים) או שהמכפלה אינה שווה ל-$18$."
  },
  {
    "id": "q-g5-primes-13",
    "topic_id": "g5-primes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מספר שיש לו בדיוק שני מחלקים — $1$ ועצמו — נקרא מספר:",
    "options": [
      "ראשוני",
      "פריק",
      "זוגי",
      "שלם"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של מספר ראשוני."
  },
  {
    "id": "q-g5-primes-14",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק ב-$3$?",
    "options": [
      "$63$",
      "$47$",
      "$88$",
      "$101$"
    ],
    "correct_index": 0,
    "explanation": "לפי סימן ההתחלקות ב-$3$: סוכמים את הספרות. $6+3=9$ מתחלק ב-$3$, ולכן $63$ מתחלק ב-$3$."
  },
  {
    "id": "q-g5-primes-15",
    "topic_id": "g5-primes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק ב-$5$?",
    "options": [
      "$55$",
      "$42$",
      "$63$",
      "$81$"
    ],
    "correct_index": 0,
    "explanation": "מספר מתחלק ב-$5$ אם ספרת היחידות שלו היא $0$ או $5$. $55$ מסתיים ב-$5$."
  },
  {
    "id": "q-g5-fractions-meaning-1",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "השבר $\\frac{3}{4}$ מייצג גם את תרגיל החילוק:",
    "options": [
      "$3\\div 4$",
      "$4\\div 3$",
      "$3\\times 4$",
      "$3+4$"
    ],
    "correct_index": 0,
    "explanation": "שבר מייצג תמיד מנה: המונה מחולק במכנה, כלומר $\\frac{3}{4}=3\\div 4$."
  },
  {
    "id": "q-g5-fractions-meaning-2",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$5\\div 8$ שווה לשבר:",
    "options": [
      "$\\frac{5}{8}$",
      "$\\frac{8}{5}$",
      "$\\frac{5}{3}$",
      "$\\frac{3}{8}$"
    ],
    "correct_index": 0,
    "explanation": "בתרגיל חילוק $a\\div b$, המחולק ($a$) הופך למונה והמחלק ($b$) למכנה: $5\\div 8=\\frac{5}{8}$."
  },
  {
    "id": "q-g5-fractions-meaning-3",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$\\frac{2}{5}$ מ-$20$ שווה ל:",
    "options": [
      "$8$",
      "$10$",
      "$4$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "$20\\div 5=4$ (שווה לחלק אחד מתוך $5$), ואז $4\\times 2=8$."
  },
  {
    "id": "q-g5-fractions-meaning-4",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם $\\frac{1}{4}$ ממספר שווה ל-$9$, מהו המספר?",
    "options": [
      "$36$",
      "$13$",
      "$45$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "אם רבע מהמספר הוא $9$, השלם הוא $9\\times 4=36$."
  },
  {
    "id": "q-g5-fractions-meaning-5",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "הפכו את $2\\frac{3}{4}$ לשבר מדומה (לא-פשוט).",
    "options": [
      "$\\frac{11}{4}$",
      "$\\frac{9}{4}$",
      "$\\frac{11}{3}$",
      "$\\frac{8}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times 4+3=11$, ולכן $2\\frac{3}{4}=\\frac{11}{4}$."
  },
  {
    "id": "q-g5-fractions-meaning-6",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "הפכו את $\\frac{11}{4}$ למספר מעורב.",
    "options": [
      "$2\\frac{3}{4}$",
      "$3\\frac{1}{4}$",
      "$2\\frac{1}{4}$",
      "$1\\frac{3}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$11\\div 4=2$ ונשארית $3$, ולכן $\\frac{11}{4}=2\\frac{3}{4}$."
  },
  {
    "id": "q-g5-fractions-meaning-7",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בין אילו שני מספרים שלמים נמצא השבר $\\frac{7}{3}$?",
    "options": [
      "$2$ ו-$3$",
      "$1$ ו-$2$",
      "$3$ ו-$4$",
      "$0$ ו-$1$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{7}{3}=2\\frac{1}{3}$, כלומר נמצא בין $2$ ל-$3$."
  },
  {
    "id": "q-g5-fractions-meaning-8",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מתוך $40$ תלמידים, $\\frac{3}{5}$ הלכו לטיול. כמה תלמידים הלכו לטיול?",
    "options": [
      "$24$",
      "$15$",
      "$30$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "$40\\div 5=8$, ואז $8\\times 3=24$."
  },
  {
    "id": "q-g5-fractions-meaning-9",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{3}{4}$ או $\\frac{5}{8}$?",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{5}{8}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מרחיבים ל-$8$: $\\frac{3}{4}=\\frac{6}{8}$, וזה גדול מ-$\\frac{5}{8}$."
  },
  {
    "id": "q-g5-fractions-meaning-10",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מחלקים $12$ עוגות שווה בשווה בין $5$ ילדים. כמה עוגה (כשבר) מקבל כל ילד?",
    "options": [
      "$\\frac{12}{5}$",
      "$\\frac{5}{12}$",
      "$\\frac{12}{12}$",
      "$\\frac{1}{5}$"
    ],
    "correct_index": 0,
    "explanation": "חילוק $12$ עוגות בין $5$ ילדים שווה למנה $12\\div 5=\\frac{12}{5}$ עוגות לכל ילד."
  },
  {
    "id": "q-g5-fractions-meaning-11",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מתכון דורש $\\frac{2}{3}$ כוס סוכר למנה אחת. כמה כוסות סוכר צריך ל-$3$ מנות?",
    "options": [
      "$2$",
      "$1\\frac{1}{3}$",
      "$\\frac{2}{9}$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{2}{3}\\times 3=2$ כוסות."
  },
  {
    "id": "q-g5-fractions-meaning-12",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "הפכו את $\\frac{7}{2}$ למספר מעורב.",
    "options": [
      "$3\\frac{1}{2}$",
      "$2\\frac{1}{2}$",
      "$3\\frac{1}{3}$",
      "$4\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "$7\\div 2=3$ ונשארית $1$, ולכן $\\frac{7}{2}=3\\frac{1}{2}$."
  },
  {
    "id": "q-g5-fractions-meaning-13",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה שבר מייצג את הנקודה הנמצאת בדיוק באמצע בין $0$ ל-$1$ על ישר המספרים?",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$"
    ],
    "correct_index": 0,
    "explanation": "האמצע בין $0$ ל-$1$ הוא $\\frac{1}{2}$."
  },
  {
    "id": "q-g5-fractions-meaning-14",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מגרש מרובע חולק ל-$6$ חלקים שווים; $4$ חלקים נצבעו. איזה שבר מהמגרש נצבע?",
    "options": [
      "$\\frac{4}{6}$",
      "$\\frac{6}{4}$",
      "$\\frac{2}{6}$",
      "$\\frac{4}{2}$"
    ],
    "correct_index": 0,
    "explanation": "נצבעו $4$ חלקים מתוך $6$ חלקים שווים, כלומר $\\frac{4}{6}$ מהמגרש."
  },
  {
    "id": "q-g5-fractions-meaning-15",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה משפט נכון לגבי השבר $\\frac{9}{9}$?",
    "options": [
      "$\\frac{9}{9}=1$",
      "$\\frac{9}{9}=9$",
      "$\\frac{9}{9}=0$",
      "$\\frac{9}{9}$ אינו שבר תקין"
    ],
    "correct_index": 0,
    "explanation": "כאשר המונה שווה למכנה, השבר מייצג שלם אחד: $\\frac{9}{9}=1$."
  },
  {
    "id": "q-g5-decimals-intro-1",
    "topic_id": "g5-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כתבו את $\\frac{3}{10}$ כשבר עשרוני.",
    "options": [
      "$0.3$",
      "$0.03$",
      "$3.0$",
      "$0.13$"
    ],
    "correct_index": 0,
    "explanation": "עשירית אחת נכתבת כ-$0.1$, ולכן $\\frac{3}{10}=0.3$."
  },
  {
    "id": "q-g5-decimals-intro-2",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כתבו את $0.75$ כשבר פשוט מצומצם.",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{75}{10}$",
      "$\\frac{7}{5}$",
      "$\\frac{3}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$0.75=\\frac{75}{100}$, ולאחר צמצום ב-$25$ מתקבל $\\frac{3}{4}$."
  },
  {
    "id": "q-g5-decimals-intro-3",
    "topic_id": "g5-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $2.5\\times 10$?",
    "options": [
      "$25$",
      "$2.5$",
      "$250$",
      "$0.25$"
    ],
    "correct_index": 0,
    "explanation": "בכפל ב-$10$ כל ספרה זזה מקום אחד שמאלה: $2.5\\times 10=25$."
  },
  {
    "id": "q-g5-decimals-intro-4",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $3.47\\times 100$?",
    "options": [
      "$347$",
      "$34.7$",
      "$3{,}470$",
      "$0.347$"
    ],
    "correct_index": 0,
    "explanation": "בכפל ב-$100$ כל ספרה זזה שני מקומות שמאלה: $3.47\\times 100=347$."
  },
  {
    "id": "q-g5-decimals-intro-5",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $0.6\\times 1{,}000$?",
    "options": [
      "$600$",
      "$60$",
      "$6{,}000$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "בכפל ב-$1{,}000$ כל ספרה זזה שלושה מקומות שמאלה: $0.6\\times 1{,}000=600$."
  },
  {
    "id": "q-g5-decimals-intro-6",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי ספרת המאיות במספר $4.256$?",
    "options": [
      "$5$",
      "$2$",
      "$6$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "אחרי הנקודה העשרונית: עשיריות־$2$, מאיות־$5$, אלפיות־$6$."
  },
  {
    "id": "q-g5-decimals-intro-7",
    "topic_id": "g5-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.5$ או $0.45$?",
    "options": [
      "$0.5$",
      "$0.45$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$0.5=0.50$, ו-$0.50>0.45$ כי בספרת העשיריות $5>4$."
  },
  {
    "id": "q-g5-decimals-intro-8",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$1$ מ' ו-$37$ ס\"מ שווים לכמה מטרים?",
    "options": [
      "$1.37$",
      "$1.037$",
      "$13.7$",
      "$1.73$"
    ],
    "correct_index": 0,
    "explanation": "כל ס\"מ הוא מאית של מטר, ולכן $37$ ס\"מ$=0.37$ מ', וסך הכול $1.37$ מ'."
  },
  {
    "id": "q-g5-decimals-intro-9",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$250$ ס\"מ שווים לכמה מטרים?",
    "options": [
      "$2.5$",
      "$25$",
      "$0.25$",
      "$250$"
    ],
    "correct_index": 0,
    "explanation": "$100$ ס\"מ הם מטר אחד, ולכן $250$ ס\"מ$=2.5$ מ'."
  },
  {
    "id": "q-g5-decimals-intro-10",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מי הקטן ביותר מבין $0.4$, $0.25$ ו-$0.3$?",
    "options": [
      "$0.25$",
      "$0.3$",
      "$0.4$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרת העשיריות: $0.25$ (עשיריות $2$) קטן מ-$0.3$ ומ-$0.4$."
  },
  {
    "id": "q-g5-decimals-intro-11",
    "topic_id": "g5-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים שווה ל-$0.5$?",
    "options": [
      "$0.50$",
      "$0.05$",
      "$0.055$",
      "$5.0$"
    ],
    "correct_index": 0,
    "explanation": "הוספת אפס אחרי הספרות העשרוניות אינה משנה את הערך: $0.5=0.50$."
  },
  {
    "id": "q-g5-decimals-intro-12",
    "topic_id": "g5-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כתבו במספרים: \"שלוש שלמים וארבע עשיריות\".",
    "options": [
      "$3.4$",
      "$3.04$",
      "$34$",
      "$3.004$"
    ],
    "correct_index": 0,
    "explanation": "$3$ שלמים ועוד $4$ עשיריות הם $3.4$."
  },
  {
    "id": "q-g5-decimals-intro-13",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $4.2\\div 10$?",
    "options": [
      "$0.42$",
      "$42$",
      "$0.042$",
      "$4.02$"
    ],
    "correct_index": 0,
    "explanation": "בחילוק ב-$10$ כל ספרה זזה מקום אחד ימינה: $4.2\\div 10=0.42$."
  },
  {
    "id": "q-g5-decimals-intro-14",
    "topic_id": "g5-decimals-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $2.09$ או $2.9$?",
    "options": [
      "$2.9$",
      "$2.09$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "בספרת העשיריות: $2.9$ (עשיריות $9$) גדול מ-$2.09$ (עשיריות $0$)."
  },
  {
    "id": "q-g5-decimals-intro-15",
    "topic_id": "g5-decimals-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$3$ ק\"מ ו-$200$ מ' שווים לכמה ק\"מ?",
    "options": [
      "$3.2$",
      "$3.02$",
      "$3.002$",
      "$32$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}000$ מ' הם ק\"מ אחד, ולכן $200$ מ'$=0.2$ ק\"מ, וסך הכול $3.2$ ק\"מ."
  },
  {
    "id": "q-g5-geometry-triangle-1",
    "topic_id": "g5-triangle-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש שבסיסו $8$ ס\"מ וגובהו לבסיס $5$ ס\"מ. מה שטחו?",
    "options": [
      "$20$ סמ\"ר",
      "$40$ סמ\"ר",
      "$13$ סמ\"ר",
      "$10$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח משולש $=\\frac{\\text{בסיס}\\times\\text{גובה}}{2}=\\frac{8\\times 5}{2}=20$."
  },
  {
    "id": "q-g5-geometry-triangle-2",
    "topic_id": "g5-triangle-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש שבסיסו $10$ ס\"מ וגובהו $6$ ס\"מ. מה שטחו?",
    "options": [
      "$30$ סמ\"ר",
      "$60$ סמ\"ר",
      "$16$ סמ\"ר",
      "$20$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{10\\times 6}{2}=30$."
  },
  {
    "id": "q-g5-geometry-triangle-3",
    "topic_id": "g5-triangle-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה היקף משולש שצלעותיו $5$, $7$ ו-$9$ ס\"מ?",
    "options": [
      "$21$ ס\"מ",
      "$20$ ס\"מ",
      "$22$ ס\"מ",
      "$18$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "היקף הוא סכום אורכי הצלעות: $5+7+9=21$."
  },
  {
    "id": "q-g5-geometry-triangle-4",
    "topic_id": "g5-triangle-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שווה-צלעות שאורך צלעו $6$ ס\"מ. מה היקפו?",
    "options": [
      "$18$ ס\"מ",
      "$12$ ס\"מ",
      "$24$ ס\"מ",
      "$36$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "בשווה-צלעות שלוש הצלעות שוות: $6\\times 3=18$."
  },
  {
    "id": "q-g5-geometry-triangle-5",
    "topic_id": "g5-triangle-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש ישר-זווית שאורכי הניצבים בו $3$ ס\"מ ו-$4$ ס\"מ. מה שטחו?",
    "options": [
      "$6$ סמ\"ר",
      "$12$ סמ\"ר",
      "$7$ סמ\"ר",
      "$3.5$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "בישר-זווית הניצבים משמשים בסיס וגובה: $\\frac{3\\times 4}{2}=6$."
  },
  {
    "id": "q-g5-geometry-triangle-6",
    "topic_id": "g5-triangle-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח משולש הוא $24$ סמ\"ר, ובסיסו $8$ ס\"מ. מה גובהו?",
    "options": [
      "$6$ ס\"מ",
      "$3$ ס\"מ",
      "$48$ ס\"מ",
      "$16$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$24=\\frac{8\\times h}{2}$, כלומר $8\\times h=48$, ולכן $h=6$."
  },
  {
    "id": "q-g5-geometry-triangle-7",
    "topic_id": "g5-triangle-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש שווה-שוקיים שצלעותיו $7$, $7$ ו-$10$ ס\"מ. מה היקפו?",
    "options": [
      "$24$ ס\"מ",
      "$17$ ס\"מ",
      "$27$ ס\"מ",
      "$21$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$7+7+10=24$."
  },
  {
    "id": "q-g5-geometry-triangle-8",
    "topic_id": "g5-triangle-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח משולש הוא $15$ סמ\"ר, וגובהו $5$ ס\"מ. מה אורך הבסיס?",
    "options": [
      "$6$ ס\"מ",
      "$3$ ס\"מ",
      "$75$ ס\"מ",
      "$10$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$15=\\frac{b\\times 5}{2}$, כלומר $b\\times 5=30$, ולכן $b=6$."
  },
  {
    "id": "q-g5-geometry-triangle-9",
    "topic_id": "g5-triangle-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שכל זוויותיו קטנות מ-$90°$ נקרא משולש:",
    "options": [
      "חד-זוויות",
      "קהה-זווית",
      "ישר-זווית",
      "שווה-צלעות"
    ],
    "correct_index": 0,
    "explanation": "משולש שכל זוויותיו חדות (קטנות מ-$90°$) נקרא חד-זוויות."
  },
  {
    "id": "q-g5-geometry-triangle-10",
    "topic_id": "g5-triangle-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שיש בו זווית הגדולה מ-$90°$ נקרא משולש:",
    "options": [
      "קהה-זווית",
      "חד-זוויות",
      "ישר-זווית",
      "שווה-שוקיים"
    ],
    "correct_index": 0,
    "explanation": "זווית הגדולה מ-$90°$ נקראת זווית קהה, ולכן המשולש נקרא קהה-זווית."
  },
  {
    "id": "q-g5-geometry-triangle-11",
    "topic_id": "g5-triangle-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שיש בו זווית השווה בדיוק ל-$90°$ נקרא משולש:",
    "options": [
      "ישר-זווית",
      "חד-זוויות",
      "קהה-זווית",
      "שווה-צלעות"
    ],
    "correct_index": 0,
    "explanation": "זווית של בדיוק $90°$ נקראת זווית ישרה, ולכן המשולש נקרא ישר-זווית."
  },
  {
    "id": "q-g5-geometry-triangle-12",
    "topic_id": "g5-triangle-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני משולשים ישרי-זווית חופפים, שניצביהם $3$ ס\"מ ו-$4$ ס\"מ, מוצמדים ליצירת מלבן. מה שטח המלבן שנוצר?",
    "options": [
      "$12$ סמ\"ר",
      "$6$ סמ\"ר",
      "$24$ סמ\"ר",
      "$7$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "המלבן שנוצר הוא בגודל $3\\times 4$, ושטחו $12$ סמ\"ר (פי $2$ משטח משולש אחד, $6$ סמ\"ר)."
  },
  {
    "id": "q-g5-geometry-triangle-13",
    "topic_id": "g5-triangle-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שטח משולש הוא תמיד מחצית משטח המלבן הנבנה סביבו (על אותו בסיס וגובה). אם שטח המלבן הוא $40$ סמ\"ר, מה שטח המשולש?",
    "options": [
      "$20$ סמ\"ר",
      "$80$ סמ\"ר",
      "$10$ סמ\"ר",
      "$40$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$40\\div 2=20$."
  },
  {
    "id": "q-g5-geometry-triangle-14",
    "topic_id": "g5-triangle-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה היקף משולש שצלעותיו $4.5$, $3.2$ ו-$6.3$ ס\"מ?",
    "options": [
      "$14$ ס\"מ",
      "$13$ ס\"מ",
      "$14.5$ ס\"מ",
      "$12.8$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$4.5+3.2+6.3=14$."
  },
  {
    "id": "q-g5-geometry-triangle-15",
    "topic_id": "g5-triangle-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "משולש שווה-שוקיים שהיקפו $23$ ס\"מ, ואורך הבסיס $7$ ס\"מ. מה אורך כל אחת מהשוקיים השוות?",
    "options": [
      "$8$ ס\"מ",
      "$16$ ס\"מ",
      "$7$ ס\"מ",
      "$9$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "שתי השוקיים שוות: $23-7=16$, ולכל שוק $16\\div 2=8$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-1",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $9$ ס\"מ וגובהה $4$ ס\"מ. מה שטחה?",
    "options": [
      "$36$ סמ\"ר",
      "$26$ סמ\"ר",
      "$13$ סמ\"ר",
      "$18$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח מקבילית $=$ בסיס $\\times$ גובה $=9\\times 4=36$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-2",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $12$ ס\"מ וגובהה $5$ ס\"מ. מה שטחה?",
    "options": [
      "$60$ סמ\"ר",
      "$17$ סמ\"ר",
      "$34$ סמ\"ר",
      "$120$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$12\\times 5=60$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-3",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח מקבילית הוא $48$ סמ\"ר, ובסיסה $8$ ס\"מ. מה גובהה?",
    "options": [
      "$6$ ס\"מ",
      "$40$ ס\"מ",
      "$56$ ס\"מ",
      "$3$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$48\\div 8=6$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-4",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח מקבילית הוא $54$ סמ\"ר, וגובהה $6$ ס\"מ. מה אורך הבסיס?",
    "options": [
      "$9$ ס\"מ",
      "$48$ ס\"מ",
      "$60$ ס\"מ",
      "$4.5$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$54\\div 6=9$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-5",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $15$ ס\"מ וגובהה $4$ ס\"מ. מה שטחה?",
    "options": [
      "$60$ סמ\"ר",
      "$19$ סמ\"ר",
      "$30$ סמ\"ר",
      "$75$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$15\\times 4=60$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-6",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "למקבילית יש בסיס $5$ ס\"מ וגובה $4$ ס\"מ (שטח $20$ סמ\"ר). אם הגובה גדל ל-$8$ ס\"מ, והבסיס נשאר אותו הדבר, מה השטח החדש?",
    "options": [
      "$40$ סמ\"ר",
      "$20$ סמ\"ר",
      "$60$ סמ\"ר",
      "$13$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$5\\times 8=40$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-7",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לשתי מקביליות יש אותו בסיס ($10$ ס\"מ), אך לאחת גובה $3$ ס\"מ ולשנייה גובה $6$ ס\"מ. פי כמה גדול שטח המקבילית השנייה משטח הראשונה?",
    "options": [
      "$2$",
      "$3$",
      "$0.5$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "שטח ראשונה $=30$ סמ\"ר, שטח שנייה $=60$ סמ\"ר; $60\\div 30=2$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-8",
    "topic_id": "g5-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה פאות יש לפירמידה משולשת (טטרהדרון)?",
    "options": [
      "$4$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "לפירמידה משולשת יש בסיס משולש ועוד $3$ פאות צדדיות משולשות — סך הכול $4$ פאות."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-9",
    "topic_id": "g5-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה קודקודים יש לפירמידה משולשת?",
    "options": [
      "$4$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "$3$ קודקודי הבסיס ועוד קודקוד הראש — סך הכול $4$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-10",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מקצועות (צלעות) יש לפירמידה משולשת?",
    "options": [
      "$6$",
      "$4$",
      "$8$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "$3$ מקצועות בבסיס ועוד $3$ מקצועות עולים לראש — סך הכול $6$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-11",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה פאות יש לפירמידה מרובעת (בסיסה מרובע)?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "בסיס מרובע אחד ועוד $4$ פאות צדדיות משולשות — סך הכול $5$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-12",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מקצועות יש לפירמידה מרובעת?",
    "options": [
      "$8$",
      "$5$",
      "$6$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "$4$ מקצועות בבסיס ועוד $4$ מקצועות עולים לראש — סך הכול $8$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-13",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה פאות יש למנסרה משולשת?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$2$ בסיסים משולשים ועוד $3$ פאות צדדיות מלבניות — סך הכול $5$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-14",
    "topic_id": "g5-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה קודקודים יש למנסרה משולשת?",
    "options": [
      "$6$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$3$ קודקודים בכל בסיס, ושני בסיסים — סך הכול $6$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-15",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מקצועות יש למנסרה מרובעת (תיבה)?",
    "options": [
      "$12$",
      "$8$",
      "$6$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$4$ מקצועות בכל בסיס ($8$ סה\"כ) ועוד $4$ מקצועות מאונכים המחברים בין הבסיסים — סך הכול $12$."
  },
  {
    "id": "q-g5-mul-div-adv-add-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $384{,}257+219{,}648$?",
    "options": [
      "$603{,}905$",
      "$593{,}905$",
      "$604{,}905$",
      "$603{,}895$"
    ],
    "correct_index": 0,
    "explanation": "מחברים במאונך עמודה-עמודה עם העברה: $384{,}257+219{,}648=603{,}905$."
  },
  {
    "id": "q-g5-mul-div-adv-add-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $47{,}382+8{,}956$?",
    "options": [
      "$56{,}338$",
      "$55{,}338$",
      "$56{,}438$",
      "$46{,}338$"
    ],
    "correct_index": 0,
    "explanation": "$47{,}382+8{,}956=56{,}338$."
  },
  {
    "id": "q-g5-mul-div-adv-add-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $625{,}400+186{,}750$?",
    "options": [
      "$812{,}150$",
      "$811{,}150$",
      "$802{,}150$",
      "$812{,}250$"
    ],
    "correct_index": 0,
    "explanation": "$625{,}400+186{,}750=812{,}150$."
  },
  {
    "id": "q-g5-mul-div-adv-add-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בישוב גרים $128{,}450$ תושבים. עברו לגור בו עוד $6{,}780$ תושבים. כמה תושבים יש כעת?",
    "options": [
      "$135{,}230$",
      "$134{,}230$",
      "$135{,}130$",
      "$136{,}230$"
    ],
    "correct_index": 0,
    "explanation": "$128{,}450+6{,}780=135{,}230$."
  },
  {
    "id": "q-g5-mul-div-adv-add-5",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $56{,}789+34{,}567$?",
    "options": [
      "$91{,}356$",
      "$90{,}356$",
      "$91{,}456$",
      "$81{,}356$"
    ],
    "correct_index": 0,
    "explanation": "$56{,}789+34{,}567=91{,}356$."
  },
  {
    "id": "q-g5-mul-div-adv-sub-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $500{,}000-186{,}437$?",
    "options": [
      "$313{,}563$",
      "$314{,}563$",
      "$313{,}463$",
      "$323{,}563$"
    ],
    "correct_index": 0,
    "explanation": "$500{,}000-186{,}437=313{,}563$."
  },
  {
    "id": "q-g5-mul-div-adv-sub-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $723{,}450-458{,}900$?",
    "options": [
      "$264{,}550$",
      "$265{,}550$",
      "$264{,}450$",
      "$274{,}550$"
    ],
    "correct_index": 0,
    "explanation": "$723{,}450-458{,}900=264{,}550$."
  },
  {
    "id": "q-g5-mul-div-adv-sub-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מגרש חניה יכול להכיל $4{,}500$ מכוניות. חונות בו כרגע $3{,}875$ מכוניות. כמה מקומות פנויים נשארו?",
    "options": [
      "$625$",
      "$725$",
      "$615$",
      "$525$"
    ],
    "correct_index": 0,
    "explanation": "$4{,}500-3{,}875=625$."
  },
  {
    "id": "q-g5-mul-div-adv-sub-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $1{,}000{,}000-378{,}245$?",
    "options": [
      "$621{,}755$",
      "$622{,}755$",
      "$621{,}655$",
      "$631{,}755$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}000{,}000-378{,}245=621{,}755$."
  },
  {
    "id": "q-g5-mul-div-adv-sub-5",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $92{,}003-47{,}856$?",
    "options": [
      "$44{,}147$",
      "$45{,}147$",
      "$44{,}247$",
      "$34{,}147$"
    ],
    "correct_index": 0,
    "explanation": "$92{,}003-47{,}856=44{,}147$."
  },
  {
    "id": "q-g5-mul-div-adv-mul-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $245\\times 36$?",
    "options": [
      "$8{,}820$",
      "$8{,}720$",
      "$7{,}820$",
      "$8{,}920$"
    ],
    "correct_index": 0,
    "explanation": "$245\\times 36=245\\times 30+245\\times 6=7{,}350+1{,}470=8{,}820$."
  },
  {
    "id": "q-g5-mul-div-adv-mul-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $1{,}208\\times 24$?",
    "options": [
      "$28{,}992$",
      "$27{,}992$",
      "$28{,}892$",
      "$29{,}992$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}208\\times 24=1{,}208\\times 20+1{,}208\\times 4=24{,}160+4{,}832=28{,}992$."
  },
  {
    "id": "q-g5-mul-div-adv-mul-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $3{,}450\\times 12$?",
    "options": [
      "$41{,}400$",
      "$40{,}400$",
      "$41{,}300$",
      "$41{,}500$"
    ],
    "correct_index": 0,
    "explanation": "$3{,}450\\times 12=3{,}450\\times 10+3{,}450\\times 2=34{,}500+6{,}900=41{,}400$."
  },
  {
    "id": "q-g5-mul-div-adv-mul-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בכל קופסה יש $144$ עפרונות. יש $27$ קופסאות. כמה עפרונות יש בסך הכול?",
    "options": [
      "$3{,}888$",
      "$3{,}788$",
      "$3{,}868$",
      "$3{,}968$"
    ],
    "correct_index": 0,
    "explanation": "$144\\times 27=144\\times 30-144\\times 3=4{,}320-432=3{,}888$."
  },
  {
    "id": "q-g5-mul-div-adv-mul-5",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $506\\times 48$?",
    "options": [
      "$24{,}288$",
      "$23{,}288$",
      "$24{,}188$",
      "$25{,}288$"
    ],
    "correct_index": 0,
    "explanation": "$506\\times 48=506\\times 50-506\\times 2=25{,}300-1{,}012=24{,}288$."
  },
  {
    "id": "q-g5-mul-div-adv-div-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בחילוק $758\\div 6$ — מהי המנה ומהי השארית?",
    "options": [
      "מנה $126$, שארית $2$",
      "מנה $125$, שארית $8$",
      "מנה $126$, שארית $0$",
      "מנה $127$, שארית $4$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times 126=756$, ונשארית $758-756=2$."
  },
  {
    "id": "q-g5-mul-div-adv-div-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בחילוק $4{,}328\\div 25$ — מהי המנה ומהי השארית?",
    "options": [
      "מנה $173$, שארית $3$",
      "מנה $172$, שארית $28$",
      "מנה $173$, שארית $0$",
      "מנה $174$, שארית $22$"
    ],
    "correct_index": 0,
    "explanation": "$25\\times 173=4{,}325$, ונשארית $4{,}328-4{,}325=3$."
  },
  {
    "id": "q-g5-mul-div-adv-div-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יש $950$ תפוחים שיש לארוז בשקיות של $12$ תפוחים כל אחת. כמה שקיות מלאות אפשר להכין?",
    "options": [
      "$79$",
      "$78$",
      "$80$",
      "$77$"
    ],
    "correct_index": 0,
    "explanation": "$12\\times 79=948$, כלומר אפשר להכין $79$ שקיות מלאות (וישארו $2$ תפוחים)."
  },
  {
    "id": "q-g5-mul-div-adv-div-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בחילוק $12{,}350\\div 15$ — מהי המנה ומהי השארית?",
    "options": [
      "מנה $823$, שארית $5$",
      "מנה $822$, שארית $20$",
      "מנה $823$, שארית $0$",
      "מנה $824$, שארית $10$"
    ],
    "correct_index": 0,
    "explanation": "$15\\times 823=12{,}345$, ונשארית $12{,}350-12{,}345=5$."
  },
  {
    "id": "q-g5-mul-div-adv-div-5",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בחילוק $6{,}789\\div 8$ — מהי המנה ומהי השארית?",
    "options": [
      "מנה $848$, שארית $5$",
      "מנה $847$, שארית $13$",
      "מנה $848$, שארית $0$",
      "מנה $849$, שארית $3$"
    ],
    "correct_index": 0,
    "explanation": "$8\\times 848=6{,}784$, ונשארית $6{,}789-6{,}784=5$."
  },
  {
    "id": "q-g5-mul-div-adv-round-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "עגלו את $47{,}382$ לאלפים הקרובים.",
    "options": [
      "$47{,}000$",
      "$48{,}000$",
      "$47{,}400$",
      "$47{,}500$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות היא $3$ (קטנה מ-$5$), ולכן מעגלים למטה: $47{,}000$."
  },
  {
    "id": "q-g5-mul-div-adv-round-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "עגלו את $156{,}789$ למאות האלפים הקרובות.",
    "options": [
      "$200{,}000$",
      "$100{,}000$",
      "$150{,}000$",
      "$160{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת עשרות האלפים היא $5$ (גדולה או שווה ל-$5$), ולכן מעגלים למעלה: $200{,}000$."
  },
  {
    "id": "q-g5-mul-div-adv-round-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "עגלו את $824{,}500$ לעשרות האלפים הקרובות.",
    "options": [
      "$820{,}000$",
      "$830{,}000$",
      "$825{,}000$",
      "$800{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת האלפים היא $4$ (קטנה מ-$5$), ולכן מעגלים למטה: $820{,}000$."
  },
  {
    "id": "q-g5-mul-div-adv-round-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "עגלו את $999{,}600$ לאלפים הקרובים.",
    "options": [
      "$1{,}000{,}000$",
      "$999{,}000$",
      "$1{,}000{,}600$",
      "$990{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות היא $6$ (גדולה או שווה ל-$5$), ולכן מעגלים למעלה — וזה \"גולש\" גם לספרות שמשמאל: $1{,}000{,}000$."
  },
  {
    "id": "q-g5-mul-div-adv-round-5",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "עגלו את $63{,}500$ לאלפים הקרובים.",
    "options": [
      "$64{,}000$",
      "$63{,}000$",
      "$65{,}000$",
      "$63{,}500$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות היא $5$, ולכן מעגלים למעלה: $64{,}000$."
  },
  {
    "id": "q-g5-mul-div-adv-est-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אמדו בלי לחשב במדויק: למה הכי קרובה התוצאה של $4{,}987+2{,}013$?",
    "options": [
      "$7{,}000$",
      "$6{,}000$",
      "$8{,}000$",
      "$5{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$4{,}987$ קרוב ל-$5{,}000$ ו-$2{,}013$ קרוב ל-$2{,}000$, ולכן הסכום קרוב ל-$7{,}000$ (הסכום המדויק הוא בדיוק $7{,}000$)."
  },
  {
    "id": "q-g5-mul-div-adv-est-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אמדו: למה הכי קרובה התוצאה של $6{,}102\\times 4$?",
    "options": [
      "$24{,}000$",
      "$18{,}000$",
      "$30{,}000$",
      "$12{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$6{,}102$ קרוב ל-$6{,}000$, ו-$6{,}000\\times 4=24{,}000$."
  },
  {
    "id": "q-g5-mul-div-adv-est-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "תבנית ביצים מכילה $30$ ביצים. כדי לסדר בתבניות $2{,}000$ ביצים, נצטרך יותר מ-$70$ תבניות או פחות מ-$70$ תבניות?",
    "options": [
      "פחות מ-$70$ תבניות",
      "יותר מ-$70$ תבניות",
      "בדיוק $70$ תבניות",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$70\\times 30=2{,}100$, וזה כבר יותר מ-$2{,}000$ — כלומר נצטרך פחות מ-$70$ תבניות (בפועל $67$)."
  },
  {
    "id": "q-g5-mul-div-adv-multi-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $(120+80)\\times 5-100$?",
    "options": [
      "$900$",
      "$1{,}000$",
      "$800$",
      "$500$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $120+80=200$. אז $200\\times 5=1{,}000$, ולבסוף $1{,}000-100=900$."
  },
  {
    "id": "q-g5-mul-div-adv-multi-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $500-(45\\times 6)+120$?",
    "options": [
      "$350$",
      "$230$",
      "$470$",
      "$620$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $45\\times 6=270$. אז $500-270+120=350$."
  },
  {
    "id": "q-g5-mul-div-adv-multi-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו $1{,}000\\div (25-15)\\times 3$?",
    "options": [
      "$300$",
      "$100$",
      "$30$",
      "$3{,}000$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $25-15=10$. אז $1{,}000\\div 10=100$, ולבסוף $100\\times 3=300$."
  },
  {
    "id": "q-g5-mul-div-adv-multi-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "קניתי $3$ חולצות ב-$45$ ש\"ח כל אחת ו-$2$ מכנסיים ב-$89$ ש\"ח כל אחד. כמה שילמתי בסך הכול?",
    "options": [
      "$313$ ש\"ח",
      "$303$ ש\"ח",
      "$223$ ש\"ח",
      "$268$ ש\"ח"
    ],
    "correct_index": 0,
    "explanation": "$3\\times 45=135$ ו-$2\\times 89=178$. סך הכול: $135+178=313$ ש\"ח."
  },
  {
    "id": "q-g5-mul-div-adv-multi-5",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהי התוצאה הנכונה של $15{,}252+36{,}700+1{,}308$?",
    "options": [
      "$53{,}260$",
      "$49{,}260$",
      "$52{,}260$",
      "$53{,}160$"
    ],
    "correct_index": 0,
    "explanation": "$15{,}252+36{,}700=51{,}952$, ואז $51{,}952+1{,}308=53{,}260$."
  },
  {
    "id": "q-g5-mul-div-adv-multi-6",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "האם $4{,}000-2{,}397$ שווה ל-$3{,}999-2{,}396$?",
    "options": [
      "כן, שתי התוצאות שוות",
      "לא, השמאלית גדולה יותר",
      "לא, הימנית גדולה יותר",
      "אי אפשר לדעת בלי לחשב"
    ],
    "correct_index": 0,
    "explanation": "שתי התוצאות שוות ל-$1{,}603$: הקטנת המחסר והמחוסר באותו מספר לא משנה את ההפרש."
  },
  {
    "id": "q-g5-numbers-million-hard-1",
    "topic_id": "g5-numbers-million",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בנו את המספר הקטן ביותר בעל $6$ ספרות שונות זו מזו, מתוך הספרות $0,1,2,3,4,5$, שהוא כפולה של $5$.",
    "options": [
      "$102{,}345$",
      "$123{,}450$",
      "$102{,}354$",
      "$120{,}345$"
    ],
    "correct_index": 0,
    "explanation": "כדי לקבל את המספר הקטן ביותר, שמים את הספרה הקטנה ביותר האפשרית בכל מקום משמאל לימין (בלי ספרת $0$ בהתחלה), ומשאירים את $5$ לסוף כדי לקיים כפולה של $5$: $102{,}345$."
  },
  {
    "id": "q-g5-numbers-million-hard-2",
    "topic_id": "g5-numbers-million",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מה ההפרש בין המספר הגדול ביותר לקטן ביותר שאפשר לבנות מהספרות $3,0,7,2,9$ (כל ספרה פעם אחת)?",
    "options": [
      "$76{,}941$",
      "$76{,}951$",
      "$77{,}941$",
      "$76{,}841$"
    ],
    "correct_index": 0,
    "explanation": "הגדול ביותר: $97{,}320$. הקטן ביותר (בלי $0$ בהתחלה): $20{,}379$. ההפרש: $97{,}320-20{,}379=76{,}941$."
  },
  {
    "id": "q-g5-numbers-million-hard-3",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "סדרו מהגדול לקטן: $2{,}450{,}000$; $2{,}045{,}000$; $2{,}504{,}000$; $2{,}450{,}500$ — מי השני בגודלו?",
    "options": [
      "$2{,}450{,}500$",
      "$2{,}504{,}000$",
      "$2{,}450{,}000$",
      "$2{,}045{,}000$"
    ],
    "correct_index": 0,
    "explanation": "הסדר מהגדול לקטן: $2{,}504{,}000$, $2{,}450{,}500$, $2{,}450{,}000$, $2{,}045{,}000$ — השני בגודלו הוא $2{,}450{,}500$."
  },
  {
    "id": "q-g5-numbers-million-hard-4",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה המספר החסר? $3{,}600{,}000=3{,}000{,}000+500{,}000+90{,}000+\\_\\_\\_\\_$",
    "options": [
      "$10{,}000$",
      "$100{,}000$",
      "$1{,}000$",
      "$90{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$3{,}000{,}000+500{,}000+90{,}000=3{,}590{,}000$, ולכן חסר $3{,}600{,}000-3{,}590{,}000=10{,}000$."
  },
  {
    "id": "q-g5-numbers-million-hard-5",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה פעמים המספר $100{,}000$ נכנס (מתחלק) במספר $4{,}500{,}000$?",
    "options": [
      "$45$",
      "$4.5$",
      "$450$",
      "$4{,}500$"
    ],
    "correct_index": 0,
    "explanation": "$4{,}500{,}000\\div 100{,}000=45$."
  },
  {
    "id": "q-g5-numbers-million-hard-6",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מספר $X$ קטן פי $100$ מהמספר $5{,}300{,}000$. מהו $X$?",
    "options": [
      "$53{,}000$",
      "$530{,}000$",
      "$5{,}300$",
      "$530$"
    ],
    "correct_index": 0,
    "explanation": "$5{,}300{,}000\\div 100=53{,}000$."
  },
  {
    "id": "q-g5-numbers-million-hard-7",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים גדול מ-$2{,}000{,}000$ אך קטן מ-$2{,}100{,}000$?",
    "options": [
      "$2{,}050{,}000$",
      "$1{,}999{,}999$",
      "$2{,}150{,}000$",
      "$2{,}100{,}001$"
    ],
    "correct_index": 0,
    "explanation": "$2{,}050{,}000$ נמצא בין $2{,}000{,}000$ ל-$2{,}100{,}000$. שאר האפשרויות קטנות מ-$2{,}000{,}000$ או גדולות מ-$2{,}100{,}000$."
  },
  {
    "id": "q-g5-numbers-million-hard-8",
    "topic_id": "g5-numbers-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "המספר $A$ גדול מהמספר $B$ ב-$375{,}000$. אם $B=1{,}625{,}000$, מהו $A$?",
    "options": [
      "$2{,}000{,}000$",
      "$1{,}250{,}000$",
      "$2{,}375{,}000$",
      "$1{,}975{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$A=B+375{,}000=1{,}625{,}000+375{,}000=2{,}000{,}000$."
  },
  {
    "id": "q-g5-primes-hard-1",
    "topic_id": "g5-primes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו הפירוק לגורמים ראשוניים של $60$?",
    "options": [
      "$2\\times 2\\times 3\\times 5$",
      "$2\\times 3\\times 10$",
      "$4\\times 3\\times 5$",
      "$2\\times 2\\times 15$"
    ],
    "correct_index": 0,
    "explanation": "$60=2\\times 2\\times 3\\times 5$ — כל הגורמים ראשוניים. באפשרויות האחרות מופיעים $10$, $4$ או $15$ שאינם ראשוניים."
  },
  {
    "id": "q-g5-primes-hard-2",
    "topic_id": "g5-primes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו המספר הראשוני הגדול ביותר הקטן מ-$50$?",
    "options": [
      "$47$",
      "$49$",
      "$45$",
      "$48$"
    ],
    "correct_index": 0,
    "explanation": "$49=7\\times 7$ פריק, $45$ ו-$48$ פריקים. $47$ אינו מתחלק באף מספר מ-$2$ עד $6$, ולכן הוא ראשוני."
  },
  {
    "id": "q-g5-primes-hard-3",
    "topic_id": "g5-primes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזו מהטענות הבאות מוכיחה שהמספר $91$ אינו מספר ראשוני?",
    "options": [
      "$91=7\\times 13$",
      "$91$ הוא מספר אי-זוגי",
      "$91$ הוא מספר דו-ספרתי",
      "$91\\div 1=91$"
    ],
    "correct_index": 0,
    "explanation": "פירוק $91$ למכפלה של שני גורמים גדולים מ-$1$ ($7\\times 13$) מוכיח שיש לו מחלקים נוספים מלבד $1$ ועצמו — לכן הוא פריק."
  },
  {
    "id": "q-g5-primes-hard-4",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו הגורם המשותף הגדול ביותר של $36$ ו-$48$?",
    "options": [
      "$12$",
      "$6$",
      "$24$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "מחלקי $36$: $1,2,3,4,6,9,12,18,36$. מחלקי $48$: $1,2,3,4,6,8,12,16,24,48$. הגדול המשותף: $12$."
  },
  {
    "id": "q-g5-primes-hard-5",
    "topic_id": "g5-primes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי הכפולה המשותפת הקטנה ביותר של $4$ ו-$6$?",
    "options": [
      "$12$",
      "$24$",
      "$10$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "כפולות של $4$: $4,8,12,...$. כפולות של $6$: $6,12,...$. הכפולה המשותפת הקטנה ביותר: $12$."
  },
  {
    "id": "q-g5-primes-hard-6",
    "topic_id": "g5-primes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פרקו את $100$ לגורמים ראשוניים.",
    "options": [
      "$2\\times 2\\times 5\\times 5$",
      "$2\\times 50$",
      "$4\\times 25$",
      "$10\\times 10$"
    ],
    "correct_index": 0,
    "explanation": "$100=2\\times 2\\times 5\\times 5$ — כל הגורמים ראשוניים. באפשרויות האחרות מופיעים $50$, $4$, $25$ או $10$ שאינם ראשוניים."
  },
  {
    "id": "q-g5-primes-hard-7",
    "topic_id": "g5-primes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה גורמים ראשוניים שונים יש למספר $30$?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$30=2\\times 3\\times 5$ — שלושה גורמים ראשוניים שונים."
  },
  {
    "id": "q-g5-primes-hard-8",
    "topic_id": "g5-primes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא מספר פריק שיש לו בדיוק שלושה מחלקים?",
    "options": [
      "$9$",
      "$8$",
      "$12$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "מחלקי $9$ הם $1,3,9$ — בדיוק שלושה. ל-$8$ יש $4$ מחלקים, ל-$12$ יש $6$, ול-$15$ יש $4$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-1",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יעל אכלה $\\frac{3}{8}$ מהעוגה, ודן אכל $\\frac{1}{4}$ מהעוגה. מי אכל יותר?",
    "options": [
      "יעל",
      "דן",
      "אכלו כמות שווה",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{4}=\\frac{2}{8}$, וזה קטן מ-$\\frac{3}{8}$ — לכן יעל אכלה יותר."
  },
  {
    "id": "q-g5-fractions-meaning-hard-2",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מכולת מכרה $120$ ק\"ג תפוחים. $\\frac{2}{3}$ מהכמות נמכרו בבוקר. כמה ק\"ג נמכרו בבוקר?",
    "options": [
      "$80$",
      "$60$",
      "$90$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$120\\div 3=40$, ואז $40\\times 2=80$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-3",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "אם $\\frac{3}{5}$ ממספר שווה ל-$36$, מהו המספר?",
    "options": [
      "$60$",
      "$12$",
      "$48$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "אם $\\frac{3}{5}$ מהמספר הוא $36$, אז $\\frac{1}{5}$ הוא $12$, והשלם הוא $12\\times 5=60$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-4",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "הפכו את $6\\frac{5}{9}$ לשבר מדומה.",
    "options": [
      "$\\frac{59}{9}$",
      "$\\frac{54}{9}$",
      "$\\frac{64}{9}$",
      "$\\frac{45}{9}$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times 9+5=59$, ולכן $6\\frac{5}{9}=\\frac{59}{9}$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-5",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה מבין השברים הבאים הוא הגדול ביותר: $\\frac{5}{6}$, $\\frac{7}{8}$, $\\frac{3}{4}$?",
    "options": [
      "$\\frac{7}{8}$",
      "$\\frac{5}{6}$",
      "$\\frac{3}{4}$",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "במכנה משותף $24$: $\\frac{5}{6}=\\frac{20}{24}$, $\\frac{7}{8}=\\frac{21}{24}$, $\\frac{3}{4}=\\frac{18}{24}$ — הגדול ביותר הוא $\\frac{7}{8}$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-6",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בכיתה יש $32$ תלמידים. $\\frac{3}{8}$ מהם בנות. כמה בנים יש בכיתה?",
    "options": [
      "$20$",
      "$12$",
      "$24$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "מספר הבנות: $32\\div 8\\times 3=12$. מספר הבנים: $32-12=20$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-7",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שבר $X$ נמצא בדיוק באמצע בין $\\frac{1}{4}$ ל-$\\frac{3}{4}$ על ישר המספרים. מהו $X$?",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{8}$",
      "$\\frac{5}{8}$"
    ],
    "correct_index": 0,
    "explanation": "האמצע בין $\\frac{1}{4}$ ל-$\\frac{3}{4}$ הוא $\\frac{1}{2}$."
  },
  {
    "id": "q-g5-fractions-meaning-hard-8",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "רועי רץ $\\frac{2}{5}$ מהמסלול ואז עוד $\\frac{1}{4}$ מהמסלול. איזה חלק מהמסלול הוא עדיין צריך לרוץ?",
    "options": [
      "$\\frac{7}{20}$",
      "$\\frac{13}{20}$",
      "$\\frac{3}{20}$",
      "$\\frac{1}{20}$"
    ],
    "correct_index": 0,
    "explanation": "רץ בסך הכול $\\frac{2}{5}+\\frac{1}{4}=\\frac{8}{20}+\\frac{5}{20}=\\frac{13}{20}$, ולכן נשאר $\\frac{20}{20}-\\frac{13}{20}=\\frac{7}{20}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-1",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{4}+\\frac{1}{6}$",
    "options": [
      "$\\frac{5}{12}$",
      "$\\frac{1}{5}$",
      "$\\frac{7}{12}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "מכנה משותף $12$: $\\frac{1}{4}=\\frac{3}{12}$, $\\frac{1}{6}=\\frac{2}{12}$. הסכום: $\\frac{5}{12}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-2",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{5}{6}-\\frac{3}{8}$",
    "options": [
      "$\\frac{11}{24}$",
      "$\\frac{13}{24}$",
      "$\\frac{7}{24}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "מכנה משותף $24$: $\\frac{5}{6}=\\frac{20}{24}$, $\\frac{3}{8}=\\frac{9}{24}$. ההפרש: $\\frac{11}{24}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-3",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $2\\frac{1}{3}+1\\frac{5}{6}$",
    "options": [
      "$4\\frac{1}{6}$",
      "$3\\frac{1}{6}$",
      "$4\\frac{5}{6}$",
      "$3\\frac{5}{6}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{3}+\\frac{5}{6}=\\frac{2}{6}+\\frac{5}{6}=\\frac{7}{6}=1\\frac{1}{6}$. עם השלמים: $2+1+1\\frac{1}{6}=4\\frac{1}{6}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-4",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $3\\frac{1}{2}-1\\frac{3}{4}$",
    "options": [
      "$1\\frac{3}{4}$",
      "$2\\frac{1}{4}$",
      "$1\\frac{1}{4}$",
      "$2\\frac{3}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$3\\frac{1}{2}=\\frac{14}{4}$, $1\\frac{3}{4}=\\frac{7}{4}$. ההפרש: $\\frac{7}{4}=1\\frac{3}{4}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-5",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "השלימו: $\\frac{2}{3}+\\_\\_\\_=\\frac{11}{12}$",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{9}{12}$",
      "$\\frac{1}{3}$",
      "$\\frac{5}{12}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{11}{12}-\\frac{2}{3}=\\frac{11}{12}-\\frac{8}{12}=\\frac{3}{12}=\\frac{1}{4}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-6",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{3}{9}+\\frac{2}{9}$",
    "options": [
      "$\\frac{5}{9}$",
      "$\\frac{5}{18}$",
      "$\\frac{1}{9}$",
      "$\\frac{5}{81}$"
    ],
    "correct_index": 0,
    "explanation": "מכנה זהה: $\\frac{3}{9}+\\frac{2}{9}=\\frac{5}{9}$ (כבר מצומצם, כי אין מחלק משותף ל-$5$ ול-$9$)."
  },
  {
    "id": "q-g5-fractions-adv-hard-7",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "תופרת השתמשה ב-$\\frac{3}{4}$ מטר בד לחולצה וב-$\\frac{2}{3}$ מטר בד למכנס. כמה בד השתמשה בסך הכול?",
    "options": [
      "$1\\frac{5}{12}$",
      "$1\\frac{1}{12}$",
      "$1\\frac{2}{3}$",
      "$\\frac{5}{7}$"
    ],
    "correct_index": 0,
    "explanation": "מכנה משותף $12$: $\\frac{3}{4}=\\frac{9}{12}$, $\\frac{2}{3}=\\frac{8}{12}$. הסכום: $\\frac{17}{12}=1\\frac{5}{12}$."
  },
  {
    "id": "q-g5-fractions-adv-hard-8",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בקבוק מכיל $\\frac{7}{8}$ ליטר מים. שתו ממנו $\\frac{3}{8}$ ליטר, ואז עוד $\\frac{1}{4}$ ליטר. כמה מים נשארו בבקבוק?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{3}{8}$",
      "$\\frac{5}{8}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "שתו בסך הכול $\\frac{3}{8}+\\frac{1}{4}=\\frac{3}{8}+\\frac{2}{8}=\\frac{5}{8}$. נשאר: $\\frac{7}{8}-\\frac{5}{8}=\\frac{2}{8}=\\frac{1}{4}$."
  },
  {
    "id": "q-g5-decimals-intro-hard-1",
    "topic_id": "g5-decimals-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כתבו את $\\frac{7}{25}$ כשבר עשרוני.",
    "options": [
      "$0.28$",
      "$0.7$",
      "$0.725$",
      "$2.8$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{7}{25}=\\frac{28}{100}=0.28$ (הרחבה פי $4$)."
  },
  {
    "id": "q-g5-decimals-intro-hard-2",
    "topic_id": "g5-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $0.045\\times 1{,}000$?",
    "options": [
      "$45$",
      "$4.5$",
      "$450$",
      "$0.45$"
    ],
    "correct_index": 0,
    "explanation": "בכפל ב-$1{,}000$ הנקודה זזה ימינה $3$ מקומות: $0.045\\times 1{,}000=45$."
  },
  {
    "id": "q-g5-decimals-intro-hard-3",
    "topic_id": "g5-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $3.6\\div 100$?",
    "options": [
      "$0.036$",
      "$0.36$",
      "$36$",
      "$0.0036$"
    ],
    "correct_index": 0,
    "explanation": "בחילוק ב-$100$ הנקודה זזה שמאלה $2$ מקומות: $3.6\\div 100=0.036$."
  },
  {
    "id": "q-g5-decimals-intro-hard-4",
    "topic_id": "g5-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.099$ או $0.1$?",
    "options": [
      "$0.1$",
      "$0.099$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$0.1=0.100$: משווים ספרת העשיריות מול $0.099$ — $1>0$, לכן $0.1>0.099$."
  },
  {
    "id": "q-g5-decimals-intro-hard-5",
    "topic_id": "g5-decimals-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "סדרו את המספרים $1.05$, $1.5$, $1.005$, $1.055$ מהקטן לגדול. איזה מספר נמצא במקום השני (מהקטן)?",
    "options": [
      "$1.05$",
      "$1.005$",
      "$1.055$",
      "$1.5$"
    ],
    "correct_index": 0,
    "explanation": "הסדר מהקטן לגדול: $1.005$, $1.05$, $1.055$, $1.5$ — במקום השני נמצא $1.05$."
  },
  {
    "id": "q-g5-decimals-intro-hard-6",
    "topic_id": "g5-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה מטרים הם $3$ ק\"מ ו-$450$ מ'?",
    "options": [
      "$3{,}450$",
      "$3{,}045$",
      "$3.45$",
      "$345$"
    ],
    "correct_index": 0,
    "explanation": "$3$ ק\"מ$=3{,}000$ מ', ועוד $450$ מ' — סך הכול $3{,}450$ מ'."
  },
  {
    "id": "q-g5-decimals-intro-hard-7",
    "topic_id": "g5-decimals-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "עגלו את $2.4567$ לספרת המאיות.",
    "options": [
      "$2.46$",
      "$2.45$",
      "$2.5$",
      "$2.457$"
    ],
    "correct_index": 0,
    "explanation": "הספרה שאחרי המאיות היא $6$ (גדולה או שווה ל-$5$), ולכן מעגלים למעלה: $2.46$."
  },
  {
    "id": "q-g5-decimals-intro-hard-8",
    "topic_id": "g5-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "השלימו: $4.75=4+0.7+\\_\\_\\_$",
    "options": [
      "$0.05$",
      "$0.5$",
      "$0.005$",
      "$0.75$"
    ],
    "correct_index": 0,
    "explanation": "$4.75-4.7=0.05$."
  },
  {
    "id": "q-g5-decimals-ops-hard-1",
    "topic_id": "g5-decimals-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $12.75+8.6$",
    "options": [
      "$21.35$",
      "$20.35$",
      "$21.45$",
      "$20.45$"
    ],
    "correct_index": 0,
    "explanation": "$12.75+8.60=21.35$."
  },
  {
    "id": "q-g5-decimals-ops-hard-2",
    "topic_id": "g5-decimals-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $30-12.45$",
    "options": [
      "$17.55$",
      "$18.55$",
      "$17.45$",
      "$16.55$"
    ],
    "correct_index": 0,
    "explanation": "$30.00-12.45=17.55$."
  },
  {
    "id": "q-g5-decimals-ops-hard-3",
    "topic_id": "g5-decimals-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $5.125+3.875$",
    "options": [
      "$9$",
      "$8.9$",
      "$9.1$",
      "$8.875$"
    ],
    "correct_index": 0,
    "explanation": "$5.125+3.875=9.000=9$."
  },
  {
    "id": "q-g5-decimals-ops-hard-4",
    "topic_id": "g5-decimals-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $7.03-2.658$",
    "options": [
      "$4.372$",
      "$4.472$",
      "$4.362$",
      "$3.372$"
    ],
    "correct_index": 0,
    "explanation": "$7.030-2.658=4.372$."
  },
  {
    "id": "q-g5-decimals-ops-hard-5",
    "topic_id": "g5-decimals-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אמדו: למה הכי קרובה התוצאה של $19.8+5.3$?",
    "options": [
      "$25$",
      "$20$",
      "$30$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "$19.8$ קרוב ל-$20$ ו-$5.3$ קרוב ל-$5$, ולכן הסכום קרוב ל-$25$ (הסכום המדויק: $25.1$)."
  },
  {
    "id": "q-g5-decimals-ops-hard-6",
    "topic_id": "g5-decimals-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה האומדן של הסכום $3.6+2.4$, על ידי עיגול כל מספר למספר השלם הקרוב לפני החיבור?",
    "options": [
      "$6$",
      "$5$",
      "$7$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$3.6$ מתעגל ל-$4$ ו-$2.4$ מתעגל ל-$2$, ולכן האומדן הוא $4+2=6$."
  },
  {
    "id": "q-g5-decimals-ops-hard-7",
    "topic_id": "g5-decimals-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $100-45.5-12.25$",
    "options": [
      "$42.25$",
      "$41.25$",
      "$43.25$",
      "$42.75$"
    ],
    "correct_index": 0,
    "explanation": "$100-45.5=54.5$, ואז $54.5-12.25=42.25$."
  },
  {
    "id": "q-g5-decimals-ops-hard-8",
    "topic_id": "g5-decimals-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בכרטיס נטען יש $50$ ש\"ח. קניתי מוצר ב-$18.65$ ש\"ח ומוצר נוסף ב-$9.8$ ש\"ח. כמה נשאר בכרטיס?",
    "options": [
      "$21.55$",
      "$22.55$",
      "$20.55$",
      "$21.45$"
    ],
    "correct_index": 0,
    "explanation": "$50-18.65-9.8=50-28.45=21.55$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-1",
    "topic_id": "g5-triangle-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שטח משולש הוא $54$ סמ\"ר, וגובהו $9$ ס\"מ. מה אורך הבסיס?",
    "options": [
      "$12$ ס\"מ",
      "$6$ ס\"מ",
      "$24$ ס\"מ",
      "$4.5$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$54=\\frac{b\\times 9}{2}$, כלומר $b\\times 9=108$, ולכן $b=12$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-2",
    "topic_id": "g5-triangle-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "משולש שווה-צלעות שהיקפו $57$ ס\"מ. מה אורך כל צלע?",
    "options": [
      "$19$ ס\"מ",
      "$17$ ס\"מ",
      "$28.5$ ס\"מ",
      "$38$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "בשווה-צלעות שלוש הצלעות שוות: $57\\div 3=19$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-3",
    "topic_id": "g5-triangle-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "משולש שווה-שוקיים שהיקפו $34$ ס\"מ, ואורך כל שוק $12$ ס\"מ. מה אורך הבסיס?",
    "options": [
      "$10$ ס\"מ",
      "$22$ ס\"מ",
      "$17$ ס\"מ",
      "$5$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "שתי השוקיים ביחד: $12\\times 2=24$. הבסיס: $34-24=10$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-4",
    "topic_id": "g5-triangle-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "משולש שבסיסו $14$ ס\"מ וגובהו חצי מהבסיס. מה שטח המשולש?",
    "options": [
      "$49$ סמ\"ר",
      "$98$ סמ\"ר",
      "$24.5$ סמ\"ר",
      "$21$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "הגובה הוא $14\\div 2=7$. השטח: $\\frac{14\\times 7}{2}=49$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-5",
    "topic_id": "g5-triangle-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני משולשים חופפים, שלכל אחד שטח $18$ סמ\"ר, מוצמדים ליצירת מקבילית. מה שטח המקבילית?",
    "options": [
      "$36$ סמ\"ר",
      "$18$ סמ\"ר",
      "$9$ סמ\"ר",
      "$54$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שני משולשים חופפים יוצרים מקבילית ששטחה כפול משטח משולש אחד: $18\\times 2=36$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-6",
    "topic_id": "g5-triangle-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "משולש שגובהו $10$ ס\"מ ושטחו $65$ סמ\"ר. מה אורך הבסיס?",
    "options": [
      "$13$ ס\"מ",
      "$6.5$ ס\"מ",
      "$26$ ס\"מ",
      "$3.25$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$65=\\frac{b\\times 10}{2}=5b$, ולכן $b=13$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-7",
    "topic_id": "g5-triangle-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לפניכם שלושה משולשים שונים בצורתם (חד-זוויות, קהה-זווית וישר-זווית), אך לכולם אותו בסיס ($8$ ס\"מ) ואותו גובה ($8$ ס\"מ). מה משותף לשטחיהם?",
    "options": [
      "כל השטחים שווים ($32$ סמ\"ר)",
      "החד-זוויות תמיד הגדול ביותר",
      "הישר-זווית תמיד הגדול ביותר",
      "אי אפשר לדעת בלי לחשב כל אחד"
    ],
    "correct_index": 0,
    "explanation": "שטח משולש תלוי רק בבסיס ובגובה ($\\frac{\\text{בסיס}\\times\\text{גובה}}{2}$), לא בסוג הזווית. לכולם: $\\frac{8\\times 8}{2}=32$."
  },
  {
    "id": "q-g5-geometry-triangle-hard-8",
    "topic_id": "g5-triangle-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שטחו של משולש שווה לשטחו של מלבן שאורכו $9$ ס\"מ ורוחבו $4$ ס\"מ. גובה המשולש הוא $6$ ס\"מ. מה אורך הבסיס של המשולש?",
    "options": [
      "$12$ ס\"מ",
      "$6$ ס\"מ",
      "$18$ ס\"מ",
      "$24$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "שטח המלבן: $9\\times 4=36$. אם $36=\\frac{b\\times 6}{2}=3b$, אז $b=12$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-hard-1",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח מקבילית הוא $72$ סמ\"ר, ובסיסה $9$ ס\"מ. מה גובהה?",
    "options": [
      "$8$ ס\"מ",
      "$6$ ס\"מ",
      "$12$ ס\"מ",
      "$4$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$72\\div 9=8$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-hard-2",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מקבילית ומשולש בעלי אותו בסיס ואותו גובה. שטח המשולש הוא $20$ סמ\"ר. מה שטח המקבילית?",
    "options": [
      "$40$ סמ\"ר",
      "$20$ סמ\"ר",
      "$10$ סמ\"ר",
      "$60$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "כשיש אותו בסיס ואותו גובה, שטח המקבילית תמיד כפול משטח המשולש: $20\\times 2=40$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-hard-3",
    "topic_id": "g5-solids",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לגוף יש $5$ פאות, $5$ קודקודים ו-$8$ מקצועות. איזה גוף זה?",
    "options": [
      "פירמידה מרובעת",
      "מנסרה משולשת",
      "מנסרה מרובעת",
      "פירמידה משולשת"
    ],
    "correct_index": 0,
    "explanation": "לפירמידה מרובעת יש בסיס מרובע (עם $4$ קודקודים) ועוד קודקוד אחד למעלה — $5$ קודקודים, $4$ פאות צדדיות ועוד הבסיס — $5$ פאות, ו-$8$ מקצועות."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-hard-4",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $x$ ס\"מ וגובהה $2x$ ס\"מ. אם $x=7$, מה שטח המקבילית?",
    "options": [
      "$98$ סמ\"ר",
      "$49$ סמ\"ר",
      "$21$ סמ\"ר",
      "$196$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "הבסיס $7$ והגובה $14$: $7\\times 14=98$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-hard-5",
    "topic_id": "g5-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה מקצועות יש למנסרה משולשת?",
    "options": [
      "$9$",
      "$6$",
      "$12$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$3$ מקצועות בכל בסיס משולש ($6$ סה\"כ) ועוד $3$ מקצועות שמחברים בין הבסיסים — סך הכול $9$."
  },
  {
    "id": "q-g5-geometry-parallelogram-solids-hard-6",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מלבן א' שבסיסו $10$ ס\"מ וגובהו $6$ ס\"מ, ומקבילית ב' (לא-מלבנית) עם אותו בסיס ואותו גובה. מה הקשר בין שטחיהם?",
    "options": [
      "השטחים שווים ($60$ סמ\"ר)",
      "שטח א' גדול יותר",
      "שטח ב' גדול יותר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "שטח מקבילית (וגם מלבן, שהוא מקרה פרטי של מקבילית) תלוי רק בבסיס ובגובה: $10\\times 6=60$ בשני המקרים."
  },
  {
    "id": "q-g5-geometry-hard-1",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "נפח תיבה שאורכה $8$ ס\"מ, רוחבה $5$ ס\"מ וגובהה $4$ ס\"מ. מה נפחה?",
    "options": [
      "$160$ סמ\"ק",
      "$120$ סמ\"ק",
      "$100$ סמ\"ק",
      "$320$ סמ\"ק"
    ],
    "correct_index": 0,
    "explanation": "$8\\times 5\\times 4=160$."
  },
  {
    "id": "q-g5-geometry-hard-2",
    "topic_id": "g5-geometry",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "נפח תיבה הוא $210$ סמ\"ק. אורכה $7$ ס\"מ ורוחבה $6$ ס\"מ. מה גובהה?",
    "options": [
      "$5$ ס\"מ",
      "$10$ ס\"מ",
      "$3$ ס\"מ",
      "$6$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$210\\div(7\\times 6)=210\\div 42=5$."
  },
  {
    "id": "q-g5-geometry-hard-3",
    "topic_id": "g5-geometry",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מה שטח הפנים של תיבה שאורכה $4$ ס\"מ, רוחבה $3$ ס\"מ וגובהה $2$ ס\"מ?",
    "options": [
      "$52$ סמ\"ר",
      "$26$ סמ\"ר",
      "$48$ סמ\"ר",
      "$104$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$2\\times(4\\times 3+4\\times 2+3\\times 2)=2\\times(12+8+6)=2\\times 26=52$."
  },
  {
    "id": "q-g5-geometry-hard-4",
    "topic_id": "g5-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "היקף מלבן הוא $34$ ס\"מ, ואורכו $11$ ס\"מ. מה רוחבו?",
    "options": [
      "$6$ ס\"מ",
      "$12$ ס\"מ",
      "$23$ ס\"מ",
      "$8.5$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$34=2\\times(11+w)$, כלומר $11+w=17$, ולכן $w=6$."
  },
  {
    "id": "q-g5-geometry-hard-5",
    "topic_id": "g5-geometry",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מיכל בצורת תיבה שאורכו $10$ ס\"מ, רוחבו $10$ ס\"מ וגובהו $20$ ס\"מ. כמה ליטרים מים הוא מכיל, אם $1$ ליטר $=1{,}000$ סמ\"ק?",
    "options": [
      "$2$ ליטר",
      "$20$ ליטר",
      "$200$ ליטר",
      "$0.2$ ליטר"
    ],
    "correct_index": 0,
    "explanation": "הנפח: $10\\times 10\\times 20=2{,}000$ סמ\"ק, וזה $2{,}000\\div 1{,}000=2$ ליטר."
  },
  {
    "id": "q-g5-geometry-hard-6",
    "topic_id": "g5-geometry",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שטח מלבן הוא $96$ סמ\"ר ורוחבו $8$ ס\"מ. מה היקפו?",
    "options": [
      "$40$ ס\"מ",
      "$20$ ס\"מ",
      "$24$ ס\"מ",
      "$48$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "האורך: $96\\div 8=12$. ההיקף: $2\\times(12+8)=40$."
  },
  {
    "id": "q-g5-data-hard-1",
    "topic_id": "g5-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "תלמיד קיבל בשלושה מבחנים את הציונים $85$, $90$, $95$. מה הציון הממוצע?",
    "options": [
      "$90$",
      "$92$",
      "$88$",
      "$270$"
    ],
    "correct_index": 0,
    "explanation": "$85+90+95=270$, ו-$270\\div 3=90$."
  },
  {
    "id": "q-g5-data-hard-2",
    "topic_id": "g5-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "תוצאות של $5$ קופצים לגובה (בס\"מ): $140,145,150,145,145$. מה השכיח?",
    "options": [
      "$145$",
      "$140$",
      "$150$",
      "$146.67$"
    ],
    "correct_index": 0,
    "explanation": "$145$ מופיע $3$ פעמים — יותר מכל ערך אחר — ולכן הוא השכיח."
  },
  {
    "id": "q-g5-data-hard-3",
    "topic_id": "g5-median-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "ממוצע של $4$ מספרים הוא $18$. שלושה מהמספרים הם $15$, $20$, $22$. מה המספר הרביעי?",
    "options": [
      "$15$",
      "$25$",
      "$12$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "סכום $4$ המספרים: $4\\times 18=72$. סכום השלושה הידועים: $15+20+22=57$. המספר הרביעי: $72-57=15$."
  },
  {
    "id": "q-g5-data-hard-4",
    "topic_id": "g5-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בכיתה $30$ תלמידים. $12$ מהם קיבלו ציון מעל $90$, $10$ קיבלו בין $70$ ל-$90$, והשאר קיבלו מתחת ל-$70$. כמה תלמידים קיבלו מתחת ל-$70$?",
    "options": [
      "$8$",
      "$10$",
      "$18$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "$30-12-10=8$."
  },
  {
    "id": "q-g5-data-hard-5",
    "topic_id": "g5-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות מוצג מספר הספרים שקראו תלמידים בקיץ: דנה־$4$, יואב־$7$, מאיה־$3$, עידו־$6$. מה ממוצע מספר הספרים שקראו?",
    "options": [
      "$5$",
      "$6$",
      "$4.5$",
      "$5.5$"
    ],
    "correct_index": 0,
    "explanation": "$4+7+3+6=20$, ו-$20\\div 4=5$."
  },
  {
    "id": "q-g5-data-hard-6",
    "topic_id": "g5-median-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "במשאל בין $50$ תלמידים: $20$ בחרו כדורגל, $15$ בחרו כדורסל, והשאר בחרו שחייה. איזה שבר מהתלמידים בחרו בשחייה?",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{7}{10}$"
    ],
    "correct_index": 0,
    "explanation": "בחרו בשחייה $50-20-15=15$ תלמידים, כלומר $\\frac{15}{50}=\\frac{3}{10}$ מהתלמידים."
  },
  {
    "id": "q-g5-data-hard-7",
    "topic_id": "g5-median-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בטבלה מוצג מספר המכוניות שנמכרו בכל רבעון: רבעון $1$–$120$, רבעון $2$–$95$, רבעון $3$–$140$, רבעון $4$–$105$. מה ההפרש בין הרבעון עם הכי הרבה מכירות לרבעון עם הכי מעט?",
    "options": [
      "$45$",
      "$25$",
      "$20$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "הכי הרבה: רבעון $3$ עם $140$. הכי מעט: רבעון $2$ עם $95$. ההפרש: $140-95=45$."
  },
  {
    "id": "q-g5-data-hard-8",
    "topic_id": "g5-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בכיתה נמדד גובה של $6$ תלמידים (בס\"מ): $140,142,138,145,140,141$. מה הטווח (ההפרש בין הגבוה לנמוך)?",
    "options": [
      "$7$",
      "$5$",
      "$145$",
      "$138$"
    ],
    "correct_index": 0,
    "explanation": "הגבוה ביותר $145$, הנמוך ביותר $138$. הטווח: $145-138=7$."
  },
  {
    "id": "q-g6-natural-numbers-ops-1",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $3+4\\times 2$?",
    "options": [
      "$11$",
      "$14$",
      "$10$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "מבצעים קודם כפל: $4\\times 2=8$, ואז חיבור: $3+8=11$."
  },
  {
    "id": "q-g6-natural-numbers-ops-2",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $(3+4)\\times 2$?",
    "options": [
      "$14$",
      "$11$",
      "$10$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $3+4=7$, ואז $7\\times 2=14$."
  },
  {
    "id": "q-g6-natural-numbers-ops-3",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $20-6\\div 2$?",
    "options": [
      "$17$",
      "$7$",
      "$14$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "מבצעים קודם חילוק: $6\\div 2=3$, ואז $20-3=17$."
  },
  {
    "id": "q-g6-natural-numbers-ops-4",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $(20-6)\\div 2$?",
    "options": [
      "$7$",
      "$17$",
      "$14$",
      "$3.5$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $20-6=14$, ואז $14\\div 2=7$."
  },
  {
    "id": "q-g6-natural-numbers-ops-5",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $5\\times 3+4\\times 2$?",
    "options": [
      "$23$",
      "$70$",
      "$46$",
      "$19$"
    ],
    "correct_index": 0,
    "explanation": "מבצעים כפל לפני חיבור: $5\\times 3=15$, $4\\times 2=8$, ואז $15+8=23$."
  },
  {
    "id": "q-g6-natural-numbers-ops-6",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $100\\div(5\\times 2)-5$?",
    "options": [
      "$5$",
      "$15$",
      "$45$",
      "$95$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $5\\times 2=10$. אז $100\\div 10=10$, ולבסוף $10-5=5$."
  },
  {
    "id": "q-g6-natural-numbers-ops-7",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $(8+2)\\times(6-3)$?",
    "options": [
      "$30$",
      "$20$",
      "$50$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "$8+2=10$, $6-3=3$, ואז $10\\times 3=30$."
  },
  {
    "id": "q-g6-natural-numbers-ops-8",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק גם ב-$3$ וגם ב-$4$?",
    "options": [
      "$36$",
      "$28$",
      "$27$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "$36\\div 3=12$ ו-$36\\div 4=9$ — שניהם ללא שארית. $28$ לא מתחלק ב-$3$, $27$ לא מתחלק ב-$4$, ו-$50$ לא מתחלק באף אחד מהם."
  },
  {
    "id": "q-g6-natural-numbers-ops-9",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מספר זוגי שאם מעגלים אותו לעשרות מקבלים $80$. איזה מהמספרים הבאים יכול להיות המספר?",
    "options": [
      "$78$",
      "$73$",
      "$85$",
      "$90$"
    ],
    "correct_index": 0,
    "explanation": "$78$ זוגי, ומתעגל ל-$80$ (הספרה $8$ גדולה או שווה ל-$5$). $73$ מתעגל ל-$70$, $85$ אי-זוגי, ו-$90$ כבר מעוגל לעצמו."
  },
  {
    "id": "q-g6-natural-numbers-ops-10",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא מספר ראשוני שסכום ספרותיו הוא $4$?",
    "options": [
      "$13$",
      "$22$",
      "$40$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "$1+3=4$ ו-$13$ מתחלק רק ב-$1$ ובעצמו — ראשוני. $22$ ו-$40$ פריקים, ול-$12$ סכום הספרות הוא $3$."
  },
  {
    "id": "q-g6-natural-numbers-ops-11",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "נתון $4{,}312\\div 7=616$. כמה שווה $43{,}120\\div 7$?",
    "options": [
      "$6{,}160$",
      "$616$",
      "$61{,}600$",
      "$6{,}170$"
    ],
    "correct_index": 0,
    "explanation": "$43{,}120$ גדול פי $10$ מ-$4{,}312$, ולכן גם המנה גדולה פי $10$: $616\\times 10=6{,}160$."
  },
  {
    "id": "q-g6-natural-numbers-ops-12",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "נתון $4{,}312\\div 7=616$. כמה שווה $4{,}312\\div 14$?",
    "options": [
      "$308$",
      "$1{,}232$",
      "$616$",
      "$154$"
    ],
    "correct_index": 0,
    "explanation": "$14$ גדול פי $2$ מ-$7$, ולכן המנה קטנה פי $2$: $616\\div 2=308$."
  },
  {
    "id": "q-g6-natural-numbers-ops-13",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בלי לחשב במדויק: לאיזה מספר הכי קרובה התוצאה של $52\\times 34$?",
    "options": [
      "$1{,}800$",
      "$1{,}200$",
      "$2{,}400$",
      "$900$"
    ],
    "correct_index": 0,
    "explanation": "$52$ קרוב ל-$50$, $34$ קרוב ל-$35$, ו-$50\\times 35=1{,}750$ — קרוב ל-$1{,}800$ (התוצאה המדויקת: $1{,}768$)."
  },
  {
    "id": "q-g6-natural-numbers-ops-14",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "רק תרגיל אחד מהבאים נכון. איזה?",
    "options": [
      "$3{,}024\\div 6=504$",
      "$3{,}432\\div 8=363$",
      "$3{,}520\\div 4=905$",
      "$3{,}024\\div 6=604$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times 504=3{,}024$ — נכון. בפועל $3{,}432\\div 8=429$ ו-$3{,}520\\div 4=880$, כך שהתרגילים האחרים שגויים."
  },
  {
    "id": "q-g6-natural-numbers-ops-15",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חבילת אריחים עולה $234$ ש\"ח. דנה ורעות קנו כל אחת $12$ חבילות, אך האריחים של רעות יקרים ב-$5$ ש\"ח לחבילה. כמה שילמה רעות בסך הכול?",
    "options": [
      "$2{,}868$ ש\"ח",
      "$2{,}813$ ש\"ח",
      "$2{,}748$ ש\"ח",
      "$2{,}928$ ש\"ח"
    ],
    "correct_index": 0,
    "explanation": "מחיר חבילה אצל רעות: $234+5=239$ ש\"ח. סך הכול: $239\\times 12=2{,}868$ ש\"ח."
  },
  {
    "id": "q-g6-composite-shapes-1",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "צורה מורכבת ממלבן בגודל $8\\times 5$ ומעליו משולש שבסיסו $8$ וגובהו $3$. מה שטח הצורה כולה?",
    "options": [
      "$52$",
      "$48$",
      "$64$",
      "$44$"
    ],
    "correct_index": 0,
    "explanation": "שטח המלבן: $8\\times 5=40$. שטח המשולש: $\\frac{8\\times 3}{2}=12$. סך הכול: $40+12=52$."
  },
  {
    "id": "q-g6-composite-shapes-2",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "צורת \"L\" מורכבת משני מלבנים: אחד בגודל $10\\times 4$ והשני בגודל $6\\times 3$. מה שטח הצורה?",
    "options": [
      "$58$",
      "$40$",
      "$64$",
      "$52$"
    ],
    "correct_index": 0,
    "explanation": "$10\\times 4=40$ ועוד $6\\times 3=18$. סך הכול: $40+18=58$."
  },
  {
    "id": "q-g6-composite-shapes-3",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "ממלבן בגודל $12\\times 8$ נחתך מלבן קטן בגודל $4\\times 3$ מאחת הפינות. מה שטח הצורה שנשארה?",
    "options": [
      "$84$",
      "$92$",
      "$88$",
      "$80$"
    ],
    "correct_index": 0,
    "explanation": "שטח המלבן הגדול: $12\\times 8=96$. שטח שהוחסר: $4\\times 3=12$. הנשאר: $96-12=84$."
  },
  {
    "id": "q-g6-composite-shapes-4",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "צורה מורכבת ממקבילית שבסיסה $9$ וגובהה $5$, ולידה משולש שבסיסו $6$ וגובהו $4$. מה שטח הצורה הכוללת?",
    "options": [
      "$57$",
      "$51$",
      "$63$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "שטח המקבילית: $9\\times 5=45$. שטח המשולש: $\\frac{6\\times 4}{2}=12$. סך הכול: $45+12=57$."
  },
  {
    "id": "q-g6-composite-shapes-5",
    "topic_id": "g6-composite-shapes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מלבן בגודל $10\\times 6$ (היקפו $32$). חותכים ממנו פינה מלבנית בגודל $4\\times 2$, ונוצרת צורת \"L\". מה היקף צורת ה-\"L\"?",
    "options": [
      "$32$",
      "$24$",
      "$40$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "כשחותכים פינה מלבנית מצורה, ההיקף נשאר זהה — החלק שהוחסר משתי צלעות מתחלף בשתי צלעות פנימיות חדשות באותו אורך כולל. ההיקף נשאר $32$."
  },
  {
    "id": "q-g6-composite-shapes-6",
    "topic_id": "g6-composite-shapes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מחומש משוכלל שאורך צלעו $3$ ס\"מ. על כל אחת מ-$5$ צלעותיו בנו משולש שווה-צלעות (עם אותו אורך צלע), פונה כלפי חוץ. מה ההיקף של הצורה שהתקבלה?",
    "options": [
      "$30$",
      "$15$",
      "$45$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "כל צלע של המחומש הופכת לפנימית, ובמקומה שתי צלעות חדשות של המשולש (כל אחת $3$ ס\"מ) מצטרפות להיקף: $5\\times 2\\times 3=30$."
  },
  {
    "id": "q-g6-composite-shapes-7",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מלבן שאורכו $10$ ס\"מ ורוחבו $6$ ס\"מ. מגדילים כל צלע פי $2$. מה שטח המלבן החדש?",
    "options": [
      "$240$",
      "$120$",
      "$180$",
      "$360$"
    ],
    "correct_index": 0,
    "explanation": "המידות החדשות: $20\\times 12$. השטח: $20\\times 12=240$ (פי $4$ מהשטח המקורי, כי שני הצלעות הוכפלו)."
  },
  {
    "id": "q-g6-composite-shapes-8",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אותו מלבן ($10\\times 6$) שהוגדל פי $2$ בכל צלע. מה ההיקף החדש?",
    "options": [
      "$64$",
      "$32$",
      "$128$",
      "$96$"
    ],
    "correct_index": 0,
    "explanation": "ההיקף המקורי $32$ מוכפל פי $2$ (ההיקף גדל באותו יחס כמו הצלעות): $32\\times 2=64$."
  },
  {
    "id": "q-g6-composite-shapes-9",
    "topic_id": "g6-composite-shapes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מלבן ששטחו $16$ יחידות שטח והיקפו $20$ יחידות אורך. מהם אורכי צלעותיו?",
    "options": [
      "$8$ ו-$2$",
      "$4$ ו-$4$",
      "$16$ ו-$1$",
      "$6$ ו-$4$"
    ],
    "correct_index": 0,
    "explanation": "מחפשים שני מספרים שסכומם $10$ (חצי מההיקף) ומכפלתם $16$: $8+2=10$ ו-$8\\times 2=16$."
  },
  {
    "id": "q-g6-composite-shapes-10",
    "topic_id": "g6-composite-shapes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מלבן ששטחו $16$ יחידות שטח והיקפו $34$ יחידות אורך. מהם אורכי צלעותיו?",
    "options": [
      "$16$ ו-$1$",
      "$8$ ו-$2$",
      "$4$ ו-$4$",
      "$17$ ו-$1$"
    ],
    "correct_index": 0,
    "explanation": "מחפשים שני מספרים שסכומם $17$ (חצי מההיקף) ומכפלתם $16$: $16+1=17$ ו-$16\\times 1=16$."
  },
  {
    "id": "q-g6-composite-shapes-11",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "צורה מורכבת מריבוע בגודל $6\\times 6$ ומשולש ישר-זווית שניצביו $6$ ו-$8$, המחובר לאחת מצלעות הריבוע. מה שטח הצורה הכוללת?",
    "options": [
      "$60$",
      "$54$",
      "$66$",
      "$48$"
    ],
    "correct_index": 0,
    "explanation": "שטח הריבוע: $6\\times 6=36$. שטח המשולש: $\\frac{6\\times 8}{2}=24$. סך הכול: $36+24=60$."
  },
  {
    "id": "q-g6-composite-shapes-12",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מצולע בצורת T מורכב ממלבן עליון $12\\times 3$ וממלבן תחתון (הרגל) $4\\times 6$. מה השטח הכולל?",
    "options": [
      "$60$",
      "$72$",
      "$48$",
      "$54$"
    ],
    "correct_index": 0,
    "explanation": "$12\\times 3=36$ ועוד $4\\times 6=24$. סך הכול: $36+24=60$."
  },
  {
    "id": "q-g6-composite-shapes-13",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "גינה מלבנית שאורכה $15$ מ' ורוחבה $10$ מ'. בתוכה בריכה מלבנית בגודל $4\\times 3$ מ'. מה שטח הדשא (הגינה בלי הבריכה)?",
    "options": [
      "$138$",
      "$142$",
      "$146$",
      "$135$"
    ],
    "correct_index": 0,
    "explanation": "שטח הגינה: $15\\times 10=150$. שטח הבריכה: $4\\times 3=12$. שטח הדשא: $150-12=138$."
  },
  {
    "id": "q-g6-composite-shapes-14",
    "topic_id": "g6-composite-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מעוין נוצר מהצמדת שני משולשים שווי-צלעות (צלע $5$ ס\"מ) לאורך צלע משותפת. מה היקף המעוין?",
    "options": [
      "$20$",
      "$15$",
      "$25$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "למעוין $4$ צלעות חיצוניות, כל אחת באורך $5$ ס\"מ (הצלע המשותפת הופכת לאלכסון פנימי): $4\\times 5=20$."
  },
  {
    "id": "q-g6-composite-shapes-15",
    "topic_id": "g6-composite-shapes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מצולע מורכב ממלבן $7\\times 4$ ומחצי-עיגול שקוטרו $4$, המונח על אחת הצלעות הקצרות. קחו $\\pi\\approx 3.14$. מה שטח הצורה (בקירוב)?",
    "options": [
      "$34.28$",
      "$40.56$",
      "$28$",
      "$31.14$"
    ],
    "correct_index": 0,
    "explanation": "שטח המלבן: $7\\times 4=28$. שטח חצי-העיגול (רדיוס $2$): $\\frac{3.14\\times 2^2}{2}=6.28$. סך הכול: $28+6.28=34.28$."
  },
  {
    "id": "q-g6-circle-1",
    "topic_id": "g6-circle",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "רדיוס מעגל הוא $7$ ס\"מ. מה קוטרו?",
    "options": [
      "$14$",
      "$7$",
      "$21$",
      "$3.5$"
    ],
    "correct_index": 0,
    "explanation": "קוטר $=2\\times$ רדיוס $=2\\times 7=14$."
  },
  {
    "id": "q-g6-circle-2",
    "topic_id": "g6-circle",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קוטר מעגל הוא $18$ ס\"מ. מה רדיוסו?",
    "options": [
      "$9$",
      "$18$",
      "$36$",
      "$4.5$"
    ],
    "correct_index": 0,
    "explanation": "רדיוס $=$ קוטר $\\div 2=18\\div 2=9$."
  },
  {
    "id": "q-g6-circle-3",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה היקף מעגל שרדיוסו $5$ ס\"מ? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$31.4$",
      "$15.7$",
      "$62.8$",
      "$78.5$"
    ],
    "correct_index": 0,
    "explanation": "היקף $=2\\times\\pi\\times$ רדיוס $=2\\times 3.14\\times 5=31.4$."
  },
  {
    "id": "q-g6-circle-4",
    "topic_id": "g6-circle",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה שטח עיגול שרדיוסו $4$ ס\"מ? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$50.24$",
      "$25.12$",
      "$12.56$",
      "$100.48$"
    ],
    "correct_index": 0,
    "explanation": "שטח $=\\pi\\times$ רדיוס$^2=3.14\\times 16=50.24$."
  },
  {
    "id": "q-g6-circle-5",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה היקף מעגל שקוטרו $10$ ס\"מ? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$31.4$",
      "$15.7$",
      "$62.8$",
      "$314$"
    ],
    "correct_index": 0,
    "explanation": "היקף $=\\pi\\times$ קוטר $=3.14\\times 10=31.4$."
  },
  {
    "id": "q-g6-circle-6",
    "topic_id": "g6-circle",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "היקף מעגל הוא $62.8$ ס\"מ. מה רדיוסו? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$10$",
      "$20$",
      "$5$",
      "$31.4$"
    ],
    "correct_index": 0,
    "explanation": "רדיוס $=\\dfrac{\\text{היקף}}{2\\times\\pi}=\\dfrac{62.8}{6.28}=10$."
  },
  {
    "id": "q-g6-circle-7",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו המיתר הארוך ביותר האפשרי במעגל שרדיוסו $6$ ס\"מ?",
    "options": [
      "$12$",
      "$6$",
      "$18$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "המיתר הארוך ביותר במעגל הוא הקוטר: $2\\times 6=12$."
  },
  {
    "id": "q-g6-circle-8",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזו מהטענות הבאות נכונה?",
    "options": [
      "קוטר המעגל מורכב משני רדיוסים",
      "הרדיוס ארוך מהקוטר",
      "כל המיתרים במעגל שווים באורכם",
      "קשת היא קטע ישר בתוך המעגל"
    ],
    "correct_index": 0,
    "explanation": "הקוטר עובר דרך המרכז ומורכב משני רדיוסים. הרדיוס תמיד קצר מהקוטר, לא כל המיתרים שווים (רק הקטרים), וקשת היא חלק מהיקף המעגל (עקומה, לא קטע ישר)."
  },
  {
    "id": "q-g6-circle-9",
    "topic_id": "g6-circle",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה שטח עיגול שקוטרו $20$ ס\"מ? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$314$",
      "$157$",
      "$628$",
      "$31.4$"
    ],
    "correct_index": 0,
    "explanation": "הרדיוס הוא $10$. השטח: $3.14\\times 10^2=314$."
  },
  {
    "id": "q-g6-circle-10",
    "topic_id": "g6-circle",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "גלגל אופניים שקוטרו $70$ ס\"מ מתגלגל סיבוב שלם אחד. איזה מרחק (בקירוב) הוא עבר? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$219.8$",
      "$109.9$",
      "$439.6$",
      "$109$"
    ],
    "correct_index": 0,
    "explanation": "המרחק שווה להיקף הגלגל: $3.14\\times 70=219.8$ ס\"מ."
  },
  {
    "id": "q-g6-circle-11",
    "topic_id": "g6-circle",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שטח עיגול הוא $78.5$ סמ\"ר. מה רדיוסו? (קחו $\\pi\\approx 3.14$)",
    "options": [
      "$5$",
      "$25$",
      "$10$",
      "$7.85$"
    ],
    "correct_index": 0,
    "explanation": "רדיוס$^2=78.5\\div 3.14=25$, ולכן רדיוס $=5$."
  },
  {
    "id": "q-g6-circle-12",
    "topic_id": "g6-circle",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מגרש עגול שרדיוסו $14$ מ'. בערך כמה מ' גדר צריך כדי להקיף אותו במלואו? (קחו $\\pi\\approx\\frac{22}{7}$)",
    "options": [
      "$88$",
      "$44$",
      "$176$",
      "$308$"
    ],
    "correct_index": 0,
    "explanation": "היקף $=2\\times\\frac{22}{7}\\times 14=2\\times 44=88$ מ'."
  },
  {
    "id": "q-g6-circle-13",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בתרשים מעגל שמרכזו $O$: נקודה $A$ ונקודה $B$ נמצאות על ההיקף, והקטע $AB$ עובר דרך $O$. איך נקרא הקטע $AB$?",
    "options": [
      "קוטר",
      "רדיוס",
      "מיתר שאינו קוטר",
      "קשת"
    ],
    "correct_index": 0,
    "explanation": "מיתר שעובר דרך מרכז המעגל נקרא קוטר."
  },
  {
    "id": "q-g6-circle-14",
    "topic_id": "g6-circle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חלק ממעגל התחום בין שני רדיוסים ובין הקשת שביניהם נקרא:",
    "options": [
      "גזרה",
      "מיתר",
      "קוטר",
      "קשת"
    ],
    "correct_index": 0,
    "explanation": "החלק הזה (בדומה לפרוסת פיצה) נקרא גזרה."
  },
  {
    "id": "q-g6-circle-15",
    "topic_id": "g6-circle",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לעיגול הראשון רדיוס $3$ ס\"מ, ולעיגול השני רדיוס $6$ ס\"מ (כפול מהראשון). פי כמה גדול שטח העיגול השני משטח הראשון?",
    "options": [
      "$4$",
      "$2$",
      "$8$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "שטח העיגול תלוי בריבוע הרדיוס. כשהרדיוס גדל פי $2$, השטח גדל פי $2^2=4$."
  },
  {
    "id": "q-g6-average-1",
    "topic_id": "g6-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ממוצע המספרים $4$, $8$, $12$?",
    "options": [
      "$8$",
      "$6$",
      "$12$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$4+8+12=24$, ו-$24\\div 3=8$."
  },
  {
    "id": "q-g6-average-2",
    "topic_id": "g6-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה ממוצע המספרים $10$, $15$, $20$, $25$?",
    "options": [
      "$17.5$",
      "$18$",
      "$17$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "$10+15+20+25=70$, ו-$70\\div 4=17.5$."
  },
  {
    "id": "q-g6-average-3",
    "topic_id": "g6-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ממוצע של $5$ מספרים הוא $12$. מה סכום המספרים?",
    "options": [
      "$60$",
      "$17$",
      "$2.4$",
      "$120$"
    ],
    "correct_index": 0,
    "explanation": "סכום $=$ ממוצע $\\times$ מספר הנתונים $=12\\times 5=60$."
  },
  {
    "id": "q-g6-average-4",
    "topic_id": "g6-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "ממוצע של $4$ מספרים הוא $9$. שלושה מהם הם $6$, $8$, $10$. מה המספר הרביעי?",
    "options": [
      "$12$",
      "$18$",
      "$9$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "סכום $4$ המספרים: $9\\times 4=36$. סכום השלושה: $6+8+10=24$. הרביעי: $36-24=12$."
  },
  {
    "id": "q-g6-average-5",
    "topic_id": "g6-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ממוצע ציוני מבחן של $20$ תלמידים הוא $78$. מה סכום כל הציונים?",
    "options": [
      "$1{,}560$",
      "$98$",
      "$780$",
      "$15{,}600$"
    ],
    "correct_index": 0,
    "explanation": "$78\\times 20=1{,}560$."
  },
  {
    "id": "q-g6-average-6",
    "topic_id": "g6-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משקל $4$ קלמנטינות: $80$, $85$, $90$, $85$ גרם. מה המשקל הממוצע?",
    "options": [
      "$85$",
      "$80$",
      "$90$",
      "$340$"
    ],
    "correct_index": 0,
    "explanation": "$80+85+90+85=340$, ו-$340\\div 4=85$."
  },
  {
    "id": "q-g6-average-7",
    "topic_id": "g6-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם הממוצע יכול להיות גדול מהערך הגדול ביותר בקבוצה?",
    "options": [
      "לא, אף פעם",
      "כן, תמיד",
      "רק אם יש מספר זוגי של נתונים",
      "רק אם כל הנתונים שווים"
    ],
    "correct_index": 0,
    "explanation": "הממוצע תמיד נמצא בין הערך הקטן ביותר לגדול ביותר בקבוצה — הוא לעולם לא יכול לחרוג מהם."
  },
  {
    "id": "q-g6-average-8",
    "topic_id": "g6-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לקבוצה של $4$ מספרים שממוצעם $10$ הוסיפו מספר חמישי, $0$. מה הממוצע החדש?",
    "options": [
      "$8$",
      "$10$",
      "$4$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "סכום $4$ המספרים: $10\\times 4=40$. עם ה-$0$ הנוסף: עדיין $40$, אך מספר הנתונים עלה ל-$5$: $40\\div 5=8$."
  },
  {
    "id": "q-g6-average-9",
    "topic_id": "g6-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "ממוצע של $3$ מספרים הוא $15$. הוסיפו מספר רביעי ששווה בדיוק לממוצע ($15$). מה הממוצע החדש?",
    "options": [
      "$15$",
      "$20$",
      "$11.25$",
      "$60$"
    ],
    "correct_index": 0,
    "explanation": "הוספת ערך השווה לממוצע הקיים לא משנה את הממוצע: $\\frac{45+15}{4}=\\frac{60}{4}=15$."
  },
  {
    "id": "q-g6-average-10",
    "topic_id": "g6-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "תלמיד קיבל ציונים $70$, $80$, $90$ בשלושה מבחנים. איזה ציון עליו לקבל במבחן הרביעי כדי שהממוצע הכולל יהיה $85$?",
    "options": [
      "$100$",
      "$90$",
      "$95$",
      "$340$"
    ],
    "correct_index": 0,
    "explanation": "סכום נדרש: $85\\times 4=340$. סכום שלושת הציונים: $240$. הציון הרביעי: $340-240=100$."
  },
  {
    "id": "q-g6-average-11",
    "topic_id": "g6-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "משקל ממוצע של $6$ תלמידים הוא $40$ ק\"ג. תלמיד נוסף במשקל $54$ ק\"ג הצטרף לקבוצה. מה המשקל הממוצע החדש?",
    "options": [
      "$42$",
      "$47$",
      "$40$",
      "$294$"
    ],
    "correct_index": 0,
    "explanation": "סכום המשקלים המקורי: $40\\times 6=240$. עם התלמיד הנוסף: $240+54=294$, ומספר התלמידים $7$: $294\\div 7=42$."
  },
  {
    "id": "q-g6-average-12",
    "topic_id": "g6-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בדיאגרמה מוצג מספר המשתתפים ב-$5$ סיורים: $12$, $15$, $18$, $20$, $10$. מה מספר המשתתפים הממוצע לסיור?",
    "options": [
      "$15$",
      "$18$",
      "$14$",
      "$75$"
    ],
    "correct_index": 0,
    "explanation": "$12+15+18+20+10=75$, ו-$75\\div 5=15$."
  },
  {
    "id": "q-g6-average-13",
    "topic_id": "g6-average",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם הממוצע חייב להיות מספר שלם, גם כשכל הנתונים הם מספרים שלמים?",
    "options": [
      "לא, הממוצע יכול להיות שבר",
      "כן, תמיד",
      "רק אם יש מספר אי-זוגי של נתונים",
      "רק אם כל הנתונים שווים"
    ],
    "correct_index": 0,
    "explanation": "לדוגמה, ממוצע של $1,2$ הוא $1.5$ — לא מספר שלם, למרות ששני הנתונים שלמים."
  },
  {
    "id": "q-g6-average-14",
    "topic_id": "g6-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חמישה מספרים שממוצעם $20$. אילו מהקבוצות הבאות יכולה להתאים?",
    "options": [
      "$18,19,20,21,22$",
      "$18,19,20,21,20$",
      "$10,20,30,40,50$",
      "$20,20,20,20,25$"
    ],
    "correct_index": 0,
    "explanation": "$18+19+20+21+22=100$, ו-$100\\div 5=20$. בשאר האפשרויות הממוצע שונה מ-$20$."
  },
  {
    "id": "q-g6-average-15",
    "topic_id": "g6-average",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "ממוצע של $2$ מספרים הוא $25$. אחד המספרים גדול מהשני ב-$10$. מהם שני המספרים?",
    "options": [
      "$20$ ו-$30$",
      "$15$ ו-$25$",
      "$25$ ו-$35$",
      "$22$ ו-$28$"
    ],
    "correct_index": 0,
    "explanation": "אם המספר הקטן הוא $x$, אז $\\frac{x+(x+10)}{2}=25$, כלומר $x+5=25$, ולכן $x=20$ והמספר השני $30$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-1",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $8.4\\div 4$?",
    "options": [
      "$2.1$",
      "$21$",
      "$0.21$",
      "$4.2$"
    ],
    "correct_index": 0,
    "explanation": "$8.4\\div 4=2.1$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-2",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $6\\div 0.5$?",
    "options": [
      "$12$",
      "$3$",
      "$1.2$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "חילוק ב-$0.5$ שקול לכפל ב-$2$: $6\\times 2=12$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-3",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $0.32\\div 4$?",
    "options": [
      "$0.08$",
      "$0.8$",
      "$8$",
      "$0.008$"
    ],
    "correct_index": 0,
    "explanation": "$0.32\\div 4=0.08$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-4",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו $100\\div 0.25$?",
    "options": [
      "$400$",
      "$25$",
      "$40$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$0.25=\\frac{1}{4}$, וחילוק ברבע שקול לכפל ב-$4$: $100\\times 4=400$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-5",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $2.4\\div 0.4$?",
    "options": [
      "$6$",
      "$0.6$",
      "$60$",
      "$0.06$"
    ],
    "correct_index": 0,
    "explanation": "מכפילים את שני האגפים פי $10$ ומקבלים תרגיל שקול: $2.4\\div 0.4=24\\div 4=6$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-6",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $7.5\\div 0.5$?",
    "options": [
      "$15$",
      "$1.5$",
      "$3.75$",
      "$150$"
    ],
    "correct_index": 0,
    "explanation": "חילוק ב-$0.5$ שקול לכפל ב-$2$: $7.5\\times 2=15$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-7",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $0.04\\times 12$?",
    "options": [
      "$0.48$",
      "$4.8$",
      "$0.048$",
      "$48$"
    ],
    "correct_index": 0,
    "explanation": "$0.04\\times 12=0.48$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-8",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $0.2\\times 30$?",
    "options": [
      "$6$",
      "$0.6$",
      "$60$",
      "$600$"
    ],
    "correct_index": 0,
    "explanation": "$0.2\\times 30=6$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-9",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו $9.6\\div 0.8$?",
    "options": [
      "$12$",
      "$1.2$",
      "$120$",
      "$0.12$"
    ],
    "correct_index": 0,
    "explanation": "מכפילים את שני האגפים פי $10$: $9.6\\div 0.8=96\\div 8=12$."
  },
  {
    "id": "q-g6-decimals-mul-div-gap-10",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $12.5\\times 0.4$?",
    "options": [
      "$5$",
      "$50$",
      "$0.5$",
      "$16.9$"
    ],
    "correct_index": 0,
    "explanation": "$12.5\\times 0.4=5$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-1",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $1\\frac{1}{2}\\times 2\\frac{1}{3}$",
    "options": [
      "$3\\frac{1}{2}$",
      "$2\\frac{5}{6}$",
      "$3\\frac{1}{6}$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "הופכים לשברים מדומים: $\\frac{3}{2}\\times\\frac{7}{3}=\\frac{21}{6}=3\\frac{1}{2}$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-2",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $2\\frac{1}{4}\\div 1\\frac{1}{2}$",
    "options": [
      "$1\\frac{1}{2}$",
      "$3\\frac{3}{8}$",
      "$1\\frac{1}{4}$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "הופכים לשברים מדומים: $\\frac{9}{4}\\div\\frac{3}{2}=\\frac{9}{4}\\times\\frac{2}{3}=\\frac{18}{12}=1\\frac{1}{2}$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-3",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מתכון דורש $2\\frac{1}{2}$ כוסות קמח למנה אחת. כמה כוסות קמח צריך ל-$3$ מנות?",
    "options": [
      "$7\\frac{1}{2}$",
      "$6\\frac{1}{2}$",
      "$5$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$2\\frac{1}{2}\\times 3=\\frac{5}{2}\\times 3=\\frac{15}{2}=7\\frac{1}{2}$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-4",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה שטח מלבן שאורכו $\\frac{3}{4}$ מ' ורוחבו $\\frac{2}{5}$ מ'?",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{5}{9}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{3}{4}\\times\\frac{2}{5}=\\frac{6}{20}=\\frac{3}{10}$ מ\"ר."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-5",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה פעמים $\\frac{1}{4}$ נכנס במספר $3$?",
    "options": [
      "$12$",
      "$0.75$",
      "$3.25$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$3\\div\\frac{1}{4}=3\\times 4=12$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-6",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בקבוק מכיל $1\\frac{1}{2}$ ליטר מים. שופכים ממנו למילוי כוסות של $\\frac{1}{4}$ ליטר כל אחת. כמה כוסות אפשר למלא?",
    "options": [
      "$6$",
      "$4$",
      "$3$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$1\\frac{1}{2}\\div\\frac{1}{4}=\\frac{3}{2}\\times 4=6$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-7",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $3\\div\\frac{3}{4}$",
    "options": [
      "$4$",
      "$2.25$",
      "$0.75$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "$3\\div\\frac{3}{4}=3\\times\\frac{4}{3}=4$."
  },
  {
    "id": "q-g6-fractions-mul-div-gap-8",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{5}{6}\\times 2\\frac{2}{5}$",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$2.4$"
    ],
    "correct_index": 0,
    "explanation": "הופכים לשבר מדומה: $2\\frac{2}{5}=\\frac{12}{5}$. אז $\\frac{5}{6}\\times\\frac{12}{5}=\\frac{60}{30}=2$."
  },
  {
    "id": "q-g6-ratio-percent-gap-1",
    "topic_id": "g6-ratio-percent",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "$80\\%$ ממספר מסוים הם $120$. מהו המספר?",
    "options": [
      "$150$",
      "$96$",
      "$200$",
      "$144$"
    ],
    "correct_index": 0,
    "explanation": "אם $80\\%$ שווים ל-$120$, אז $1\\%$ שווה ל-$1.5$, והשלם ($100\\%$) הוא $1.5\\times 100=150$."
  },
  {
    "id": "q-g6-ratio-percent-gap-2",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$25\\%$ ממספר הם $30$. מהו המספר?",
    "options": [
      "$120$",
      "$7.5$",
      "$750$",
      "$105$"
    ],
    "correct_index": 0,
    "explanation": "$25\\%$ הם רבע. אם רבע מהמספר הוא $30$, השלם הוא $30\\times 4=120$."
  },
  {
    "id": "q-g6-ratio-percent-gap-3",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$60\\%$ ממספר הם $90$. מהו המספר?",
    "options": [
      "$150$",
      "$54$",
      "$540$",
      "$144$"
    ],
    "correct_index": 0,
    "explanation": "אם $60\\%$ שווים ל-$90$, אז $1\\%$ שווה ל-$1.5$, והשלם הוא $1.5\\times 100=150$."
  },
  {
    "id": "q-g6-ratio-percent-gap-4",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מוצר עלה $40$ ש\"ח, והתייקר ב-$20\\%$. מה המחיר החדש?",
    "options": [
      "$48$",
      "$60$",
      "$44$",
      "$32$"
    ],
    "correct_index": 0,
    "explanation": "$20\\%$ מ-$40$ הם $8$. המחיר החדש: $40+8=48$."
  },
  {
    "id": "q-g6-ratio-percent-gap-5",
    "topic_id": "g6-ratio-percent",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מחיר מוצר עלה מ-$50$ ש\"ח ל-$65$ ש\"ח. באיזה אחוז התייקר המוצר?",
    "options": [
      "$30\\%$",
      "$15\\%$",
      "$23\\%$",
      "$50\\%$"
    ],
    "correct_index": 0,
    "explanation": "ההתייקרות: $65-50=15$ ש\"ח. באחוזים מהמחיר המקורי: $\\frac{15}{50}\\times 100=30\\%$."
  },
  {
    "id": "q-g6-ratio-percent-gap-6",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בעל חנות קנה סחורה ב-$200$ ש\"ח, ומכר אותה ברווח של $25\\%$. במה מכר את הסחורה?",
    "options": [
      "$250$",
      "$225$",
      "$300$",
      "$150$"
    ],
    "correct_index": 0,
    "explanation": "$25\\%$ מ-$200$ הם $50$. מחיר המכירה: $200+50=250$."
  },
  {
    "id": "q-g6-ratio-percent-gap-7",
    "topic_id": "g6-ratio-percent",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$10\\%$ ממחיר מוצר הם $8$ ש\"ח. מה מחיר המוצר המלא?",
    "options": [
      "$80$",
      "$18$",
      "$800$",
      "$88$"
    ],
    "correct_index": 0,
    "explanation": "אם $10\\%$ שווים ל-$8$, אז $100\\%$ (השלם) שווה ל-$8\\times 10=80$."
  },
  {
    "id": "q-g6-ratio-percent-gap-8",
    "topic_id": "g6-ratio-percent",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "יובל קנתה דובדבנים מזן א' במחיר מסוים לק\"ג. שירה קנתה דובדבנים מזן ב' במחיר זול ב-$20\\%$ לק\"ג. שתיהן שילמו סכום זהה עבור הקנייה. מי קנתה משקל גדול יותר?",
    "options": [
      "שירה",
      "יובל",
      "שתיהן קנו אותו משקל",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כשמשלמים אותו סכום במחיר זול יותר לק\"ג, מקבלים כמות גדולה יותר — לכן שירה קנתה משקל גדול יותר."
  },
  {
    "id": "q-g6-geometry-surface-1",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה שטח הפנים של תיבה שאורכה $5$ ס\"מ, רוחבה $4$ ס\"מ וגובהה $3$ ס\"מ?",
    "options": [
      "$94$",
      "$47$",
      "$60$",
      "$120$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times(5\\times 4+5\\times 3+4\\times 3)=2\\times(20+15+12)=2\\times 47=94$."
  },
  {
    "id": "q-g6-geometry-surface-2",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה שטח הפנים של קובייה שאורך מקצועה $6$ ס\"מ?",
    "options": [
      "$216$",
      "$36$",
      "$144$",
      "$108$"
    ],
    "correct_index": 0,
    "explanation": "לקובייה $6$ פאות ריבועיות זהות, כל אחת בשטח $6\\times 6=36$: $6\\times 36=216$."
  },
  {
    "id": "q-g6-geometry-surface-3",
    "topic_id": "g6-geometry",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שטח הפנים של תיבה הוא $52$ סמ\"ר. אורכה $4$ ס\"מ ורוחבה $3$ ס\"מ. מה גובהה?",
    "options": [
      "$2$",
      "$4$",
      "$6$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "$52=2\\times(4\\times 3+4h+3h)=24+14h$, כלומר $14h=28$, ולכן $h=2$."
  },
  {
    "id": "q-g6-geometry-surface-4",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "תיבה שאורכה $10$ ס\"מ, רוחבה $6$ ס\"מ וגובהה $5$ ס\"מ. מה שטח הפנים שלה?",
    "options": [
      "$280$",
      "$140$",
      "$220$",
      "$300$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times(10\\times 6+10\\times 5+6\\times 5)=2\\times(60+50+30)=2\\times 140=280$."
  },
  {
    "id": "q-g6-geometry-surface-5",
    "topic_id": "g6-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לתיבה (שאינה קובייה) יש $6$ פאות מלבניות. כמה מהן חייבות להיות ריבועים?",
    "options": [
      "אף אחת (לא חייבת להיות אף פאה ריבועית)",
      "כולן",
      "בדיוק $2$",
      "בדיוק $4$"
    ],
    "correct_index": 0,
    "explanation": "בתיבה כללית כל הפאות הן מלבנים, אך אין חובה שאף אחת מהן תהיה ריבוע — זה קורה רק אם שניים מתוך שלושת הממדים שווים."
  },
  {
    "id": "q-g6-geometry-surface-6",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "קופסת מתנה בצורת תיבה שאורכה $8$ ס\"מ, רוחבה $5$ ס\"מ וגובהה $4$ ס\"מ. כמה נייר עטיפה (בערך, בלי חפיפות) צריך כדי לעטוף את כל הקופסה?",
    "options": [
      "$184$ סמ\"ר",
      "$160$ סמ\"ר",
      "$200$ סמ\"ר",
      "$92$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח הפנים: $2\\times(8\\times 5+8\\times 4+5\\times 4)=2\\times(40+32+20)=2\\times 92=184$."
  },
  {
    "id": "q-g6-data-prob-read-1",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בטבלה מוצג מספר הספרים שקראו תלמידים בחודש: יעל־$5$, נועה־$3$, איתי־$7$, רון־$5$. כמה תלמידים קראו בדיוק $5$ ספרים?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "יעל ורון קראו כל אחד $5$ ספרים — סך הכול $2$ תלמידים."
  },
  {
    "id": "q-g6-data-prob-read-2",
    "topic_id": "g6-data-prob",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בטבלת שכיחויות של ציוני מבחן: הציון $60$ הופיע $2$ פעמים, $70$ הופיע $5$ פעמים, $80$ הופיע $8$ פעמים, $90$ הופיע $4$ פעמים, ו-$100$ הופיע פעם אחת. כמה תלמידים ניגשו למבחן בסך הכול?",
    "options": [
      "$20$",
      "$25$",
      "$18$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "$2+5+8+4+1=20$."
  },
  {
    "id": "q-g6-data-prob-read-3",
    "topic_id": "g6-data-prob",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באותה טבלת שכיחויות ($60$ פעמיים, $70$ חמש פעמים, $80$ שמונה פעמים, $90$ ארבע פעמים, $100$ פעם אחת), מהו הציון השכיח?",
    "options": [
      "$80$",
      "$100$",
      "$60$",
      "$90$"
    ],
    "correct_index": 0,
    "explanation": "הציון $80$ הופיע הכי הרבה פעמים ($8$) — הוא השכיח."
  },
  {
    "id": "q-g6-data-prob-read-4",
    "topic_id": "g6-data-prob",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטבלה מוצג מספר הכרטיסים שנמכרו בכל יום בשבוע: יום א'־$40$, יום ב'־$35$, יום ג'־$50$, יום ד'־$45$, יום ה'־$60$. באיזה יום נמכרו הכי הרבה כרטיסים?",
    "options": [
      "יום ה'",
      "יום ג'",
      "יום א'",
      "יום ד'"
    ],
    "correct_index": 0,
    "explanation": "ביום ה' נמכרו $60$ כרטיסים — יותר מכל יום אחר בטבלה."
  },
  {
    "id": "q-g6-data-prob-read-5",
    "topic_id": "g6-data-prob",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מאותה טבלת מכירות ($40,35,50,45,60$ כרטיסים בחמשת הימים), מה סך כל הכרטיסים שנמכרו במהלך השבוע?",
    "options": [
      "$230$",
      "$220$",
      "$240$",
      "$210$"
    ],
    "correct_index": 0,
    "explanation": "$40+35+50+45+60=230$."
  },
  {
    "id": "q-g1-cnt100-1",
    "topic_id": "g1-counting-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המספר שבא אחרי 47?",
    "options": [
      "48",
      "46",
      "57",
      "37"
    ],
    "correct_index": 0,
    "explanation": "אחרי 47 בא 48."
  },
  {
    "id": "q-g1-cnt100-2",
    "topic_id": "g1-counting-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר בא לפני 30?",
    "options": [
      "29",
      "31",
      "20",
      "28"
    ],
    "correct_index": 0,
    "explanation": "לפני 30 בא 29."
  },
  {
    "id": "q-g1-cnt100-3",
    "topic_id": "g1-counting-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 2: 2, 4, 6, ___",
    "options": [
      "8",
      "7",
      "10",
      "9"
    ],
    "correct_index": 0,
    "explanation": "בכל פעם מוסיפים 2: אחרי 6 בא 8."
  },
  {
    "id": "q-g1-cnt100-4",
    "topic_id": "g1-counting-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 5: 5, 10, 15, ___",
    "options": [
      "20",
      "16",
      "25",
      "18"
    ],
    "correct_index": 0,
    "explanation": "בכל פעם מוסיפים 5: אחרי 15 בא 20."
  },
  {
    "id": "q-g1-cnt100-5",
    "topic_id": "g1-counting-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 10: 10, 20, 30, ___",
    "options": [
      "40",
      "31",
      "35",
      "50"
    ],
    "correct_index": 0,
    "explanation": "בכל פעם מוסיפים 10: אחרי 30 בא 40."
  },
  {
    "id": "q-g1-cnt100-6",
    "topic_id": "g1-counting-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר בא אחרי 99?",
    "options": [
      "100",
      "90",
      "101",
      "98"
    ],
    "correct_index": 0,
    "explanation": "אחרי 99 בא 100."
  },
  {
    "id": "q-g1-cnt100-7",
    "topic_id": "g1-counting-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ספירה אחורה מ-20 בדילוגים של 2: 20, 18, 16, ___",
    "options": [
      "14",
      "15",
      "12",
      "17"
    ],
    "correct_index": 0,
    "explanation": "בכל פעם מורידים 2: אחרי 16 בא 14."
  },
  {
    "id": "q-g1-cnt100-8",
    "topic_id": "g1-counting-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים הוא \"מספר סודר\" (מספר מקום)?",
    "options": [
      "שלישי",
      "5 תפוחים",
      "10 ילדים",
      "2 כלבים"
    ],
    "correct_index": 0,
    "explanation": "\"שלישי\" מציין מקום בסדר, ולכן הוא מספר סודר."
  },
  {
    "id": "q-g1-cnt100-9",
    "topic_id": "g1-counting-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "יש 15 עפרונות. אספו אותם בקבוצות של 5. כמה קבוצות יהיו?",
    "options": [
      "3",
      "5",
      "2",
      "4"
    ],
    "correct_index": 0,
    "explanation": "15 מחולק לקבוצות של 5: 5+5+5=15, כלומר 3 קבוצות."
  },
  {
    "id": "q-g1-cnt100-10",
    "topic_id": "g1-counting-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ספירה קדימה: 85, 86, 87, ___",
    "options": [
      "88",
      "89",
      "90",
      "97"
    ],
    "correct_index": 0,
    "explanation": "אחרי 87 בא 88."
  },
  {
    "id": "q-g1-cnt100-11",
    "topic_id": "g1-counting-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה המספר שבא אחרי 60?",
    "options": [
      "61",
      "70",
      "59",
      "50"
    ],
    "correct_index": 0,
    "explanation": "אחרי 60 בא 61."
  },
  {
    "id": "q-g1-cnt100-12",
    "topic_id": "g1-counting-100",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בספירה בדילוגים של 5: 5, 10, 15, ___, 25 — מה חסר?",
    "options": [
      "20",
      "18",
      "22",
      "16"
    ],
    "correct_index": 0,
    "explanation": "בין 15 ל-25 בדילוגים של 5 נמצא 20."
  },
  {
    "id": "q-g1-numext-1",
    "topic_id": "g1-numbers-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר 34, כמה עשרות יש?",
    "options": [
      "3",
      "4",
      "34",
      "7"
    ],
    "correct_index": 0,
    "explanation": "במספר 34 יש 3 עשרות ו-4 יחידות."
  },
  {
    "id": "q-g1-numext-2",
    "topic_id": "g1-numbers-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במספר 52, כמה יחידות יש?",
    "options": [
      "2",
      "5",
      "52",
      "7"
    ],
    "correct_index": 0,
    "explanation": "במספר 52 יש 5 עשרות ו-2 יחידות."
  },
  {
    "id": "q-g1-numext-3",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר שווה ל-6 עשרות ו-3 יחידות?",
    "options": [
      "63",
      "36",
      "9",
      "60"
    ],
    "correct_index": 0,
    "explanation": "6 עשרות (60) ועוד 3 יחידות = 63."
  },
  {
    "id": "q-g1-numext-4",
    "topic_id": "g1-numbers-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר מייצג \"אין כלום\"?",
    "options": [
      "0",
      "1",
      "10",
      "100"
    ],
    "correct_index": 0,
    "explanation": "המספר 0 מייצג שאין אף פריט."
  },
  {
    "id": "q-g1-numext-5",
    "topic_id": "g1-numbers-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר שווה ל-4 עשרות ו-5 יחידות?",
    "options": [
      "45",
      "54",
      "9",
      "40"
    ],
    "correct_index": 0,
    "explanation": "4 עשרות (40) ועוד 5 יחידות = 45."
  },
  {
    "id": "q-g1-ord-1",
    "topic_id": "g1-number-order",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: 23 או 45?",
    "options": [
      "45",
      "23",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "45 גדול מ-23."
  },
  {
    "id": "q-g1-ord-2",
    "topic_id": "g1-number-order",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר קטן יותר: 67 או 76?",
    "options": [
      "67",
      "76",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "67 קטן מ-76."
  },
  {
    "id": "q-g1-ord-3",
    "topic_id": "g1-number-order",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר בא אחרי 19?",
    "options": [
      "20",
      "18",
      "21",
      "10"
    ],
    "correct_index": 0,
    "explanation": "אחרי 19 בא 20."
  },
  {
    "id": "q-g1-ord-4",
    "topic_id": "g1-number-order",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר בא לפני 50?",
    "options": [
      "49",
      "51",
      "40",
      "48"
    ],
    "correct_index": 0,
    "explanation": "לפני 50 בא 49."
  },
  {
    "id": "q-g1-ord-5",
    "topic_id": "g1-number-order",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בין 40 ל-42?",
    "options": [
      "41",
      "43",
      "39",
      "45"
    ],
    "correct_index": 0,
    "explanation": "בין 40 ל-42 נמצא 41."
  },
  {
    "id": "q-g1-ord-6",
    "topic_id": "g1-number-order",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לאיזה מספר יש יותר עשרות: 38 או 52?",
    "options": [
      "52",
      "38",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ל-52 יש 5 עשרות, ל-38 יש רק 3 עשרות."
  },
  {
    "id": "q-g1-ord-7",
    "topic_id": "g1-number-order",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מי הכי קטן מבין 15, 51, 5?",
    "options": [
      "5",
      "15",
      "51",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "5 הוא המספר הקטן ביותר מבין השלושה."
  },
  {
    "id": "q-g1-ord-8",
    "topic_id": "g1-number-order",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מי הכי גדול מבין 29, 92, 9?",
    "options": [
      "92",
      "29",
      "9",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "92 הוא המספר הגדול ביותר מבין השלושה."
  },
  {
    "id": "q-g1-ord-9",
    "topic_id": "g1-number-order",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מי קרוב יותר ל-50: 48 או 41?",
    "options": [
      "48",
      "41",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "48 מרוחק 2 מ-50, ו-41 מרוחק 9 — לכן 48 קרוב יותר."
  },
  {
    "id": "q-g1-ord-10",
    "topic_id": "g1-number-order",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: 72 או 78?",
    "options": [
      "78",
      "72",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "לשניהם יש 7 עשרות, אבל ל-78 יש יותר יחידות (8 לעומת 2)."
  },
  {
    "id": "q-g1-ord-11",
    "topic_id": "g1-number-order",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בין 60 ל-70, והוא בא מיד אחרי 64?",
    "options": [
      "65",
      "63",
      "74",
      "66"
    ],
    "correct_index": 0,
    "explanation": "אחרי 64 בא 65, וזה נמצא בין 60 ל-70."
  },
  {
    "id": "q-g1-ord-12",
    "topic_id": "g1-number-order",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מי גדול יותר: המספר שיש בו 5 עשרות ו-9 יחידות, או המספר שיש בו 6 עשרות ו-0 יחידות?",
    "options": [
      "6 עשרות ו-0 יחידות (60)",
      "5 עשרות ו-9 יחידות (59)",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "60 גדול מ-59, כי יש לו יותר עשרות."
  },
  {
    "id": "q-g1-nline-1",
    "topic_id": "g1-number-line",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בישר המספרים, החץ מצביע ימינה. לאיזה כיוון המספרים גדלים?",
    "options": [
      "ימינה",
      "שמאלה",
      "למעלה",
      "למטה"
    ],
    "correct_index": 0,
    "explanation": "החץ מראה את הכיוון שבו המספרים גדלים."
  },
  {
    "id": "q-g1-nline-2",
    "topic_id": "g1-number-line",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בין 3 ל-5 על ישר המספרים?",
    "options": [
      "4",
      "6",
      "2",
      "1"
    ],
    "correct_index": 0,
    "explanation": "בין 3 ל-5 נמצא 4."
  },
  {
    "id": "q-g1-nline-3",
    "topic_id": "g1-number-line",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בישר מספרים מ-0 עד 10, האם 7 קרוב יותר ל-0 או ל-10?",
    "options": [
      "ל-10",
      "ל-0",
      "באמצע בדיוק",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "7 קרוב יותר ל-10 (מרחק 3) מאשר ל-0 (מרחק 7)."
  },
  {
    "id": "q-g1-nline-4",
    "topic_id": "g1-number-line",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המספרים בישר המספרים נכתבים:",
    "options": [
      "מתחת לשנתות",
      "בין השנתות",
      "מעל השנתות",
      "בתוך העיגולים"
    ],
    "correct_index": 0,
    "explanation": "יש להקפיד לכתוב את המספרים מתחת לשנתות, ולא במרווחים שביניהן."
  },
  {
    "id": "q-g1-nline-5",
    "topic_id": "g1-number-line",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בישר המספרים, מה נמצא יותר שמאלה: 2 או 8?",
    "options": [
      "2",
      "8",
      "שניהם באותו מקום",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "2 קטן מ-8, ולכן הוא נמצא יותר שמאלה."
  },
  {
    "id": "q-g1-nline-6",
    "topic_id": "g1-number-line",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בישר מספרים שמסומנים בו רק 0 ו-20, איפה בערך נמצא המספר 10?",
    "options": [
      "בערך באמצע",
      "קרוב מאוד ל-0",
      "קרוב מאוד ל-20",
      "מחוץ לישר"
    ],
    "correct_index": 0,
    "explanation": "10 הוא בדיוק חצי הדרך בין 0 ל-20."
  },
  {
    "id": "q-g1-nline-7",
    "topic_id": "g1-number-line",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם החץ בישר המספרים מצביע שמאלה, לאיזה כיוון המספרים גדלים?",
    "options": [
      "שמאלה",
      "ימינה",
      "למעלה",
      "לא ניתן לדעת"
    ],
    "correct_index": 0,
    "explanation": "כיוון החץ הוא תמיד כיוון הגדילה של המספרים."
  },
  {
    "id": "q-g1-nline-8",
    "topic_id": "g1-number-line",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בדיוק באמצע בין 10 ל-20?",
    "options": [
      "15",
      "14",
      "16",
      "12"
    ],
    "correct_index": 0,
    "explanation": "15 נמצא בדיוק באמצע בין 10 ל-20."
  },
  {
    "id": "q-g1-nline-9",
    "topic_id": "g1-number-line",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בישר מספרים עם שנתות כל 2 (0,2,4,6...), איזה מספר יופיע אחרי 6?",
    "options": [
      "8",
      "7",
      "10",
      "9"
    ],
    "correct_index": 0,
    "explanation": "השנתות עולות ב-2 בכל פעם: אחרי 6 בא 8."
  },
  {
    "id": "q-g1-nline-10",
    "topic_id": "g1-number-line",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "האם המספר 0 חייב תמיד להיות בקצה השמאלי של ישר המספרים?",
    "options": [
      "לא, יש מקום גם למה שלפניו",
      "כן, תמיד",
      "רק אם הישר קצר",
      "רק בכיתה א׳"
    ],
    "correct_index": 0,
    "explanation": "אין להציב את ה-0 ממש בקצה, כדי לא ליצור רושם שגוי שאין מספרים קטנים ממנו."
  },
  {
    "id": "q-g1-seq-1",
    "topic_id": "g1-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 2, 4, 6, ___",
    "options": [
      "8",
      "7",
      "10",
      "9"
    ],
    "correct_index": 0,
    "explanation": "ההפרש בסדרה הוא 2: אחרי 6 בא 8."
  },
  {
    "id": "q-g1-seq-2",
    "topic_id": "g1-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 5, 10, 15, ___",
    "options": [
      "20",
      "16",
      "25",
      "18"
    ],
    "correct_index": 0,
    "explanation": "ההפרש בסדרה הוא 5: אחרי 15 בא 20."
  },
  {
    "id": "q-g1-seq-3",
    "topic_id": "g1-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 10, 20, 30, ___",
    "options": [
      "40",
      "31",
      "50",
      "35"
    ],
    "correct_index": 0,
    "explanation": "ההפרש בסדרה הוא 10: אחרי 30 בא 40."
  },
  {
    "id": "q-g1-seq-4",
    "topic_id": "g1-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בסדרת הצורות: עיגול, משולש, עיגול, משולש, ___ — מה הצורה הבאה?",
    "options": [
      "עיגול",
      "משולש",
      "ריבוע",
      "מלבן"
    ],
    "correct_index": 0,
    "explanation": "החוקיות היא עיגול-משולש חוזרת, ולכן אחרי משולש בא שוב עיגול."
  },
  {
    "id": "q-g1-seq-5",
    "topic_id": "g1-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה חסר בסדרה: 3, 6, ___, 12",
    "options": [
      "9",
      "8",
      "10",
      "7"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 3 בכל פעם: אחרי 6 בא 9."
  },
  {
    "id": "q-g1-seq-6",
    "topic_id": "g1-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה ההפרש הקבוע בסדרה 4, 8, 12, 16?",
    "options": [
      "4",
      "8",
      "2",
      "12"
    ],
    "correct_index": 0,
    "explanation": "כל מספר גדול ב-4 מהקודם לו."
  },
  {
    "id": "q-g1-seq-7",
    "topic_id": "g1-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה הבא בסדרה היורדת: 20, 18, 16, ___",
    "options": [
      "14",
      "15",
      "12",
      "17"
    ],
    "correct_index": 0,
    "explanation": "כל מספר קטן ב-2 מהקודם לו: אחרי 16 בא 14."
  },
  {
    "id": "q-g1-seq-8",
    "topic_id": "g1-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בסדרה 1, 3, 5, 7, ___ — מה הבא?",
    "options": [
      "9",
      "8",
      "10",
      "11"
    ],
    "correct_index": 0,
    "explanation": "בכל פעם מוסיפים 2: אחרי 7 בא 9."
  },
  {
    "id": "q-g1-seq-9",
    "topic_id": "g1-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה חסר בסדרה: ___, 10, 15, 20",
    "options": [
      "5",
      "0",
      "8",
      "12"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 5 בכל פעם: לפני 10 היה 5."
  },
  {
    "id": "q-g1-seq-10",
    "topic_id": "g1-sequences",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בסדרת הצורות: ריבוע, ריבוע, עיגול, ריבוע, ריבוע, עיגול, ___ — מה הצורה הבאה?",
    "options": [
      "ריבוע",
      "עיגול",
      "משולש",
      "מלבן"
    ],
    "correct_index": 0,
    "explanation": "היחידה החוזרת היא \"ריבוע, ריבוע, עיגול\", ולכן אחרי עיגול מתחילה שוב עם ריבוע."
  },
  {
    "id": "q-g1-seq-11",
    "topic_id": "g1-sequences",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 90, 80, 70, ___",
    "options": [
      "60",
      "65",
      "75",
      "50"
    ],
    "correct_index": 0,
    "explanation": "כל מספר קטן ב-10 מהקודם לו: אחרי 70 בא 60."
  },
  {
    "id": "q-g1-seq-12",
    "topic_id": "g1-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו האיבר החמישי בסדרה: 3, 6, 9, 12, ___?",
    "options": [
      "15",
      "14",
      "16",
      "18"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 3 בכל פעם: אחרי 12 בא 15."
  },
  {
    "id": "q-g1-addtens-1",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "אם 2+3=5, כמה זה 20+30?",
    "options": [
      "50",
      "23",
      "5",
      "60"
    ],
    "correct_index": 0,
    "explanation": "מוסיפים אפס לכל מספר ולתוצאה: 20+30=50."
  },
  {
    "id": "q-g1-addtens-2",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "אם 4+5=9, כמה זה 40+50?",
    "options": [
      "90",
      "45",
      "9",
      "100"
    ],
    "correct_index": 0,
    "explanation": "מוסיפים אפס לכל מספר ולתוצאה: 40+50=90."
  },
  {
    "id": "q-g1-addtens-3",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם 8-3=5, כמה זה 80-30?",
    "options": [
      "50",
      "83",
      "5",
      "60"
    ],
    "correct_index": 0,
    "explanation": "מוסיפים אפס לכל מספר ולתוצאה: 80-30=50."
  },
  {
    "id": "q-g1-addtens-4",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם 6+2=8, כמה זה 60+20?",
    "options": [
      "80",
      "62",
      "8",
      "90"
    ],
    "correct_index": 0,
    "explanation": "מוסיפים אפס לכל מספר ולתוצאה: 60+20=80."
  },
  {
    "id": "q-g1-addtens-5",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם 9-4=5, כמה זה 90-40?",
    "options": [
      "50",
      "94",
      "5",
      "60"
    ],
    "correct_index": 0,
    "explanation": "מוסיפים אפס לכל מספר ולתוצאה: 90-40=50."
  },
  {
    "id": "q-g1-addtens-6",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זה 30+40?",
    "options": [
      "70",
      "34",
      "50",
      "80"
    ],
    "correct_index": 0,
    "explanation": "3+4=7, ולכן 30+40=70."
  },
  {
    "id": "q-g1-addtens-7",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זה 70-20?",
    "options": [
      "50",
      "90",
      "40",
      "60"
    ],
    "correct_index": 0,
    "explanation": "7-2=5, ולכן 70-20=50."
  },
  {
    "id": "q-g1-addtens-8",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "יש 5 עשרות ועוד 3 עשרות. כמה עשרות יש ביחד? ומה המספר?",
    "options": [
      "8 עשרות, כלומר 80",
      "8 עשרות, כלומר 8",
      "3 עשרות, כלומר 30",
      "5 עשרות, כלומר 50"
    ],
    "correct_index": 0,
    "explanation": "5+3=8 עשרות, כלומר המספר 80."
  },
  {
    "id": "q-g1-addtens-9",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה זה 100-30?",
    "options": [
      "70",
      "80",
      "60",
      "130"
    ],
    "correct_index": 0,
    "explanation": "10-3=7 עשרות, ולכן 100-30=70."
  },
  {
    "id": "q-g1-addtens-10",
    "topic_id": "g1-add-sub-tens",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לדנה יש 3 מטבעות של 10 שקלים, ולתום יש 4 מטבעות של 10 שקלים. כמה שקלים יש להם ביחד?",
    "options": [
      "70",
      "34",
      "12",
      "7"
    ],
    "correct_index": 0,
    "explanation": "3 מטבעות של 10 הם 30 שקלים, 4 מטבעות של 10 הם 40 שקלים: 30+40=70."
  },
  {
    "id": "q-g1-map-1",
    "topic_id": "g1-position-maps",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מפה פשוטה מראה בעיקר:",
    "options": [
      "איפה מקומות נמצאים",
      "כמה זמן לוקח להגיע",
      "מזג האוויר",
      "מחירים בחנויות"
    ],
    "correct_index": 0,
    "explanation": "מפה מראה את המיקום של מקומות שונים ואת היחס ביניהם."
  },
  {
    "id": "q-g1-map-2",
    "topic_id": "g1-position-maps",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הבית שלי קרוב לגן ורחוק מבית הספר. לאן אגיע מהר יותר ברגל?",
    "options": [
      "לגן",
      "לבית הספר",
      "לשניהם באותו זמן",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מקום קרוב יותר לוקח פחות זמן להגיע אליו ברגל."
  },
  {
    "id": "q-g1-map-3",
    "topic_id": "g1-position-maps",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קו מקווקו בין שני מקומות במפה בדרך כלל מראה:",
    "options": [
      "דרך או מסלול",
      "מחיר",
      "צבע",
      "שם המקום"
    ],
    "correct_index": 0,
    "explanation": "קו במפה מייצג בדרך כלל את הדרך המחברת בין שני מקומות."
  },
  {
    "id": "q-g1-map-4",
    "topic_id": "g1-position-maps",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם מפה פשוטה חייבת להיות מדויקת כמו מדידה בסרגל?",
    "options": [
      "לא",
      "כן, תמיד",
      "רק מפות של רחובות",
      "רק מפות גדולות"
    ],
    "correct_index": 0,
    "explanation": "מפה סכמתית פשוטה רק צריכה להראות מיקום יחסי, לא מדידה מדויקת."
  },
  {
    "id": "q-g1-map-5",
    "topic_id": "g1-position-maps",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ילד קרוב יותר לפארק מאשר לבריכה. איזה משפט נכון?",
    "options": [
      "הפארק קרוב יותר אליו",
      "הבריכה קרובה יותר אליו",
      "שניהם באותו מרחק",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "אם הוא קרוב יותר לפארק, סימן שהפארק המקום הקרוב יותר."
  },
  {
    "id": "q-g1-map-6",
    "topic_id": "g1-position-maps",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה חשוב לצייר במפה כדי שיבינו אותה?",
    "options": [
      "סמלים למקומות מוכרים",
      "מספרים גדולים בלבד",
      "רק צבעים",
      "רק אותיות"
    ],
    "correct_index": 0,
    "explanation": "סמלים פשוטים עוזרים לזהות כל מקום במפה."
  },
  {
    "id": "q-g1-map-7",
    "topic_id": "g1-position-maps",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהבאים דומה למפה?",
    "options": [
      "ציור שמראה איפה כל חדר בבית",
      "רשימת קניות",
      "לוח כפל",
      "שעון קיר"
    ],
    "correct_index": 0,
    "explanation": "ציור שמראה מיקום של חדרים הוא סוג של מפה."
  },
  {
    "id": "q-g1-map-8",
    "topic_id": "g1-position-maps",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה עושים ראשון כשיוצרים מפה פשוטה?",
    "options": [
      "בוחרים אילו מקומות חשוב לסמן",
      "צובעים אותה בצבעים יפים",
      "מודדים הכל בסרגל",
      "כותבים כותרת גדולה"
    ],
    "correct_index": 0,
    "explanation": "השלב הראשון הוא להחליט אילו מקומות מוכרים לכלול במפה."
  },
  {
    "id": "q-g1-map-9",
    "topic_id": "g1-position-maps",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אם שני סמלים קרובים זה לזה על המפה, מה זה אומר על המקומות עצמם?",
    "options": [
      "הם קרובים גם במציאות",
      "הם רחוקים במציאות",
      "אין קשר בין המפה למציאות",
      "הם באותו מקום בדיוק"
    ],
    "correct_index": 0,
    "explanation": "מפה מנסה לשמור על יחסי מרחק דומים למציאות, גם אם לא במדידה מדויקת."
  },
  {
    "id": "q-g1-map-10",
    "topic_id": "g1-position-maps",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בדרך מהבית לבית הספר עוברים ליד הפארק. איפה נמצא הפארק?",
    "options": [
      "בין הבית לבית הספר",
      "רחוק משניהם",
      "בתוך בית הספר",
      "לא ניתן לדעת"
    ],
    "correct_index": 0,
    "explanation": "אם עוברים ליד הפארק בדרך מהבית לבית הספר, סימן שהוא נמצא איפשהו בין שני המקומות."
  },
  {
    "id": "q-g1-measext-1",
    "topic_id": "g1-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו תכונה שייכת למשקל?",
    "options": [
      "כבד / קל",
      "מהיר / איטי",
      "ארוך / קצר",
      "עבה / דק"
    ],
    "correct_index": 0,
    "explanation": "כבד וקל מתארים משקל."
  },
  {
    "id": "q-g1-measext-2",
    "topic_id": "g1-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזו תכונה שייכת למהירות?",
    "options": [
      "מהיר / איטי",
      "כבד / קל",
      "גבוה / נמוך",
      "עבה / דק"
    ],
    "correct_index": 0,
    "explanation": "מהיר ואיטי מתארים מהירות."
  },
  {
    "id": "q-g1-measext-3",
    "topic_id": "g1-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה זה \"מתווך\" במדידה?",
    "options": [
      "חפץ שלישי שעוזר להשוות שני חפצים שאי אפשר להצמיד",
      "סוג של סרגל מיוחד",
      "מספר גדול מאוד",
      "צבע של חפץ"
    ],
    "correct_index": 0,
    "explanation": "מתווך הוא חפץ (כמו חבל) שמשתמשים בו כדי למדוד שני חפצים בנפרד ולהשוות ביניהם."
  },
  {
    "id": "q-g1-measext-4",
    "topic_id": "g1-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "השתמשו בחבל כמתווך. חפץ א' ארוך מהחבל, וחפץ ב' קצר מהחבל. מי ארוך יותר?",
    "options": [
      "חפץ א'",
      "חפץ ב'",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "אם א' ארוך מהמתווך וב' קצר ממנו, אז א' בהכרח ארוך יותר מ-ב'."
  },
  {
    "id": "q-g1-measext-5",
    "topic_id": "g1-measure",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני שולחנות נמצאים בשני חדרים שונים. איך נדע מי ארוך יותר בלי להזיז אותם?",
    "options": [
      "למדוד את שניהם בעזרת אותו מתווך",
      "לנחש",
      "אי אפשר לדעת בכלל",
      "לשאול מישהו אחר"
    ],
    "correct_index": 0,
    "explanation": "משתמשים בחפץ מתווך (כמו חבל) כדי למדוד כל שולחן בנפרד ואז להשוות."
  },
  {
    "id": "q-g1-cm-1",
    "topic_id": "g1-measure-cm",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך קוראים ליחידת המידה המוסכמת לאורך?",
    "options": [
      "סנטימטר",
      "קילוגרם",
      "ליטר",
      "שעה"
    ],
    "correct_index": 0,
    "explanation": "סנטימטר (ס\"מ) היא יחידת המידה המוסכמת לאורך."
  },
  {
    "id": "q-g1-cm-2",
    "topic_id": "g1-measure-cm",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "באיזה כלי מודדים אורך במדויק?",
    "options": [
      "סרגל",
      "שעון",
      "משקל",
      "כוס מדידה"
    ],
    "correct_index": 0,
    "explanation": "סרגל הוא הכלי למדידת אורך."
  },
  {
    "id": "q-g1-cm-3",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איפה שמים את הסרגל כשמתחילים למדוד חפץ?",
    "options": [
      "בנקודת ה-0",
      "בנקודה 5",
      "בסוף הסרגל",
      "לא משנה איפה"
    ],
    "correct_index": 0,
    "explanation": "מתחילים למדוד מנקודת ה-0 של הסרגל."
  },
  {
    "id": "q-g1-cm-4",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כשמודדים בסרגל, מה סופרים כדי לדעת את האורך?",
    "options": [
      "את המרווחים בין השנתות",
      "את מספר השנתות עצמן",
      "את מספר הצבעים בסרגל",
      "את מספר הספרות"
    ],
    "correct_index": 0,
    "explanation": "סופרים את המרווחים שבין השנתות, לא את השנתות עצמן."
  },
  {
    "id": "q-g1-cm-5",
    "topic_id": "g1-measure-cm",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם מזיזים עיפרון למקום אחר על השולחן, האם האורך שלו משתנה?",
    "options": [
      "לא",
      "כן, הוא גדל",
      "כן, הוא קטן",
      "תלוי איפה מזיזים אותו"
    ],
    "correct_index": 0,
    "explanation": "האורך של חפץ נשמר גם אם מזיזים אותו — זה נקרא שימור אורך."
  },
  {
    "id": "q-g1-cm-6",
    "topic_id": "g1-measure-cm",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהכלים הבאים אינו מודד אורך?",
    "options": [
      "שעון",
      "סרגל",
      "סרט מדידה",
      "משורה"
    ],
    "correct_index": 0,
    "explanation": "שעון מודד זמן, לא אורך."
  },
  {
    "id": "q-g1-cm-7",
    "topic_id": "g1-measure-cm",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "קטע נמדד בסרגל החל מ-0, וקצהו השני על הסימון 7. מה אורך הקטע?",
    "options": [
      "7 ס\"מ",
      "0 ס\"מ",
      "8 ס\"מ",
      "70 ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "אם המדידה החלה ב-0 והקטע מסתיים ב-7, אורכו 7 ס\"מ."
  },
  {
    "id": "q-g1-cm-8",
    "topic_id": "g1-measure-cm",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "רוצים לצייר קו באורך 4 ס\"מ. מה עושים ראשון?",
    "options": [
      "מסמנים נקודה ב-0 בסרגל",
      "מוחקים את הסרגל",
      "מודדים 40 ס\"מ",
      "מציירים בלי סרגל"
    ],
    "correct_index": 0,
    "explanation": "מתחילים מנקודת ה-0 ומסמנים עוד נקודה ב-4, ומחברים אותן."
  },
  {
    "id": "q-g1-cm-9",
    "topic_id": "g1-measure-cm",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "עיפרון נמדד בסרגל בין הסימונים 2 ו-9 (לא התחיל מ-0). מה אורך העיפרון?",
    "options": [
      "7 ס\"מ",
      "9 ס\"מ",
      "2 ס\"מ",
      "11 ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "האורך הוא ההפרש בין שתי נקודות הקצה: $9-2=7$ ס\"מ."
  },
  {
    "id": "q-g1-cm-10",
    "topic_id": "g1-measure-cm",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "קו אחד נמדד מ-0 עד 6, וקו שני נמדד מ-3 עד 9. איזה קו ארוך יותר?",
    "options": [
      "שני הקווים שווים באורכם",
      "הקו הראשון ארוך יותר",
      "הקו השני ארוך יותר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "אורך הקו הראשון: $6-0=6$. אורך הקו השני: $9-3=6$. שניהם שווים."
  },
  {
    "id": "q-g1-clock-1",
    "topic_id": "g1-clock",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה מחוגים יש לשעון מחוגים רגיל?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct_index": 0,
    "explanation": "לשעון מחוגים יש מחוג קצר ומחוג ארוך."
  },
  {
    "id": "q-g1-clock-2",
    "topic_id": "g1-clock",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מחוג מראה את השעה?",
    "options": [
      "המחוג הקצר",
      "המחוג הארוך",
      "שניהם יחד",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "המחוג הקצר מראה את השעה."
  },
  {
    "id": "q-g1-clock-3",
    "topic_id": "g1-clock",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מחוג מראה את הדקות?",
    "options": [
      "המחוג הארוך",
      "המחוג הקצר",
      "שניהם יחד",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "המחוג הארוך מראה את הדקות."
  },
  {
    "id": "q-g1-clock-4",
    "topic_id": "g1-clock",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המחוג הארוך מצביע על 12, והמחוג הקצר מצביע על 5. מה השעה?",
    "options": [
      "5:00",
      "12:00",
      "5:12",
      "12:05"
    ],
    "correct_index": 0,
    "explanation": "כשהמחוג הארוך על 12, קוראים שעה עגולה לפי המחוג הקצר: 5:00."
  },
  {
    "id": "q-g1-clock-5",
    "topic_id": "g1-clock",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המחוג הארוך על 12, והמחוג הקצר על 8. מה השעה?",
    "options": [
      "8:00",
      "12:00",
      "8:12",
      "12:08"
    ],
    "correct_index": 0,
    "explanation": "השעה העגולה היא 8:00."
  },
  {
    "id": "q-g1-clock-6",
    "topic_id": "g1-clock",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אימון כדורגל מתחיל בשעה 2:00 ונמשך שעה אחת. מתי הוא מסתיים?",
    "options": [
      "3:00",
      "1:00",
      "2:30",
      "4:00"
    ],
    "correct_index": 0,
    "explanation": "2+1=3, כלומר האימון מסתיים בשעה 3:00."
  },
  {
    "id": "q-g1-clock-7",
    "topic_id": "g1-clock",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שיעור מתחיל בשעה 9:00 ונמשך 2 שעות. מתי הוא מסתיים?",
    "options": [
      "11:00",
      "10:00",
      "12:00",
      "7:00"
    ],
    "correct_index": 0,
    "explanation": "9+2=11, כלומר השיעור מסתיים בשעה 11:00."
  },
  {
    "id": "q-g1-clock-8",
    "topic_id": "g1-clock",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מתי רואים \"שעה עגולה\" בשעון מחוגים?",
    "options": [
      "כשהמחוג הארוך מצביע בדיוק על 12",
      "כשהמחוג הקצר מצביע על 12",
      "כששני המחוגים חופפים",
      "אף פעם"
    ],
    "correct_index": 0,
    "explanation": "שעה עגולה נראית כשהמחוג הארוך (הדקות) על 12 בדיוק."
  },
  {
    "id": "q-g1-clock-9",
    "topic_id": "g1-clock",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "סרט התחיל בשעה 4:00 והסתיים בשעה 6:00. כמה שעות נמשך הסרט?",
    "options": [
      "2",
      "1",
      "3",
      "6"
    ],
    "correct_index": 0,
    "explanation": "6-4=2, כלומר הסרט נמשך 2 שעות."
  },
  {
    "id": "q-g1-clock-10",
    "topic_id": "g1-clock",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "ארוחת ערב התחילה בשעה 7:00 ונמשכה שעה אחת. אחר כך שיחקו משחק שנמשך עוד שעה. מתי הסתיים המשחק?",
    "options": [
      "9:00",
      "8:00",
      "10:00",
      "7:00"
    ],
    "correct_index": 0,
    "explanation": "הארוחה הסתיימה ב-8:00 (7+1), והמשחק הסתיים ב-9:00 (8+1)."
  },
  {
    "id": "q-g1-data-1",
    "topic_id": "g1-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות, עמודה גבוהה יותר מראה:",
    "options": [
      "כמות גדולה יותר",
      "כמות קטנה יותר",
      "צבע שונה",
      "שם אחר"
    ],
    "correct_index": 0,
    "explanation": "עמודה גבוהה יותר מייצגת כמות גדולה יותר."
  },
  {
    "id": "q-g1-data-2",
    "topic_id": "g1-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בפיקטוגרם, כל תמונה בדרך כלל מייצגת:",
    "options": [
      "פריט אחד",
      "10 פריטים תמיד",
      "שום דבר",
      "צבע"
    ],
    "correct_index": 0,
    "explanation": "בדרך כלל כל תמונה בפיקטוגרם מייצגת פריט אחד (אלא אם כתוב אחרת במקרא)."
  },
  {
    "id": "q-g1-data-3",
    "topic_id": "g1-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בדיאגרמה: תפוח=4, בננה=6, ענבים=2. איזה פרי הכי אהוב?",
    "options": [
      "בננה",
      "תפוח",
      "ענבים",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "לבננה יש את המספר הגדול ביותר (6), ולכן היא הכי אהובה."
  },
  {
    "id": "q-g1-data-4",
    "topic_id": "g1-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "באותה דיאגרמה (תפוח=4, בננה=6, ענבים=2), מה הכי פחות אהוב?",
    "options": [
      "ענבים",
      "תפוח",
      "בננה",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "לענבים יש את המספר הקטן ביותר (2)."
  },
  {
    "id": "q-g1-data-5",
    "topic_id": "g1-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באותה דיאגרמה (4, 6, 2), כמה ילדים ענו בסך הכול?",
    "options": [
      "12",
      "10",
      "6",
      "14"
    ],
    "correct_index": 0,
    "explanation": "4+6+2=12."
  },
  {
    "id": "q-g1-data-6",
    "topic_id": "g1-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזו שאלה אפשר לענות עליה בעזרת דיאגרמת עמודות?",
    "options": [
      "מה הכי פופולרי בכיתה",
      "מה הצבע האהוב על המורה",
      "כמה זמן לוקח לבשל",
      "איפה גר כל ילד"
    ],
    "correct_index": 0,
    "explanation": "דיאגרמת עמודות מראה איזו תשובה הכי נפוצה, ולכן מה הכי פופולרי."
  },
  {
    "id": "q-g1-data-7",
    "topic_id": "g1-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה עושים ראשון כדי לבנות דיאגרמת עמודות?",
    "options": [
      "אוספים מידע",
      "צובעים את הדיאגרמה",
      "בוחרים שמות לעמודות בלבד",
      "מוחקים נתונים"
    ],
    "correct_index": 0,
    "explanation": "לפני שבונים דיאגרמה, צריך לאסוף את המידע (למשל לשאול את כל הכיתה)."
  },
  {
    "id": "q-g1-data-8",
    "topic_id": "g1-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שתי עמודות בדיאגרמה גבוהות באותה מידה. מה זה אומר?",
    "options": [
      "יש להן אותה כמות",
      "אחת מהן טעות",
      "אי אפשר לדעת כלום",
      "הן חייבות להיות באותו צבע"
    ],
    "correct_index": 0,
    "explanation": "עמודות שוות גובה מייצגות כמויות שוות."
  },
  {
    "id": "q-g1-data-9",
    "topic_id": "g1-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בפיקטוגרם, ליד תמונה אחת כתוב \"= 2 ילדים\". יש 3 תמונות. כמה ילדים זה?",
    "options": [
      "6",
      "3",
      "5",
      "2"
    ],
    "correct_index": 0,
    "explanation": "כל תמונה שווה 2 ילדים: $3\\times2=6$."
  },
  {
    "id": "q-g1-data-10",
    "topic_id": "g1-data",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "עמודה א' גבוהה מעמודה ב'. עמודה ב' גבוהה מעמודה ג'. איזו עמודה הכי נמוכה?",
    "options": [
      "עמודה ג'",
      "עמודה א'",
      "עמודה ב'",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "לפי הסדר: א' הכי גבוהה, אחריה ב', ואז ג' — כלומר ג' הכי נמוכה."
  },
  {
    "id": "q-g2-numext-1",
    "topic_id": "g2-numbers-1000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה סימן מציין \"גדול מ-\"?",
    "options": [
      "$>$",
      "$<$",
      "$=$",
      "$+$"
    ],
    "correct_index": 0,
    "explanation": "הסימן $>$ אומר \"גדול מ-\"."
  },
  {
    "id": "q-g2-numext-2",
    "topic_id": "g2-numbers-1000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה סימן מציין \"קטן מ-\"?",
    "options": [
      "$<$",
      "$>$",
      "$=$",
      "$-$"
    ],
    "correct_index": 0,
    "explanation": "הסימן $<$ אומר \"קטן מ-\"."
  },
  {
    "id": "q-g2-numext-3",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה סימן משלים נכון: 245 ___ 198?",
    "options": [
      "$>$",
      "$<$",
      "$=$",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "245 גדול מ-198, ולכן הסימן המתאים הוא $>$."
  },
  {
    "id": "q-g2-numext-4",
    "topic_id": "g2-numbers-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לאיזה מספר יש יותר ספרות: 45 או 245?",
    "options": [
      "245",
      "45",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ל-245 יש 3 ספרות, ל-45 יש רק 2."
  },
  {
    "id": "q-g2-numext-5",
    "topic_id": "g2-numbers-1000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "המספר 56 שווה ל-5 עשרות ו-6 יחידות. באיזו דרך נוספת אפשר לפרק את 56?",
    "options": [
      "4 עשרות ו-16 יחידות",
      "6 עשרות ו-5 יחידות",
      "5 מאות ו-6 יחידות",
      "56 עשרות"
    ],
    "correct_index": 0,
    "explanation": "4 עשרות (40) ועוד 16 יחידות שווים גם הם ל-56."
  },
  {
    "id": "q-g2-addext-1",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ליואב 86 שקלים ולתומר 94 שקלים. בכמה יותר כסף יש לתומר?",
    "options": [
      "8",
      "10",
      "180",
      "6"
    ],
    "correct_index": 0,
    "explanation": "94-86=8."
  },
  {
    "id": "q-g2-addext-2",
    "topic_id": "g2-add-sub-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לדנה 45 סוכריות ולרון 30 סוכריות. בכמה פחות סוכריות יש לרון?",
    "options": [
      "15",
      "75",
      "10",
      "5"
    ],
    "correct_index": 0,
    "explanation": "45-30=15."
  },
  {
    "id": "q-g2-addext-3",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זה 15+8+22?",
    "options": [
      "45",
      "35",
      "40",
      "44"
    ],
    "correct_index": 0,
    "explanation": "15+8+22=45."
  },
  {
    "id": "q-g2-addext-4",
    "topic_id": "g2-add-sub-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "השלימו: 25+___=38",
    "options": [
      "13",
      "63",
      "12",
      "14"
    ],
    "correct_index": 0,
    "explanation": "38-25=13."
  },
  {
    "id": "q-g2-cnt1000-1",
    "topic_id": "g2-counting-1000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המספר שבא אחרי 247?",
    "options": [
      "248",
      "257",
      "246",
      "347"
    ],
    "correct_index": 0,
    "explanation": "אחרי 247 בא 248."
  },
  {
    "id": "q-g2-cnt1000-2",
    "topic_id": "g2-counting-1000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר בא לפני 300?",
    "options": [
      "299",
      "301",
      "290",
      "200"
    ],
    "correct_index": 0,
    "explanation": "לפני 300 בא 299."
  },
  {
    "id": "q-g2-cnt1000-3",
    "topic_id": "g2-counting-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 10: 130, 140, 150, ___",
    "options": [
      "160",
      "155",
      "170",
      "140"
    ],
    "correct_index": 0,
    "explanation": "אחרי 150 בא 160."
  },
  {
    "id": "q-g2-cnt1000-4",
    "topic_id": "g2-counting-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 100: 200, 300, 400, ___",
    "options": [
      "500",
      "410",
      "450",
      "600"
    ],
    "correct_index": 0,
    "explanation": "אחרי 400 בא 500."
  },
  {
    "id": "q-g2-cnt1000-5",
    "topic_id": "g2-counting-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ספירה אחורה בדילוגים של 20: 140, 120, 100, ___",
    "options": [
      "80",
      "90",
      "60",
      "110"
    ],
    "correct_index": 0,
    "explanation": "אחרי 100 בא 80 (ירידה של 20)."
  },
  {
    "id": "q-g2-cnt1000-6",
    "topic_id": "g2-counting-1000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 50: 50, 100, 150, ___",
    "options": [
      "200",
      "175",
      "160",
      "250"
    ],
    "correct_index": 0,
    "explanation": "אחרי 150 בא 200."
  },
  {
    "id": "q-g2-cnt1000-7",
    "topic_id": "g2-counting-1000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ספירה בדילוגים של 10 מ-23: 23, 33, 43, ___",
    "options": [
      "53",
      "44",
      "50",
      "63"
    ],
    "correct_index": 0,
    "explanation": "אחרי 43 בא 53."
  },
  {
    "id": "q-g2-cnt1000-8",
    "topic_id": "g2-counting-1000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר בא אחרי 999?",
    "options": [
      "1000",
      "990",
      "1001",
      "900"
    ],
    "correct_index": 0,
    "explanation": "אחרי 999 בא 1000."
  },
  {
    "id": "q-g2-cnt1000-9",
    "topic_id": "g2-counting-1000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מתחילים לספור מ-0 בדילוגים של 10. כמה דילוגים יהיו עד המספר 100?",
    "options": [
      "10",
      "9",
      "100",
      "11"
    ],
    "correct_index": 0,
    "explanation": "0,10,20,...,100 — יש 10 דילוגים עד 100."
  },
  {
    "id": "q-g2-cnt1000-10",
    "topic_id": "g2-counting-1000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "עומר סופר אחורה מ-140 בדילוגים של 20. לאיזה מספר יגיע אחרי 3 דילוגים?",
    "options": [
      "80",
      "60",
      "100",
      "40"
    ],
    "correct_index": 0,
    "explanation": "140,120,100,80 — אחרי 3 דילוגים מגיעים ל-80."
  },
  {
    "id": "q-g2-cnt1000-11",
    "topic_id": "g2-counting-1000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עומר סופר אחורה מ-140 בדילוגים של 20 (140,120,100,80,60,40,20,0). האם הוא יגיע בדיוק למספר 50?",
    "options": [
      "לא",
      "כן",
      "רק אם יתחיל אחרת",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "הרשימה 140,120,100,80,60,40,20,0 לא כוללת את 50."
  },
  {
    "id": "q-g2-cnt1000-12",
    "topic_id": "g2-counting-1000",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה דילוגים של 20 יהיו מ-140 עד 0?",
    "options": [
      "7",
      "6",
      "20",
      "140"
    ],
    "correct_index": 0,
    "explanation": "140÷20=7 דילוגים."
  },
  {
    "id": "q-g2-eo-1",
    "topic_id": "g2-even-odd",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם המספר 8 זוגי?",
    "options": [
      "כן",
      "לא",
      "אי אפשר לדעת",
      "רק לפעמים"
    ],
    "correct_index": 0,
    "explanation": "8=4+4, ולכן הוא זוגי."
  },
  {
    "id": "q-g2-eo-2",
    "topic_id": "g2-even-odd",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם המספר 7 זוגי?",
    "options": [
      "לא",
      "כן",
      "אי אפשר לדעת",
      "רק לפעמים"
    ],
    "correct_index": 0,
    "explanation": "7 אי-זוגי — לא ניתן להציגו כסכום של שני מספרים שווים."
  },
  {
    "id": "q-g2-eo-3",
    "topic_id": "g2-even-odd",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם המספר 0 זוגי?",
    "options": [
      "כן",
      "לא",
      "0 אינו מספר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "0=0+0, ולכן 0 הוא מספר זוגי."
  },
  {
    "id": "q-g2-eo-4",
    "topic_id": "g2-even-odd",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מספר מסתיים בספרה 6. האם הוא זוגי?",
    "options": [
      "כן",
      "לא",
      "תלוי במספר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ספרת יחידות 6 מציינת מספר זוגי."
  },
  {
    "id": "q-g2-eo-5",
    "topic_id": "g2-even-odd",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מספר מסתיים בספרה 3. האם הוא זוגי?",
    "options": [
      "לא",
      "כן",
      "תלוי במספר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ספרת יחידות 3 מציינת מספר אי-זוגי."
  },
  {
    "id": "q-g2-eo-6",
    "topic_id": "g2-even-odd",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם המספר 346 זוגי?",
    "options": [
      "כן",
      "לא",
      "אי אפשר לדעת",
      "רק אם מחלקים ב-3"
    ],
    "correct_index": 0,
    "explanation": "346 מסתיים ב-6, ולכן הוא זוגי."
  },
  {
    "id": "q-g2-eo-7",
    "topic_id": "g2-even-odd",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם המספר 781 זוגי?",
    "options": [
      "לא",
      "כן",
      "אי אפשר לדעת",
      "רק אם מחלקים ב-7"
    ],
    "correct_index": 0,
    "explanation": "781 מסתיים ב-1, ולכן הוא אי-זוגי."
  },
  {
    "id": "q-g2-eo-8",
    "topic_id": "g2-even-odd",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים זוגי: 123 או 124?",
    "options": [
      "124",
      "123",
      "שניהם",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "124 מסתיים ב-4 (זוגי), 123 מסתיים ב-3 (אי-זוגי)."
  },
  {
    "id": "q-g2-eo-9",
    "topic_id": "g2-even-odd",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "4+6=10. האם סכום של שני מספרים זוגיים תמיד זוגי?",
    "options": [
      "כן",
      "לא",
      "רק לפעמים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "סכום של שני מספרים זוגיים הוא תמיד זוגי, כמו בדוגמה 4+6=10."
  },
  {
    "id": "q-g2-eo-10",
    "topic_id": "g2-even-odd",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו המספר הזוגי הגדול ביותר שקטן מ-50?",
    "options": [
      "48",
      "49",
      "50",
      "46"
    ],
    "correct_index": 0,
    "explanation": "49 אי-זוגי, ולכן המספר הזוגי הגדול ביותר הקטן מ-50 הוא 48."
  },
  {
    "id": "q-g2-seq-1",
    "topic_id": "g2-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה חסר בסדרה: 15, 20, ___, 30",
    "options": [
      "25",
      "24",
      "26",
      "22"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 5: אחרי 20 בא 25."
  },
  {
    "id": "q-g2-seq-2",
    "topic_id": "g2-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה חסר בסדרה: 24, 20, ___, 12, 8",
    "options": [
      "16",
      "18",
      "14",
      "17"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא -4: אחרי 20 בא 16."
  },
  {
    "id": "q-g2-seq-3",
    "topic_id": "g2-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 247, 257, 267, ___",
    "options": [
      "277",
      "270",
      "367",
      "257"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 10: אחרי 267 בא 277."
  },
  {
    "id": "q-g2-seq-4",
    "topic_id": "g2-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 247, 347, 447, ___",
    "options": [
      "547",
      "457",
      "477",
      "448"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 100: אחרי 447 בא 547."
  },
  {
    "id": "q-g2-seq-5",
    "topic_id": "g2-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מצאו את הטעות בסדרה: 12, 16, 22, 24, 28",
    "options": [
      "22",
      "16",
      "24",
      "28"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הקבוע הוא 4, ולכן אחרי 16 היה צריך לבוא 20 ולא 22."
  },
  {
    "id": "q-g2-seq-6",
    "topic_id": "g2-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה ההפרש הקבוע בסדרה 130, 140, 150, 160?",
    "options": [
      "10",
      "1",
      "100",
      "20"
    ],
    "correct_index": 0,
    "explanation": "כל מספר גדול ב-10 מהקודם לו."
  },
  {
    "id": "q-g2-seq-7",
    "topic_id": "g2-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה הבא בסדרה היורדת: 500, 400, 300, ___",
    "options": [
      "200",
      "250",
      "100",
      "350"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא -100: אחרי 300 בא 200."
  },
  {
    "id": "q-g2-seq-8",
    "topic_id": "g2-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה חסר בסדרה העולה ב-1: 28, ___, 30",
    "options": [
      "29",
      "29.5",
      "27",
      "31"
    ],
    "correct_index": 0,
    "explanation": "בין 28 ל-30 (בהפרש 1) נמצא 29."
  },
  {
    "id": "q-g2-seq-9",
    "topic_id": "g2-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 8, 18, 28, ___",
    "options": [
      "38",
      "30",
      "36",
      "48"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 10: אחרי 28 בא 38."
  },
  {
    "id": "q-g2-seq-10",
    "topic_id": "g2-sequences",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הבא בסדרה: 900, 800, 700, ___",
    "options": [
      "600",
      "650",
      "500",
      "750"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא -100: אחרי 700 בא 600."
  },
  {
    "id": "q-g2-seq-11",
    "topic_id": "g2-sequences",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בסדרה 15, 25, 35, 45, ___ — מהו האיבר החמישי?",
    "options": [
      "55",
      "50",
      "60",
      "45"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הוא 10: אחרי 45 בא 55."
  },
  {
    "id": "q-g2-seq-12",
    "topic_id": "g2-sequences",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מצאו את הטעות בסדרה: 30, 40, 53, 60, 70",
    "options": [
      "53",
      "40",
      "60",
      "70"
    ],
    "correct_index": 0,
    "explanation": "ההפרש הקבוע הוא 10, ולכן אחרי 40 היה צריך לבוא 50 ולא 53."
  },
  {
    "id": "q-g2-addprop-1",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "אם 35+48=83, כמה זה 83-48?",
    "options": [
      "35",
      "48",
      "83",
      "13"
    ],
    "correct_index": 0,
    "explanation": "חיבור וחיסור פעולות הפוכות: 83-48=35."
  },
  {
    "id": "q-g2-addprop-2",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זה 57+0?",
    "options": [
      "57",
      "0",
      "58",
      "570"
    ],
    "correct_index": 0,
    "explanation": "הוספת 0 לא משנה את המספר."
  },
  {
    "id": "q-g2-addprop-3",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זה 63-63?",
    "options": [
      "0",
      "63",
      "1",
      "126"
    ],
    "correct_index": 0,
    "explanation": "ההפרש בין שני מספרים שווים הוא תמיד 0."
  },
  {
    "id": "q-g2-addprop-4",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם 34+18 שווה ל-18+34?",
    "options": [
      "כן",
      "לא",
      "רק לפעמים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "לפי חוק החילוף, אפשר לחבר בכל סדר ולקבל אותה תוצאה."
  },
  {
    "id": "q-g2-addprop-5",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה סכום גדול יותר: 57+11 או 57+4?",
    "options": [
      "57+11",
      "57+4",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מוסיפים יותר ל-57, ולכן 57+11 גדול יותר."
  },
  {
    "id": "q-g2-addprop-6",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם (15+5)+22 שווה ל-15+(5+22)?",
    "options": [
      "כן",
      "לא",
      "רק לפעמים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "לפי חוק הקיבוץ, אפשר לקבץ מחוברים בדרכים שונות ולקבל אותה תוצאה."
  },
  {
    "id": "q-g2-addprop-7",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם 40+25=65, כמה זה 65-25?",
    "options": [
      "40",
      "25",
      "65",
      "15"
    ],
    "correct_index": 0,
    "explanation": "חיבור וחיסור פעולות הפוכות: 65-25=40."
  },
  {
    "id": "q-g2-addprop-8",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה הפרש גדול יותר: 42-13 או 42-15?",
    "options": [
      "42-13",
      "42-15",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מורידים פחות מ-42, ולכן נשאר יותר: 42-13 גדול יותר."
  },
  {
    "id": "q-g2-addprop-9",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה סימן משלים נכון: 45+3 ___ 45-3?",
    "options": [
      "$>$",
      "$<$",
      "$=$",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "45+3=48, 45-3=42, ו-48 גדול מ-42."
  },
  {
    "id": "q-g2-addprop-10",
    "topic_id": "g2-add-sub-properties",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה זוג משלים נכון: 20+___=36+___?",
    "options": [
      "20+20=36+4",
      "20+10=36+5",
      "20+0=36+10",
      "20+16=36+16"
    ],
    "correct_index": 0,
    "explanation": "20+20=40 וגם 36+4=40 — שני האגפים שווים."
  },
  {
    "id": "q-g2-mulprop-1",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זה 7×1?",
    "options": [
      "7",
      "0",
      "8",
      "1"
    ],
    "correct_index": 0,
    "explanation": "כפל ב-1 לא משנה את המספר."
  },
  {
    "id": "q-g2-mulprop-2",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זה 7×0?",
    "options": [
      "0",
      "7",
      "1",
      "70"
    ],
    "correct_index": 0,
    "explanation": "כפל ב-0 נותן תמיד 0."
  },
  {
    "id": "q-g2-mulprop-3",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זה 7:1?",
    "options": [
      "7",
      "0",
      "1",
      "8"
    ],
    "correct_index": 0,
    "explanation": "חלוקה ב-1 לא משנה את המספר."
  },
  {
    "id": "q-g2-mulprop-4",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם אפשר לחלק מספר ב-0?",
    "options": [
      "לא",
      "כן",
      "רק ב-0 עצמו",
      "רק במספרים זוגיים"
    ],
    "correct_index": 0,
    "explanation": "חלוקה ב-0 אינה מוגדרת."
  },
  {
    "id": "q-g2-mulprop-5",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם 3×4 שווה ל-4×3?",
    "options": [
      "כן",
      "לא",
      "רק לפעמים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "לפי חוק החילוף בכפל, אפשר לכפול בכל סדר ולקבל אותה תוצאה."
  },
  {
    "id": "q-g2-mulprop-6",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זה 5×6, וגם 6×5?",
    "options": [
      "30",
      "11",
      "25",
      "35"
    ],
    "correct_index": 0,
    "explanation": "5×6=6×5=30."
  },
  {
    "id": "q-g2-mulprop-7",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זה 3×2×2?",
    "options": [
      "12",
      "7",
      "9",
      "14"
    ],
    "correct_index": 0,
    "explanation": "3×2×2=3×4=12 (או (3×2)×2=6×2=12)."
  },
  {
    "id": "q-g2-mulprop-8",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה זה (3×2)×2?",
    "options": [
      "12",
      "7",
      "10",
      "8"
    ],
    "correct_index": 0,
    "explanation": "(3×2)×2=6×2=12."
  },
  {
    "id": "q-g2-mulprop-9",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה משפט נכון?",
    "options": [
      "8×0=0",
      "8×0=8",
      "8×0=1",
      "8×0=80"
    ],
    "correct_index": 0,
    "explanation": "כל מספר כפול 0 נותן 0."
  },
  {
    "id": "q-g2-mulprop-10",
    "topic_id": "g2-mul-div-properties",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "החוק שאומר ש-a×b=b×a נקרא:",
    "options": [
      "חוק החילוף",
      "חוק הקיבוץ",
      "חוק האפס",
      "חוק ההפרש"
    ],
    "correct_index": 0,
    "explanation": "חוק החילוף אומר שאפשר לכפול בכל סדר."
  },
  {
    "id": "q-g2-tri-1",
    "topic_id": "g2-triangles",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "משולש עם כל הצלעות שוות נקרא:",
    "options": [
      "שווה-צלעות",
      "שווה-שוקיים",
      "ישר-זווית",
      "כללי"
    ],
    "correct_index": 0,
    "explanation": "משולש שכל צלעותיו שוות נקרא שווה-צלעות."
  },
  {
    "id": "q-g2-tri-2",
    "topic_id": "g2-triangles",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "משולש עם שתי צלעות שוות נקרא:",
    "options": [
      "שווה-שוקיים",
      "שווה-צלעות",
      "ישר-זווית",
      "כללי"
    ],
    "correct_index": 0,
    "explanation": "משולש עם שתי צלעות שוות נקרא שווה-שוקיים."
  },
  {
    "id": "q-g2-tri-3",
    "topic_id": "g2-triangles",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שכל צלעותיו שונות אורך נקרא:",
    "options": [
      "כללי (שונה-צלעות)",
      "שווה-צלעות",
      "שווה-שוקיים",
      "ריבועי"
    ],
    "correct_index": 0,
    "explanation": "כשכל הצלעות שונות, המשולש נקרא כללי או שונה-צלעות."
  },
  {
    "id": "q-g2-tri-4",
    "topic_id": "g2-triangles",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך אפשר לבדוק אם שתי צלעות במשולש שוות אורך?",
    "options": [
      "מודדים בסרגל או מקפלים ומדביקים",
      "מסתכלים בלבד",
      "בודקים את הצבע",
      "סופרים קודקודים"
    ],
    "correct_index": 0,
    "explanation": "מדידה בסרגל, או קיפול והדבקה, מאפשרים להשוות אורכי צלעות בוודאות."
  },
  {
    "id": "q-g2-tri-5",
    "topic_id": "g2-triangles",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "גוזרים מלבן לאורך האלכסון. כמה משולשים מתקבלים?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct_index": 0,
    "explanation": "גזירה לאורך האלכסון מפרידה את המלבן לשני משולשים."
  },
  {
    "id": "q-g2-tri-6",
    "topic_id": "g2-triangles",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "למלבן יש 4 קודקודים. לכל אחד מהמשולשים שנוצרים מגזירתו יש:",
    "options": [
      "3 קודקודים",
      "4 קודקודים",
      "2 קודקודים",
      "5 קודקודים"
    ],
    "correct_index": 0,
    "explanation": "לכל משולש יש תמיד 3 קודקודים, גם אם הוא נוצר מגזירת מלבן."
  },
  {
    "id": "q-g2-tri-7",
    "topic_id": "g2-triangles",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם מספר הצלעות נשמר כשגוזרים מלבן (4 צלעות) לשני משולשים?",
    "options": [
      "לא",
      "כן",
      "רק לפעמים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "למלבן 4 צלעות, אך לכל משולש שנוצר יש 3 — מספר הצלעות אינו נשמר."
  },
  {
    "id": "q-g2-tri-8",
    "topic_id": "g2-triangles",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לאיזה סוג משולש יש בוודאות ציר סימטריה?",
    "options": [
      "שווה-צלעות",
      "כללי (שונה-צלעות)",
      "כל משולש",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "משולש שווה-צלעות אפשר לקפל לשני חצאים זהים בכמה דרכים."
  },
  {
    "id": "q-g2-tri-9",
    "topic_id": "g2-triangles",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "טרפז שווה-שוקיים אפשר לפרק למלבן (או מקבילית) ולכמה משולשים?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct_index": 0,
    "explanation": "פירוק טרפז שווה-שוקיים נותן מלבן/מקבילית ושני משולשים ישרי-זווית."
  },
  {
    "id": "q-g2-tri-10",
    "topic_id": "g2-triangles",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מה נשמר כאשר גוזרים מלבן לשני משולשים?",
    "options": [
      "השטח הכולל",
      "מספר הקודקודים",
      "מספר הצלעות",
      "שום דבר לא נשמר"
    ],
    "correct_index": 0,
    "explanation": "השטח הכולל של שני המשולשים שווה לשטח המלבן המקורי, גם אם מספר הצלעות והקודקודים משתנה."
  },
  {
    "id": "q-g2-ra-1",
    "topic_id": "g2-right-angle",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "זווית ישרה שווה בדיוק ל:",
    "options": [
      "90°",
      "45°",
      "180°",
      "60°"
    ],
    "correct_index": 0,
    "explanation": "זווית ישרה היא בדיוק 90°."
  },
  {
    "id": "q-g2-ra-2",
    "topic_id": "g2-right-angle",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זוויות ישרות יש לריבוע?",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correct_index": 0,
    "explanation": "לריבוע יש 4 זוויות ישרות, בכל הקודקודים."
  },
  {
    "id": "q-g2-ra-3",
    "topic_id": "g2-right-angle",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זוויות ישרות יש למלבן?",
    "options": [
      "4",
      "2",
      "3",
      "0"
    ],
    "correct_index": 0,
    "explanation": "למלבן, כמו לריבוע, יש 4 זוויות ישרות."
  },
  {
    "id": "q-g2-ra-4",
    "topic_id": "g2-right-angle",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פינה של דף נייר רגיל היא בדרך כלל:",
    "options": [
      "זווית ישרה",
      "זווית קהה",
      "זווית חדה",
      "לא זווית בכלל"
    ],
    "correct_index": 0,
    "explanation": "דף נייר מלבני, ולכן פינותיו הן זוויות ישרות."
  },
  {
    "id": "q-g2-ra-5",
    "topic_id": "g2-right-angle",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך אפשר לזהות זווית ישרה בלי מד-זווית?",
    "options": [
      "משווים לפינת דף או פתקית",
      "מודדים באורך",
      "סופרים צלעות",
      "בודקים את הצבע"
    ],
    "correct_index": 0,
    "explanation": "השוואה ישירה לחפץ שידוע שיש בו זווית ישרה היא הדרך הפשוטה לזהותה."
  },
  {
    "id": "q-g2-ra-6",
    "topic_id": "g2-right-angle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם למשולש שווה-צלעות יש בהכרח זווית ישרה?",
    "options": [
      "לא בהכרח",
      "כן, תמיד",
      "יש לו 2 זוויות ישרות",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "במשולש שווה-צלעות כל הזוויות שוות זו לזו, ואינן חייבות להיות ישרות."
  },
  {
    "id": "q-g2-ra-7",
    "topic_id": "g2-right-angle",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פנייה \"בזווית ישרה\" במסלול היא פנייה של:",
    "options": [
      "90°",
      "45°",
      "180°",
      "30°"
    ],
    "correct_index": 0,
    "explanation": "פנייה בזווית ישרה היא פנייה של $90°$ — כמו פינה של דף."
  },
  {
    "id": "q-g2-ra-8",
    "topic_id": "g2-right-angle",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לאיזו צורה יש בוודאות זוויות ישרות: ריבוע או משולש שווה-צלעות?",
    "options": [
      "ריבוע",
      "משולש שווה-צלעות",
      "לשתיהן",
      "לאף אחת"
    ],
    "correct_index": 0,
    "explanation": "לריבוע יש תמיד 4 זוויות ישרות; במשולש שווה-צלעות הזוויות אינן ישרות."
  },
  {
    "id": "q-g2-ra-9",
    "topic_id": "g2-right-angle",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה זוויות ישרות יש למשולש ישר-זווית?",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correct_index": 0,
    "explanation": "משולש ישר-זווית מכיל בדיוק זווית ישרה אחת."
  },
  {
    "id": "q-g2-ra-10",
    "topic_id": "g2-right-angle",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מלבן שאורכו 8 ורוחבו 3 — כמה זוויות ישרות יש לו?",
    "options": [
      "4",
      "2",
      "8",
      "3"
    ],
    "correct_index": 0,
    "explanation": "לכל מלבן, ללא קשר לגודלו, יש 4 זוויות ישרות."
  },
  {
    "id": "q-g2-len-1",
    "topic_id": "g2-length-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה סנטימטרים יש במטר אחד?",
    "options": [
      "100",
      "10",
      "1000",
      "50"
    ],
    "correct_index": 0,
    "explanation": "100 ס\"מ שווים למטר אחד."
  },
  {
    "id": "q-g2-len-2",
    "topic_id": "g2-length-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לחפצים קטנים (כמו עיפרון) משתמשים ביחידת מידה:",
    "options": [
      "סנטימטר",
      "מטר",
      "קילומטר",
      "ליטר"
    ],
    "correct_index": 0,
    "explanation": "סנטימטר מתאים למדידת חפצים קטנים."
  },
  {
    "id": "q-g2-len-3",
    "topic_id": "g2-length-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "למרחקים גדולים (כמו אורך הכיתה) משתמשים ביחידת מידה:",
    "options": [
      "מטר",
      "סנטימטר",
      "גרם",
      "שנייה"
    ],
    "correct_index": 0,
    "explanation": "מטר מתאים למדידת מרחקים גדולים יותר."
  },
  {
    "id": "q-g2-len-4",
    "topic_id": "g2-length-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך מסרטטים קטע באורך 6 ס\"מ בעזרת סרגל?",
    "options": [
      "מסמנים מ-0 עד 6",
      "מסמנים מ-6 עד 12",
      "מודדים 60 ס\"מ",
      "לא צריך סרגל"
    ],
    "correct_index": 0,
    "explanation": "מתחילים מנקודת ה-0 ומסמנים עוד נקודה ב-6, ומחברים בקו ישר."
  },
  {
    "id": "q-g2-len-5",
    "topic_id": "g2-length-measure",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קטע לא מסתיים בדיוק על שנתה בסרגל. איזה ביטוי מתאים לתאר את אורכו?",
    "options": [
      "\"קצת יותר מ-\"",
      "מספר מדויק בלבד",
      "אי אפשר למדוד בכלל",
      "0 ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "כשאין התאמה מדויקת, משתמשים בביטויי השוואה כמו \"בערך\" או \"קצת יותר מ-\"."
  },
  {
    "id": "q-g2-len-6",
    "topic_id": "g2-length-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "2 מטר שווים לכמה סנטימטרים?",
    "options": [
      "200",
      "20",
      "2",
      "20000"
    ],
    "correct_index": 0,
    "explanation": "כל מטר שווה 100 ס\"מ, ולכן 2 מטר = 200 ס\"מ."
  },
  {
    "id": "q-g2-len-7",
    "topic_id": "g2-length-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "עיפרון שאורכו 15 ס\"מ — זה יותר או פחות ממטר?",
    "options": [
      "פחות",
      "יותר",
      "בדיוק מטר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מטר שווה 100 ס\"מ, ו-15 ס\"מ הרבה פחות מזה."
  },
  {
    "id": "q-g2-len-8",
    "topic_id": "g2-length-measure",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בתיאור \"העיפרון באורך 12\" חסר משהו חשוב. מה זה?",
    "options": [
      "יחידת המידה",
      "המספר עצמו",
      "שם העיפרון",
      "הצבע"
    ],
    "correct_index": 0,
    "explanation": "חייבים לציין את יחידת המידה (ס\"מ? מטר?) ליד המספר."
  },
  {
    "id": "q-g2-len-9",
    "topic_id": "g2-length-measure",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "את חצר בית הספר נכון למדוד ב:",
    "options": [
      "מטרים",
      "סנטימטרים בלבד",
      "שניות",
      "קילוגרמים"
    ],
    "correct_index": 0,
    "explanation": "מרחק גדול כמו חצר בית ספר נמדד בנוחות במטרים."
  },
  {
    "id": "q-g2-len-10",
    "topic_id": "g2-length-measure",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "350 ס\"מ שווים לכמה מטר וכמה ס\"מ?",
    "options": [
      "3 מטר ו-50 ס\"מ",
      "35 מטר",
      "3 מטר ו-5 ס\"מ",
      "350 מטר"
    ],
    "correct_index": 0,
    "explanation": "300 ס\"מ = 3 מטר, ונשארו עוד 50 ס\"מ."
  },
  {
    "id": "q-g2-bl-1",
    "topic_id": "g2-broken-lines",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "קו שבור מורכב מ:",
    "options": [
      "כמה קטעים ישרים מחוברים",
      "קו עגול אחד",
      "נקודה אחת",
      "משולש בלבד"
    ],
    "correct_index": 0,
    "explanation": "קו שבור בנוי מכמה קטעים ישרים המחוברים בקצוותיהם."
  },
  {
    "id": "q-g2-bl-2",
    "topic_id": "g2-broken-lines",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך מוצאים את אורך הקו השבור כולו?",
    "options": [
      "מחברים את אורכי כל הקטעים",
      "מודדים רק את הקטע הראשון",
      "כופלים את מספר הקטעים ב-2",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "אורך קו שבור הוא סכום אורכי כל הקטעים המרכיבים אותו."
  },
  {
    "id": "q-g2-bl-3",
    "topic_id": "g2-broken-lines",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קו שבור מורכב מקטעים באורך 3, 5 ו-4. מה האורך הכולל?",
    "options": [
      "12",
      "8",
      "15",
      "9"
    ],
    "correct_index": 0,
    "explanation": "3+5+4=12."
  },
  {
    "id": "q-g2-bl-4",
    "topic_id": "g2-broken-lines",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קו שבור מורכב מקטעים באורך 2, 6, 3 ו-4. מה האורך הכולל?",
    "options": [
      "15",
      "12",
      "20",
      "10"
    ],
    "correct_index": 0,
    "explanation": "2+6+3+4=15."
  },
  {
    "id": "q-g2-bl-5",
    "topic_id": "g2-broken-lines",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קו שבור שהקצה האחרון שלו חוזר לנקודת ההתחלה נקרא:",
    "options": [
      "קו שבור סגור",
      "קו ישר",
      "קו עגול",
      "קו פתוח בלבד"
    ],
    "correct_index": 0,
    "explanation": "קו שסוגר חזרה לנקודת ההתחלה נקרא קו שבור סגור."
  },
  {
    "id": "q-g2-bl-6",
    "topic_id": "g2-broken-lines",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "קו שבור סגור מתאר למעשה:",
    "options": [
      "את הצלעות של מצולע",
      "רק קטע אחד",
      "עיגול",
      "נקודה בודדת"
    ],
    "correct_index": 0,
    "explanation": "קו שבור סגור הוא בדיוק הגבול (הצלעות) של מצולע."
  },
  {
    "id": "q-g2-bl-7",
    "topic_id": "g2-broken-lines",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "קו שבור בנוי מ-5 קטעים שווים, כל אחד באורך 4 ס\"מ. מה האורך הכולל?",
    "options": [
      "20",
      "9",
      "45",
      "16"
    ],
    "correct_index": 0,
    "explanation": "5×4=20."
  },
  {
    "id": "q-g2-bl-8",
    "topic_id": "g2-broken-lines",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "קו שבור שאורכו הכולל 20 ס\"מ, מורכב מ-4 קטעים שווים. מה אורך כל קטע?",
    "options": [
      "5",
      "4",
      "16",
      "80"
    ],
    "correct_index": 0,
    "explanation": "20÷4=5 ס\"מ לכל קטע."
  },
  {
    "id": "q-g2-bl-9",
    "topic_id": "g2-broken-lines",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קו שבור מורכב מקטעים 7, 3, 8 ו-2. מה האורך הכולל?",
    "options": [
      "20",
      "18",
      "22",
      "16"
    ],
    "correct_index": 0,
    "explanation": "7+3+8+2=20."
  },
  {
    "id": "q-g2-bl-10",
    "topic_id": "g2-broken-lines",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "קו שבור סגור מתאר משולש שצלעותיו 5, 6 ו-7. מה ההיקף של המשולש?",
    "options": [
      "18",
      "17",
      "19",
      "16"
    ],
    "correct_index": 0,
    "explanation": "5+6+7=18."
  },
  {
    "id": "q-g2-per-1",
    "topic_id": "g2-perimeter",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "היקף של מצולע הוא:",
    "options": [
      "סכום כל הצלעות",
      "כמה משבצות בפנים",
      "מספר הקודקודים",
      "מספר הצלעות"
    ],
    "correct_index": 0,
    "explanation": "היקף מוגדר כסכום כל אורכי הצלעות."
  },
  {
    "id": "q-g2-per-2",
    "topic_id": "g2-perimeter",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מלבן עם צלעות 6, 3, 6, 3. מה ההיקף?",
    "options": [
      "18",
      "9",
      "36",
      "12"
    ],
    "correct_index": 0,
    "explanation": "6+3+6+3=18."
  },
  {
    "id": "q-g2-per-3",
    "topic_id": "g2-perimeter",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ריבוע בצלע 5. מה ההיקף?",
    "options": [
      "20",
      "25",
      "10",
      "5"
    ],
    "correct_index": 0,
    "explanation": "5×4=20."
  },
  {
    "id": "q-g2-per-4",
    "topic_id": "g2-perimeter",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ריבוע בצלע 7. מה ההיקף?",
    "options": [
      "28",
      "49",
      "14",
      "21"
    ],
    "correct_index": 0,
    "explanation": "7×4=28."
  },
  {
    "id": "q-g2-per-5",
    "topic_id": "g2-perimeter",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שווה-צלעות בצלע 4. מה ההיקף?",
    "options": [
      "12",
      "8",
      "16",
      "4"
    ],
    "correct_index": 0,
    "explanation": "4×3=12 (שלוש צלעות שוות)."
  },
  {
    "id": "q-g2-per-6",
    "topic_id": "g2-perimeter",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מלבן באורך 10 וברוחב 4. מה ההיקף?",
    "options": [
      "28",
      "14",
      "40",
      "24"
    ],
    "correct_index": 0,
    "explanation": "10+4+10+4=28."
  },
  {
    "id": "q-g2-per-7",
    "topic_id": "g2-perimeter",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איך מחשבים היקף של מצולע משוכלל (כל הצלעות שוות)?",
    "options": [
      "אורך צלע × מספר צלעות",
      "אורך צלע + מספר צלעות",
      "אורך צלע בלבד",
      "מספר צלעות בלבד"
    ],
    "correct_index": 0,
    "explanation": "במצולע משוכלל, ההיקף שווה לאורך צלע כפול מספר הצלעות."
  },
  {
    "id": "q-g2-per-8",
    "topic_id": "g2-perimeter",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מחומש משוכלל בצלע 6. מה ההיקף?",
    "options": [
      "30",
      "25",
      "36",
      "11"
    ],
    "correct_index": 0,
    "explanation": "6×5=30 (חמש צלעות שוות)."
  },
  {
    "id": "q-g2-per-9",
    "topic_id": "g2-perimeter",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מלבן שהיקפו 20 ואורכו 7. מה רוחבו?",
    "options": [
      "3",
      "6",
      "13",
      "10"
    ],
    "correct_index": 0,
    "explanation": "20=2×(7+רוחב), ולכן 10=7+רוחב, ורוחב=3."
  },
  {
    "id": "q-g2-per-10",
    "topic_id": "g2-perimeter",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "ריבוע שהיקפו 24. מה אורך כל צלע?",
    "options": [
      "6",
      "12",
      "4",
      "8"
    ],
    "correct_index": 0,
    "explanation": "24÷4=6."
  },
  {
    "id": "q-g2-sol-1",
    "topic_id": "g2-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה פאות יש לקובייה?",
    "options": [
      "6",
      "8",
      "12",
      "4"
    ],
    "correct_index": 0,
    "explanation": "לקובייה יש 6 פאות מרובעות."
  },
  {
    "id": "q-g2-sol-2",
    "topic_id": "g2-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה קודקודים יש לקובייה?",
    "options": [
      "8",
      "6",
      "12",
      "4"
    ],
    "correct_index": 0,
    "explanation": "לקובייה יש 8 קודקודים."
  },
  {
    "id": "q-g2-sol-3",
    "topic_id": "g2-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה קודקודים חדים יש לכדור?",
    "options": [
      "אין",
      "1",
      "2",
      "8"
    ],
    "correct_index": 0,
    "explanation": "לכדור אין קודקודים חדים כלל."
  },
  {
    "id": "q-g2-sol-4",
    "topic_id": "g2-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה פאות יש לתיבה?",
    "options": [
      "6",
      "4",
      "8",
      "10"
    ],
    "correct_index": 0,
    "explanation": "לתיבה, כמו לקובייה, יש 6 פאות."
  },
  {
    "id": "q-g2-sol-5",
    "topic_id": "g2-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פאה בגוף תלת-ממדי היא:",
    "options": [
      "משטח שטוח",
      "נקודה",
      "קו",
      "צבע"
    ],
    "correct_index": 0,
    "explanation": "פאה היא המשטח השטוח החיצוני של הגוף."
  },
  {
    "id": "q-g2-sol-6",
    "topic_id": "g2-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מקצוע בגוף תלת-ממדי הוא:",
    "options": [
      "קו שבו נפגשות שתי פאות",
      "נקודת מפגש של כמה קווים",
      "משטח שטוח",
      "פינה בודדת"
    ],
    "correct_index": 0,
    "explanation": "מקצוע הוא הקו המשותף לשתי פאות סמוכות."
  },
  {
    "id": "q-g2-sol-7",
    "topic_id": "g2-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מקצועות יש לקובייה?",
    "options": [
      "12",
      "6",
      "8",
      "10"
    ],
    "correct_index": 0,
    "explanation": "לקובייה יש 12 מקצועות."
  },
  {
    "id": "q-g2-sol-8",
    "topic_id": "g2-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם לגליל יש פאות עגולות?",
    "options": [
      "כן, שני בסיסים עגולים",
      "לא, אין לו פאות בכלל",
      "יש לו פאה עגולה אחת בלבד",
      "יש לו 6 פאות עגולות"
    ],
    "correct_index": 0,
    "explanation": "לגליל שני בסיסים עגולים ומעטפת מעוגלת."
  },
  {
    "id": "q-g2-sol-9",
    "topic_id": "g2-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לפירמידה עם בסיס ריבוע, כמה פאות יש בסך הכול?",
    "options": [
      "5",
      "4",
      "6",
      "8"
    ],
    "correct_index": 0,
    "explanation": "בסיס ריבוע אחד + 4 פאות צדדיות משולשות = 5 פאות."
  },
  {
    "id": "q-g2-sol-10",
    "topic_id": "g2-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה גוף אין לו פאות שטוחות בכלל?",
    "options": [
      "כדור",
      "קובייה",
      "תיבה",
      "מנסרה"
    ],
    "correct_index": 0,
    "explanation": "כדור מורכב כולו ממשטח מעוגל, בלי אף פאה שטוחה."
  },
  {
    "id": "q-g2-vol-1",
    "topic_id": "g2-volume-compare",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "נפח מתאר:",
    "options": [
      "כמה מקום גוף תופס",
      "כמה כבד הגוף",
      "כמה ארוך הגוף",
      "כמה צלעות יש לגוף"
    ],
    "correct_index": 0,
    "explanation": "נפח מתאר את כמות המקום שהגוף תופס, או כמה נכנס בתוכו."
  },
  {
    "id": "q-g2-vol-2",
    "topic_id": "g2-volume-compare",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "השוואה ישירה של נפחים אפשרית כאשר:",
    "options": [
      "אפשר להכניס גוף אחד לתוך השני",
      "הגופים באותו צבע",
      "הגופים באותו משקל",
      "לעולם אי אפשר"
    ],
    "correct_index": 0,
    "explanation": "אם אפשר להכניס גוף אחד לשני, רואים ישירות מי גדול יותר."
  },
  {
    "id": "q-g2-vol-3",
    "topic_id": "g2-volume-compare",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה זה \"מתווך\" בהשוואת נפחים?",
    "options": [
      "חומר כמו מים או חול שעוזר להשוות",
      "כלי מדידה מיוחד עם מספרים",
      "גוף שלישי גדול מהשניים",
      "צבע מיוחד"
    ],
    "correct_index": 0,
    "explanation": "מתווך הוא חומר (מים, חול) שממלאים בו כל כלי ומשווים כמויות."
  },
  {
    "id": "q-g2-vol-4",
    "topic_id": "g2-volume-compare",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך יודעים איזה כלי גדול יותר בעזרת מים?",
    "options": [
      "הכלי שמחזיק יותר מים גדול יותר",
      "הכלי הכבד יותר גדול יותר",
      "הכלי הצבעוני יותר גדול יותר",
      "אי אפשר לדעת בעזרת מים"
    ],
    "correct_index": 0,
    "explanation": "אם ממלאים מים בכלי, הכלי שמכיל יותר מים הוא בעל הנפח הגדול יותר."
  },
  {
    "id": "q-g2-vol-5",
    "topic_id": "g2-volume-compare",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כלי א' מכיל 5 כוסות מים, כלי ב' מכיל 8 כוסות. מי גדול יותר?",
    "options": [
      "כלי ב'",
      "כלי א'",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כלי ב' מכיל יותר מים, ולכן נפחו גדול יותר."
  },
  {
    "id": "q-g2-vol-6",
    "topic_id": "g2-volume-compare",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "קופסה אחת נכנסת בשלמותה בתוך קופסה אחרת. מי גדולה יותר?",
    "options": [
      "הקופסה החיצונית",
      "הקופסה הפנימית",
      "שוות בגודלן",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "אם קופסה אחת נכנסת בתוך השנייה, החיצונית היא בעלת הנפח הגדול יותר."
  },
  {
    "id": "q-g2-vol-7",
    "topic_id": "g2-volume-compare",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שתי קופסאות בצורות שונות לגמרי — איך משווים את הנפח שלהן?",
    "options": [
      "משתמשים במתווך כמו חול או מים",
      "בודקים רק את הגובה",
      "בודקים רק את הצבע",
      "אי אפשר להשוות בכלל"
    ],
    "correct_index": 0,
    "explanation": "כשההשוואה הישירה קשה, ממלאים בחומר מתווך ומשווים כמויות."
  },
  {
    "id": "q-g2-vol-8",
    "topic_id": "g2-volume-compare",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אם כלי א' מלא יותר חול מכלי ב' (באמצעות אותו מתווך), מה נכון?",
    "options": [
      "לכלי א' יש נפח גדול יותר",
      "לכלי ב' יש נפח גדול יותר",
      "לשניהם אותו נפח",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כמות חול גדולה יותר בכלי מעידה על נפח גדול יותר."
  },
  {
    "id": "q-g2-vol-9",
    "topic_id": "g2-volume-compare",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שני כלים שונים בצורתם מכילים בדיוק את אותה כמות מים. מה ניתן לומר עליהם?",
    "options": [
      "יש להם אותו נפח",
      "הם באותה צורה",
      "הם באותו משקל",
      "הם עשויים מאותו חומר"
    ],
    "correct_index": 0,
    "explanation": "אם הם מכילים אותה כמות בדיוק, נפחם שווה — גם אם צורתם שונה."
  },
  {
    "id": "q-g2-vol-10",
    "topic_id": "g2-volume-compare",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מה נכון להגיד על השוואת נפחים בכיתה ב'?",
    "options": [
      "אפשר להשוות נפחים גם בלי לדעת נוסחה",
      "חובה לדעת נוסחת נפח כדי להשוות",
      "אי אפשר להשוות נפחים בשום דרך",
      "משווים נפחים רק לפי משקל"
    ],
    "correct_index": 0,
    "explanation": "השוואה ישירה או באמצעות מתווך אינה דורשת נוסחה כלל."
  },
  {
    "id": "q-g2-cube-1",
    "topic_id": "g2-cube-building",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "תיבה עם שכבה של 5 קוביות ו-2 שכבות. כמה קוביות בסך הכול?",
    "options": [
      "10",
      "7",
      "5",
      "25"
    ],
    "correct_index": 0,
    "explanation": "5×2=10."
  },
  {
    "id": "q-g2-cube-2",
    "topic_id": "g2-cube-building",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "תיבה עם שכבה של 3 קוביות ו-3 שכבות. כמה קוביות בסך הכול?",
    "options": [
      "9",
      "6",
      "3",
      "12"
    ],
    "correct_index": 0,
    "explanation": "3×3=9."
  },
  {
    "id": "q-g2-cube-3",
    "topic_id": "g2-cube-building",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "תיבה עם שכבה של 6 קוביות ו-4 שכבות. כמה קוביות בסך הכול?",
    "options": [
      "24",
      "10",
      "20",
      "18"
    ],
    "correct_index": 0,
    "explanation": "6×4=24."
  },
  {
    "id": "q-g2-cube-4",
    "topic_id": "g2-cube-building",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "שכבה מסודרת ב-2 שורות של 3 קוביות כל אחת. כמה קוביות בשכבה?",
    "options": [
      "6",
      "5",
      "2",
      "3"
    ],
    "correct_index": 0,
    "explanation": "2×3=6."
  },
  {
    "id": "q-g2-cube-5",
    "topic_id": "g2-cube-building",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "תיבה עם שכבה של 4 קוביות ו-5 שכבות. כמה קוביות בסך הכול?",
    "options": [
      "20",
      "9",
      "24",
      "16"
    ],
    "correct_index": 0,
    "explanation": "4×5=20."
  },
  {
    "id": "q-g2-cube-6",
    "topic_id": "g2-cube-building",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בתיבה יש 30 קוביות בסך הכול, ב-5 שכבות. כמה קוביות בכל שכבה?",
    "options": [
      "6",
      "5",
      "25",
      "35"
    ],
    "correct_index": 0,
    "explanation": "30÷5=6."
  },
  {
    "id": "q-g2-cube-7",
    "topic_id": "g2-cube-building",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בתיבה יש 24 קוביות, ובכל שכבה 8 קוביות. כמה שכבות יש?",
    "options": [
      "3",
      "4",
      "2",
      "16"
    ],
    "correct_index": 0,
    "explanation": "24÷8=3."
  },
  {
    "id": "q-g2-cube-8",
    "topic_id": "g2-cube-building",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שכבה מסודרת ב-3 שורות של 4 קוביות, ויש 2 שכבות. כמה קוביות בסך הכול?",
    "options": [
      "24",
      "12",
      "20",
      "14"
    ],
    "correct_index": 0,
    "explanation": "שכבה אחת: 3×4=12. סה\"כ: 12×2=24."
  },
  {
    "id": "q-g2-cube-9",
    "topic_id": "g2-cube-building",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה הדרך הנוחה לחשב מספר קוביות בתיבה, בלי לספור כל קובייה בנפרד?",
    "options": [
      "כופלים קוביות בשכבה במספר שכבות",
      "מחברים את כל הצלעות",
      "מודדים בסרגל",
      "משתמשים בנוסחת שטח"
    ],
    "correct_index": 0,
    "explanation": "כפל מספר הקוביות בשכבה במספר השכבות נותן את הסכום הכולל."
  },
  {
    "id": "q-g2-cube-10",
    "topic_id": "g2-cube-building",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שכבה מסודרת ב-5 שורות של 2 קוביות, ויש 3 שכבות. כמה קוביות בסך הכול?",
    "options": [
      "30",
      "10",
      "15",
      "6"
    ],
    "correct_index": 0,
    "explanation": "שכבה אחת: 5×2=10. סה\"כ: 10×3=30."
  },
  {
    "id": "q-g2-clock-1",
    "topic_id": "g2-clock",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "המחוג הארוך מצביע על 6. כמה זמן עבר מהשעה העגולה?",
    "options": [
      "חצי שעה",
      "רבע שעה",
      "שעה שלמה",
      "עשר דקות"
    ],
    "correct_index": 0,
    "explanation": "כשהמחוג הארוך על 6, עברה בדיוק חצי מעגל — חצי שעה."
  },
  {
    "id": "q-g2-clock-2",
    "topic_id": "g2-clock",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך כותבים \"שלוש וחצי\" בשעון דיגיטלי?",
    "options": [
      "3:30",
      "3:03",
      "30:3",
      "3:60"
    ],
    "correct_index": 0,
    "explanation": "שלוש וחצי נכתבת 3:30."
  },
  {
    "id": "q-g2-clock-3",
    "topic_id": "g2-clock",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המחוג הקצר בין 5 ל-6, והמחוג הארוך על 6. מה השעה?",
    "options": [
      "5:30",
      "6:30",
      "5:06",
      "6:05"
    ],
    "correct_index": 0,
    "explanation": "המחוג הקצר בין 5 ל-6 והארוך על 6 מציינים 5:30."
  },
  {
    "id": "q-g2-clock-4",
    "topic_id": "g2-clock",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "שעון דיגיטלי מראה 7:30. איך אומרים את זה במילים?",
    "options": [
      "שבע וחצי",
      "שמונה וחצי",
      "שלוש וחצי",
      "שבע ורבע"
    ],
    "correct_index": 0,
    "explanation": "7:30 זו השעה \"שבע וחצי\"."
  },
  {
    "id": "q-g2-clock-5",
    "topic_id": "g2-clock",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פעילות מתחילה ב-9:00 ונמשכת חצי שעה. מתי היא מסתיימת?",
    "options": [
      "9:30",
      "9:15",
      "10:00",
      "8:30"
    ],
    "correct_index": 0,
    "explanation": "9:00 ועוד חצי שעה שווה ל-9:30."
  },
  {
    "id": "q-g2-clock-6",
    "topic_id": "g2-clock",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פעילות מתחילה ב-10:00 ונמשכת שעתיים. מתי היא מסתיימת?",
    "options": [
      "12:00",
      "11:00",
      "10:02",
      "2:00"
    ],
    "correct_index": 0,
    "explanation": "10+2=12, כלומר הפעילות מסתיימת ב-12:00."
  },
  {
    "id": "q-g2-clock-7",
    "topic_id": "g2-clock",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פעילות מתחילה ב-11:00 ונמשכת 3 שעות (חוצה את השעה 12:00). מתי היא מסתיימת?",
    "options": [
      "2:00",
      "3:00",
      "12:00",
      "1:00"
    ],
    "correct_index": 0,
    "explanation": "11:00 ועוד 3 שעות: 12:00, 1:00, 2:00 — מסתיימת ב-2:00."
  },
  {
    "id": "q-g2-clock-8",
    "topic_id": "g2-clock",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהשעה 10 בבוקר עד השעה 4 אחר הצוהריים, כמה שעות עברו?",
    "options": [
      "6",
      "4",
      "10",
      "14"
    ],
    "correct_index": 0,
    "explanation": "מ-10 עד 12 הן שעתיים, ומ-12 עד 4 הן עוד 4 שעות — סה\"כ 6."
  },
  {
    "id": "q-g2-clock-9",
    "topic_id": "g2-clock",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פעילות מתחילה ב-11:30 ונמשכת שעה. מתי היא מסתיימת?",
    "options": [
      "12:30",
      "12:00",
      "1:30",
      "11:00"
    ],
    "correct_index": 0,
    "explanation": "11:30 ועוד שעה שווה ל-12:30."
  },
  {
    "id": "q-g2-clock-10",
    "topic_id": "g2-clock",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "סרט מתחיל ב-11:00 בבוקר ומסתיים ב-1:00 אחר הצוהריים. כמה שעות נמשך הסרט?",
    "options": [
      "2",
      "1",
      "3",
      "12"
    ],
    "correct_index": 0,
    "explanation": "מ-11:00 עד 12:00 שעה אחת, ומ-12:00 עד 1:00 עוד שעה — סה\"כ 2 שעות."
  },
  {
    "id": "q-g3-cnt-1",
    "topic_id": "g3-counting-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המספר הבא בספירה בקפיצות של $10$: $120,130,140,\\_\\_$?",
    "options": [
      "$150$",
      "$160$",
      "$145$",
      "$135$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה של $10$: $140+10=150$."
  },
  {
    "id": "q-g3-cnt-2",
    "topic_id": "g3-counting-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המספר הבא: $300,400,500,\\_\\_$ (קפיצות של $100$)?",
    "options": [
      "$600$",
      "$550$",
      "$700$",
      "$650$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה של $100$: $500+100=600$."
  },
  {
    "id": "q-g3-cnt-3",
    "topic_id": "g3-counting-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $50$ החל מ-$50$: $50,100,150,\\_\\_$?",
    "options": [
      "$200$",
      "$250$",
      "$180$",
      "$220$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה של $50$: $150+50=200$."
  },
  {
    "id": "q-g3-cnt-4",
    "topic_id": "g3-counting-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $200$: $200,400,600,\\_\\_$?",
    "options": [
      "$800$",
      "$700$",
      "$900$",
      "$1{,}000$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה של $200$: $600+200=800$."
  },
  {
    "id": "q-g3-cnt-5",
    "topic_id": "g3-counting-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $25$: $25,50,75,\\_\\_$?",
    "options": [
      "$100$",
      "$90$",
      "$110$",
      "$125$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה של $25$: $75+25=100$."
  },
  {
    "id": "q-g3-cnt-6",
    "topic_id": "g3-counting-10000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $10$ החל מ-$138$: $138,148,158,\\_\\_$?",
    "options": [
      "$168$",
      "$178$",
      "$148$",
      "$160$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות ($8$) נשארת קבועה: $158+10=168$."
  },
  {
    "id": "q-g3-cnt-7",
    "topic_id": "g3-counting-10000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $10$ החל מ-$247$: מה יבוא אחרי $267$?",
    "options": [
      "$277$",
      "$270$",
      "$278$",
      "$257$"
    ],
    "correct_index": 0,
    "explanation": "$267+10=277$, ספרת היחידות ($7$) נשארת קבועה."
  },
  {
    "id": "q-g3-cnt-8",
    "topic_id": "g3-counting-10000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סופרים לאחור בקפיצות של $50$: $500,450,400,\\_\\_$?",
    "options": [
      "$350$",
      "$300$",
      "$375$",
      "$325$"
    ],
    "correct_index": 0,
    "explanation": "$400-50=350$."
  },
  {
    "id": "q-g3-cnt-9",
    "topic_id": "g3-counting-10000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $500$ החל מ-$500$: $500,1{,}000,1{,}500,\\_\\_$?",
    "options": [
      "$2{,}000$",
      "$2{,}500$",
      "$1{,}800$",
      "$1{,}900$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}500+500=2{,}000$."
  },
  {
    "id": "q-g3-cnt-10",
    "topic_id": "g3-counting-10000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בסדרת ספירה בקפיצות של $20$ החל מ-$14$: $14,34,54,\\_\\_$?",
    "options": [
      "$74$",
      "$64$",
      "$84$",
      "$70$"
    ],
    "correct_index": 0,
    "explanation": "$54+20=74$."
  },
  {
    "id": "q-g3-cnt-11",
    "topic_id": "g3-counting-10000",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "סופרים בקפיצות של $200$ לאחור החל מ-$1{,}000$: $1{,}000,800,600,\\_\\_$?",
    "options": [
      "$400$",
      "$500$",
      "$300$",
      "$450$"
    ],
    "correct_index": 0,
    "explanation": "$600-200=400$."
  },
  {
    "id": "q-g3-gem-1",
    "topic_id": "g3-gematria",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הערך המספרי של האות א'?",
    "options": [
      "$1$",
      "$10$",
      "$0$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "א' היא האות הראשונה, ערכה $1$."
  },
  {
    "id": "q-g3-gem-2",
    "topic_id": "g3-gematria",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הערך המספרי של האות י'?",
    "options": [
      "$10$",
      "$9$",
      "$1$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "האותיות א'-י' מייצגות $1$ עד $10$."
  },
  {
    "id": "q-g3-gem-3",
    "topic_id": "g3-gematria",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה הערך המספרי של האות כ'?",
    "options": [
      "$20$",
      "$11$",
      "$2$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "האותיות כ'-צ' מייצגות עשרות: כ'$=20$."
  },
  {
    "id": "q-g3-gem-4",
    "topic_id": "g3-gematria",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה הערך המספרי של האות ק'?",
    "options": [
      "$100$",
      "$19$",
      "$10$",
      "$200$"
    ],
    "correct_index": 0,
    "explanation": "האותיות ק'-ת' מייצגות מאות: ק'$=100$."
  },
  {
    "id": "q-g3-gem-5",
    "topic_id": "g3-gematria",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהי הגימטריה של המילה \"אב\" (א$=1$, ב$=2$)?",
    "options": [
      "$3$",
      "$12$",
      "$21$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "$1+2=3$."
  },
  {
    "id": "q-g3-gem-6",
    "topic_id": "g3-gematria",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי הגימטריה של המילה \"טוב\" (ט$=9$, ו$=6$, ב$=2$)?",
    "options": [
      "$17$",
      "$71$",
      "$20$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "$9+6+2=17$."
  },
  {
    "id": "q-g3-gem-7",
    "topic_id": "g3-gematria",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי הגימטריה של המילה \"חי\" (ח$=8$, י$=10$)?",
    "options": [
      "$18$",
      "$80$",
      "$810$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "$8+10=18$."
  },
  {
    "id": "q-g3-gem-8",
    "topic_id": "g3-gematria",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזו מהמילים \"בג\" ו-\"גב\" (ב$=2$, ג$=3$) יש לה גימטריה גדולה יותר?",
    "options": [
      "שתיהן שוות ($5$)",
      "\"בג\" גדולה יותר",
      "\"גב\" גדולה יותר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "בגימטריה סדר האותיות לא משנה — $2+3=5$ בשני המקרים."
  },
  {
    "id": "q-g3-gem-9",
    "topic_id": "g3-gematria",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהי הגימטריה של המילה \"שלום\" (ש$=300$, ל$=30$, ו$=6$, ם$=40$)?",
    "options": [
      "$376$",
      "$370$",
      "$336$",
      "$406$"
    ],
    "correct_index": 0,
    "explanation": "$300+30+6+40=376$."
  },
  {
    "id": "q-g3-gem-10",
    "topic_id": "g3-gematria",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במערכת הגימטריה, בשונה מהמבנה העשרוני של המספרים —",
    "options": [
      "אין משמעות למקום האות במילה",
      "כל אות שווה תמיד $1$",
      "אין אותיות שמייצגות מעל $10$",
      "סדר האותיות קובע את הכול"
    ],
    "correct_index": 0,
    "explanation": "בגימטריה סופרים רק את סכום הערכים, בלי קשר למקום האות במילה."
  },
  {
    "id": "q-g3-gem-11",
    "topic_id": "g3-gematria",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מילה בת שתי אותיות שהגימטריה שלה היא $23$. איזה זוג ערכי אותיות מתאים?",
    "options": [
      "$20+3$",
      "$10+10$",
      "$15+8$",
      "$1+22$"
    ],
    "correct_index": 0,
    "explanation": "כ'$=20$ וג'$=3$: $20+3=23$. שאר האפשרויות אינן ערכי אותיות תקינים או לא מסתכמות ל-$23$."
  },
  {
    "id": "q-g3-seq-1",
    "topic_id": "g3-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המספר הבא בסדרה: $5,15,25,35,\\_\\_$?",
    "options": [
      "$45$",
      "$40$",
      "$50$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה קבועה של $10$."
  },
  {
    "id": "q-g3-seq-2",
    "topic_id": "g3-sequences",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המספר הבא: $100,200,300,\\_\\_$?",
    "options": [
      "$400$",
      "$350$",
      "$500$",
      "$450$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה קבועה של $100$."
  },
  {
    "id": "q-g3-seq-3",
    "topic_id": "g3-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה המספר הבא בסדרה היורדת: $900,800,700,\\_\\_$?",
    "options": [
      "$600$",
      "$650$",
      "$500$",
      "$750$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה יורדת קבועה של $100$."
  },
  {
    "id": "q-g3-seq-4",
    "topic_id": "g3-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה המספר הבא: $50,200,350,\\_\\_$ (קפיצה של $150$)?",
    "options": [
      "$500$",
      "$450$",
      "$400$",
      "$550$"
    ],
    "correct_index": 0,
    "explanation": "$350+150=500$."
  },
  {
    "id": "q-g3-seq-5",
    "topic_id": "g3-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה המספר הבא בסדרה: $2{,}000,3{,}000,4{,}000,\\_\\_$?",
    "options": [
      "$5{,}000$",
      "$4{,}500$",
      "$6{,}000$",
      "$5{,}500$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה קבועה של $1{,}000$."
  },
  {
    "id": "q-g3-seq-6",
    "topic_id": "g3-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בסדרה המעורבת $1,3,2,4,3,5,\\_\\_,\\_\\_$ מה שני האיברים הבאים?",
    "options": [
      "$4,6$",
      "$5,7$",
      "$4,5$",
      "$3,4$"
    ],
    "correct_index": 0,
    "explanation": "המקומות האי-זוגיים $1,2,3,\\_$ עולים ב-$1$ (הבא: $4$), המקומות הזוגיים $3,4,5,\\_$ עולים ב-$1$ (הבא: $6$)."
  },
  {
    "id": "q-g3-seq-7",
    "topic_id": "g3-sequences",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בסדרה $10,20,31,40,50$ יש טעות. מה המספר הנכון במקום $31$?",
    "options": [
      "$30$",
      "$32$",
      "$29$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "הקפיצה בסדרה היא $10$, ולכן אחרי $20$ צריך לבוא $30$."
  },
  {
    "id": "q-g3-seq-8",
    "topic_id": "g3-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בסדרה $7,14,21,28,\\_\\_$ מה האיבר הבא?",
    "options": [
      "$35$",
      "$32$",
      "$30$",
      "$42$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה קבועה של $7$: $28+7=35$."
  },
  {
    "id": "q-g3-seq-9",
    "topic_id": "g3-sequences",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בסדרה המעורבת $2,10,4,12,6,14,\\_\\_,\\_\\_$ מה שני האיברים הבאים?",
    "options": [
      "$8,16$",
      "$10,18$",
      "$8,18$",
      "$6,16$"
    ],
    "correct_index": 0,
    "explanation": "תת-הסדרה הראשונה $2,4,6,\\_$ עולה ב-$2$ (הבא: $8$), תת-הסדרה השנייה $10,12,14,\\_$ עולה ב-$2$ (הבא: $16$)."
  },
  {
    "id": "q-g3-seq-10",
    "topic_id": "g3-sequences",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בסדרה $1{,}000,900,800,\\_\\_,600$ מה חסר?",
    "options": [
      "$700$",
      "$750$",
      "$650$",
      "$800$"
    ],
    "correct_index": 0,
    "explanation": "קפיצה יורדת קבועה של $100$: $800-100=700$."
  },
  {
    "id": "q-g3-seq-11",
    "topic_id": "g3-sequences",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בסדרה $3,9,2,8,1,7,\\_\\_,\\_\\_$ מה שני האיברים הבאים?",
    "options": [
      "$0,6$",
      "$1,6$",
      "$0,5$",
      "$2,6$"
    ],
    "correct_index": 0,
    "explanation": "תת-הסדרה הראשונה $3,2,1,\\_$ יורדת ב-$1$ (הבא: $0$), תת-הסדרה השנייה $9,8,7,\\_$ יורדת ב-$1$ (הבא: $6$)."
  },
  {
    "id": "q-g3-div-1",
    "topic_id": "g3-divisibility",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם $348$ מתחלק ב-$2$?",
    "options": [
      "כן, כי היחידות היא $8$ (זוגית)",
      "לא",
      "רק ב-$5$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $8$ זוגית, לכן המספר מתחלק ב-$2$."
  },
  {
    "id": "q-g3-div-2",
    "topic_id": "g3-divisibility",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם $735$ מתחלק ב-$5$?",
    "options": [
      "כן, כי היחידות היא $5$",
      "לא",
      "רק ב-$10$",
      "רק ב-$2$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $5$, לכן המספר מתחלק ב-$5$."
  },
  {
    "id": "q-g3-div-3",
    "topic_id": "g3-divisibility",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם $920$ מתחלק ב-$10$?",
    "options": [
      "כן, כי היחידות היא $0$",
      "לא",
      "רק ב-$5$",
      "רק ב-$2$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $0$, לכן המספר מתחלק ב-$10$."
  },
  {
    "id": "q-g3-div-4",
    "topic_id": "g3-divisibility",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק ב-$2$?",
    "options": [
      "$246$",
      "$247$",
      "$253$",
      "$361$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $6$ זוגית."
  },
  {
    "id": "q-g3-div-5",
    "topic_id": "g3-divisibility",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק ב-$5$?",
    "options": [
      "$615$",
      "$616$",
      "$617$",
      "$618$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $5$."
  },
  {
    "id": "q-g3-div-6",
    "topic_id": "g3-divisibility",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק גם ב-$2$ וגם ב-$5$ (ולכן גם ב-$10$)?",
    "options": [
      "$430$",
      "$435$",
      "$432$",
      "$431$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $0$ — מתחלק ב-$2$, ב-$5$ וב-$10$."
  },
  {
    "id": "q-g3-div-7",
    "topic_id": "g3-divisibility",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מספר שספרת היחידות שלו היא $4$ — מתחלק ב:",
    "options": [
      "$2$ בלבד",
      "$5$ בלבד",
      "$10$ בלבד",
      "גם $2$ וגם $5$"
    ],
    "correct_index": 0,
    "explanation": "$4$ זוגית אך אינה $0$ או $5$, לכן מתחלק רק ב-$2$."
  },
  {
    "id": "q-g3-div-8",
    "topic_id": "g3-divisibility",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מדוע כל מספר שמסתיים ב-$0$ מתחלק גם ב-$2$ וגם ב-$5$?",
    "options": [
      "כי כל עשרת שלמה מתחלקת בשניהם",
      "כי $0$ הוא מספר זוגי בלבד",
      "זה לא נכון",
      "כי $0$ גדול מ-$5$"
    ],
    "correct_index": 0,
    "explanation": "כל עשרת שלמה ($10,20,30\\ldots$) מתחלקת בדיוק ב-$2$, ב-$5$ וב-$10$."
  },
  {
    "id": "q-g3-div-9",
    "topic_id": "g3-divisibility",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים אינו מתחלק לא ב-$2$ ולא ב-$5$?",
    "options": [
      "$347$",
      "$340$",
      "$345$",
      "$342$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות $7$ אינה זוגית ואינה $0$ או $5$."
  },
  {
    "id": "q-g3-div-10",
    "topic_id": "g3-divisibility",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מספר בן $4$ ספרות מסתיים ב-$6$. הוא מתחלק ב:",
    "options": [
      "$2$ בלבד",
      "$5$ בלבד",
      "$10$",
      "גם $2$ וגם $5$"
    ],
    "correct_index": 0,
    "explanation": "$6$ זוגית אך אינה $0$ או $5$."
  },
  {
    "id": "q-g3-div-11",
    "topic_id": "g3-divisibility",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה מבין המספרים $121,122,123,124,125$ מתחלקים ב-$2$ או ב-$5$?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$122,124$ מתחלקים ב-$2$, ו-$125$ מתחלק ב-$5$ — סה\"כ $3$."
  },
  {
    "id": "q-g3-rem-1",
    "topic_id": "g3-division-remainder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$13:4=$",
    "options": [
      "$3$ שארית $1$",
      "$3$ שארית $0$",
      "$4$ שארית $1$",
      "$2$ שארית $3$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times3=12$, ונשאר $1$."
  },
  {
    "id": "q-g3-rem-2",
    "topic_id": "g3-division-remainder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$17:5=$",
    "options": [
      "$3$ שארית $2$",
      "$3$ שארית $0$",
      "$4$ שארית $1$",
      "$2$ שארית $3$"
    ],
    "correct_index": 0,
    "explanation": "$5\\times3=15$, ונשאר $2$."
  },
  {
    "id": "q-g3-rem-3",
    "topic_id": "g3-division-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$22:6=$",
    "options": [
      "$3$ שארית $4$",
      "$4$ שארית $2$",
      "$3$ שארית $3$",
      "$2$ שארית $4$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times3=18$, ונשאר $4$."
  },
  {
    "id": "q-g3-rem-4",
    "topic_id": "g3-division-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בודקים את $13:4=3$ שארית $1$ באמצעות: $3\\times4+1=$",
    "options": [
      "$13$",
      "$12$",
      "$14$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "$3\\times4+1=12+1=13$, תואם למספר המקורי."
  },
  {
    "id": "q-g3-rem-5",
    "topic_id": "g3-division-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם $19:5=3$ שארית $4$, איך בודקים שזה נכון?",
    "options": [
      "$3\\times5+4=19$",
      "$3+5+4=19$",
      "$3\\times5-4=19$",
      "$5\\times4+3=19$"
    ],
    "correct_index": 0,
    "explanation": "מנה $\\times$ מחלק $+$ שארית $=$ המספר המקורי."
  },
  {
    "id": "q-g3-rem-6",
    "topic_id": "g3-division-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "יש $22$ עוגיות, אורזים $5$ בשקית. כמה שקיות מלאות אפשר למלא, וכמה עוגיות יישארו?",
    "options": [
      "$4$ שקיות, $2$ עוגיות",
      "$5$ שקיות, $0$ עוגיות",
      "$4$ שקיות, $3$ עוגיות",
      "$3$ שקיות, $7$ עוגיות"
    ],
    "correct_index": 0,
    "explanation": "$22:5=4$ שארית $2$."
  },
  {
    "id": "q-g3-rem-7",
    "topic_id": "g3-division-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם $13:4$ ו-$17:7$ נותנים אותה תוצאה?",
    "options": [
      "לא, הן שונות לגמרי",
      "כן, שתיהן שוות ל-$3$ שארית $3$",
      "כן, שתיהן שוות ל-$3$ שארית $1$",
      "כן, תמיד כשיש שארית"
    ],
    "correct_index": 0,
    "explanation": "$13:4=3$ שארית $1$, ואילו $17:7=2$ שארית $3$ — תרגילים שונים לגמרי."
  },
  {
    "id": "q-g3-rem-8",
    "topic_id": "g3-division-remainder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יש $35$ תלמידים, כל קבוצה מכילה $8$ תלמידים. כמה קבוצות מלאות יש, וכמה תלמידים נשארים בלי קבוצה?",
    "options": [
      "$4$ קבוצות, $3$ נשארים",
      "$5$ קבוצות, $0$ נשארים",
      "$4$ קבוצות, $4$ נשארים",
      "$3$ קבוצות, $11$ נשארים"
    ],
    "correct_index": 0,
    "explanation": "$35:8=4$ שארית $3$."
  },
  {
    "id": "q-g3-rem-9",
    "topic_id": "g3-division-remainder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יש $35$ תלמידים ורוצים לחלק אותם לקבוצות של עד $8$, כך שכולם ישתתפו. כמה קבוצות צריך בסך הכול (כולל קבוצה חלקית)?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$4$ קבוצות מלאות ($32$ תלמידים) ועוד קבוצה חלקית ל-$3$ הנותרים — סה\"כ $5$ קבוצות."
  },
  {
    "id": "q-g3-rem-10",
    "topic_id": "g3-division-remainder",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "אם $x:6=7$ שארית $2$, מהו $x$?",
    "options": [
      "$44$",
      "$42$",
      "$45$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$7\\times6+2=42+2=44$."
  },
  {
    "id": "q-g3-rem-11",
    "topic_id": "g3-division-remainder",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מספר מתחלק ב-$9$ ונותן מנה $4$ ושארית $5$. מהו המספר?",
    "options": [
      "$41$",
      "$40$",
      "$45$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times9+5=36+5=41$."
  },
  {
    "id": "q-g3-dist-1",
    "topic_id": "g3-distributive-law",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לפי סדר הפעולות, מה מחשבים קודם בביטוי $2\\times(3+4)$?",
    "options": [
      "מה שבסוגריים: $3+4$",
      "הכפל: $2\\times3$",
      "הכפל: $2\\times4$",
      "זה לא משנה"
    ],
    "correct_index": 0,
    "explanation": "תמיד מחשבים קודם את מה שבתוך הסוגריים."
  },
  {
    "id": "q-g3-dist-2",
    "topic_id": "g3-distributive-law",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$2\\times(3+4)=$",
    "options": [
      "$14$",
      "$10$",
      "$9$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$3+4=7$, ואז $2\\times7=14$."
  },
  {
    "id": "q-g3-dist-3",
    "topic_id": "g3-distributive-law",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לפי חוק הפילוג, $5\\times(6+2)=$",
    "options": [
      "$(5\\times6)+(5\\times2)$",
      "$5+6+2$",
      "$(5\\times6)-(5\\times2)$",
      "$5\\times6\\times2$"
    ],
    "correct_index": 0,
    "explanation": "חוק הפילוג: $a\\times(b+c)=(a\\times b)+(a\\times c)$."
  },
  {
    "id": "q-g3-dist-4",
    "topic_id": "g3-distributive-law",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$23\\times9=(20\\times9)+(3\\times9)=180+27=$",
    "options": [
      "$207$",
      "$203$",
      "$210$",
      "$197$"
    ],
    "correct_index": 0,
    "explanation": "$180+27=207$."
  },
  {
    "id": "q-g3-dist-5",
    "topic_id": "g3-distributive-law",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו לפי חוק הפילוג: $4\\times(10+5)=$",
    "options": [
      "$60$",
      "$45$",
      "$50$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "$(4\\times10)+(4\\times5)=40+20=60$."
  },
  {
    "id": "q-g3-dist-6",
    "topic_id": "g3-distributive-law",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$3\\times29=(3\\times30)-(3\\times1)=90-3=$",
    "options": [
      "$87$",
      "$90$",
      "$93$",
      "$83$"
    ],
    "correct_index": 0,
    "explanation": "$90-3=87$."
  },
  {
    "id": "q-g3-dist-7",
    "topic_id": "g3-distributive-law",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו הביטוי השקול ל-$7\\times(20+3)$?",
    "options": [
      "$(7\\times20)+(7\\times3)$",
      "$7+20+3$",
      "$(7\\times20)-(7\\times3)$",
      "$7\\times20\\times3$"
    ],
    "correct_index": 0,
    "explanation": "חוק הפילוג הופך כפל בסכום לסכום של שני כפלים."
  },
  {
    "id": "q-g3-dist-8",
    "topic_id": "g3-distributive-law",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו בעזרת חוק הפילוג: $6\\times49=6\\times(50-1)=$",
    "options": [
      "$294$",
      "$300$",
      "$295$",
      "$290$"
    ],
    "correct_index": 0,
    "explanation": "$(6\\times50)-(6\\times1)=300-6=294$."
  },
  {
    "id": "q-g3-dist-9",
    "topic_id": "g3-distributive-law",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו סדר הפעולות הנכון בביטוי $12-2\\times3$?",
    "options": [
      "קודם הכפל: $12-(2\\times3)=6$",
      "קודם החיסור: $(12-2)\\times3=30$",
      "משמאל לימין: $(12-2)\\times3$",
      "זה לא משנה, שתי התשובות נכונות"
    ],
    "correct_index": 0,
    "explanation": "כפל וחילוק מחושבים לפני חיבור וחיסור, גם בלי סוגריים."
  },
  {
    "id": "q-g3-dist-10",
    "topic_id": "g3-distributive-law",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חשבו: $2\\times(15+3\\times2)$",
    "options": [
      "$42$",
      "$40$",
      "$36$",
      "$44$"
    ],
    "correct_index": 0,
    "explanation": "בתוך הסוגריים מחשבים קודם $3\\times2=6$: $15+6=21$, ואז $2\\times21=42$."
  },
  {
    "id": "q-g3-dist-11",
    "topic_id": "g3-distributive-law",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מלבן שאורכו $9$ מחולק לשני חלקים: $6$ ו-$3$, ורוחבו $8$. השטח הכולל שווה ל:",
    "options": [
      "$(6\\times8)+(3\\times8)=72$",
      "$6+3+8=17$",
      "$(6\\times8)-(3\\times8)=24$",
      "$6\\times3\\times8=144$"
    ],
    "correct_index": 0,
    "explanation": "חוק הפילוג: $9\\times8=(6\\times8)+(3\\times8)=48+24=72$."
  },
  {
    "id": "q-g3-mdbig-1",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$20\\times300=$",
    "options": [
      "$6{,}000$",
      "$600$",
      "$60{,}000$",
      "$2{,}300$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times3=6$, ומוסיפים את שלושת האפסים: $6{,}000$."
  },
  {
    "id": "q-g3-mdbig-2",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$2{,}400:10=$",
    "options": [
      "$240$",
      "$24$",
      "$2{,}400$",
      "$2{,}440$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים ב-$10$ על ידי הסרת אפס אחד."
  },
  {
    "id": "q-g3-mdbig-3",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$8{,}000:8=$",
    "options": [
      "$1{,}000$",
      "$100$",
      "$10{,}000$",
      "$800$"
    ],
    "correct_index": 0,
    "explanation": "$8:8=1$, ומשאירים את שלושת האפסים: $1{,}000$."
  },
  {
    "id": "q-g3-mdbig-4",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם $8{,}700:\\square=87$, מהו $\\square$?",
    "options": [
      "$100$",
      "$10$",
      "$1{,}000$",
      "$87$"
    ],
    "correct_index": 0,
    "explanation": "$8{,}700:100=87$."
  },
  {
    "id": "q-g3-mdbig-5",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$40\\times200=$",
    "options": [
      "$8{,}000$",
      "$800$",
      "$80{,}000$",
      "$6{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times2=8$, ומוסיפים את שלושת האפסים: $8{,}000$."
  },
  {
    "id": "q-g3-mdbig-6",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$6{,}000:2=$",
    "options": [
      "$3{,}000$",
      "$300$",
      "$30{,}000$",
      "$3{,}600$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים את הספרה המובילה ($6:2=3$) ומשאירים את האפסים."
  },
  {
    "id": "q-g3-mdbig-7",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$9{,}000:3=$",
    "options": [
      "$3{,}000$",
      "$300$",
      "$30{,}000$",
      "$6{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$9:3=3$, ומשאירים את שלושת האפסים."
  },
  {
    "id": "q-g3-mdbig-8",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$84:4=(80:4)+(4:4)=20+1=$",
    "options": [
      "$21$",
      "$20$",
      "$24$",
      "$22$"
    ],
    "correct_index": 0,
    "explanation": "$20+1=21$."
  },
  {
    "id": "q-g3-mdbig-9",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$96:4=(80:4)+(16:4)=20+4=$",
    "options": [
      "$24$",
      "$20$",
      "$26$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "$20+4=24$."
  },
  {
    "id": "q-g3-mdbig-10",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$50\\times400=$",
    "options": [
      "$20{,}000$",
      "$2{,}000$",
      "$200{,}000$",
      "$9{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$5\\times4=20$, ומוסיפים את שלושת האפסים: $20{,}000$."
  },
  {
    "id": "q-g3-mdbig-11",
    "topic_id": "g3-mul-div-10000",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "$72:6$ מחושב על ידי פירוק $72=60+12$. מהי התוצאה?",
    "options": [
      "$12$",
      "$11$",
      "$13$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$60:6=10$, $12:6=2$, סה\"כ $10+2=12$."
  },
  {
    "id": "q-g3-net-1",
    "topic_id": "g3-box-net",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה נקראת הצורה השטוחה שמתקפלת לגוף תלת-ממדי?",
    "options": [
      "פריסה",
      "היקף",
      "שטח",
      "קודקוד"
    ],
    "correct_index": 0,
    "explanation": "פריסה היא צורה שטוחה שמקפלים אותה לגוף סגור."
  },
  {
    "id": "q-g3-net-2",
    "topic_id": "g3-box-net",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לקובייה יש כמה פאות?",
    "options": [
      "$6$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "לקובייה יש $6$ פאות ריבועיות זהות."
  },
  {
    "id": "q-g3-net-3",
    "topic_id": "g3-box-net",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אילו צורות מרכיבות פריסה של קובייה?",
    "options": [
      "$6$ ריבועים זהים",
      "$6$ מלבנים שונים",
      "$4$ משולשים",
      "$3$ מלבנים בלבד"
    ],
    "correct_index": 0,
    "explanation": "כל שש הפאות של קובייה הן ריבועים זהים."
  },
  {
    "id": "q-g3-net-4",
    "topic_id": "g3-box-net",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כדי לבנות תיבה (קופסה) מ-$6$ מלבנים, כמה זוגות של מלבנים זהים צריך?",
    "options": [
      "$3$",
      "$6$",
      "$2$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "צריך $3$ זוגות: תחתית-עליון, צדדים, חזית-גב."
  },
  {
    "id": "q-g3-net-5",
    "topic_id": "g3-box-net",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם בקיפול פריסה נוצרים חורים בין הפאות, הפריסה:",
    "options": [
      "אינה תקינה",
      "תקינה",
      "זה לא משנה",
      "זה תלוי בצבע"
    ],
    "correct_index": 0,
    "explanation": "פריסה תקינה חייבת להתקפל בלי חורים או חפיפות."
  },
  {
    "id": "q-g3-net-6",
    "topic_id": "g3-box-net",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם לאותה קובייה יכולות להתאים כמה פריסות שונות?",
    "options": [
      "כן",
      "לא, רק אחת",
      "רק אם הקובייה גדולה",
      "רק אם היא צבועה"
    ],
    "correct_index": 0,
    "explanation": "לקובייה יש כמה צורות \"צלב\" שונות שכולן מתקפלות לקובייה תקינה."
  },
  {
    "id": "q-g3-net-7",
    "topic_id": "g3-box-net",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "קובייה היא מקרה פרטי של:",
    "options": [
      "תיבה (קופסה)",
      "גליל",
      "מנסרה משולשת",
      "מעגל"
    ],
    "correct_index": 0,
    "explanation": "קובייה היא תיבה שבה כל שש הפאות ריבועים זהים."
  },
  {
    "id": "q-g3-net-8",
    "topic_id": "g3-box-net",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בפריסת תיבה, איזה זוג פאות תמיד יהיה זהה?",
    "options": [
      "תחתית ועליון (וכן שאר הזוגות המנוגדים)",
      "כל שש הפאות שונות",
      "רק פאה אחת קיימת",
      "אין קשר בין הפאות"
    ],
    "correct_index": 0,
    "explanation": "בכל תיבה יש שלושה זוגות של פאות מנוגדות זהות."
  },
  {
    "id": "q-g3-net-9",
    "topic_id": "g3-box-net",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פריסה של תיבה מורכבת מ-$6$ מלבנים. אם שניים הם $4\\times3$ ושניים הם $4\\times2$, כמה מלבנים בגודל $3\\times2$ צריכים להיות?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "בתיבה יש $3$ זוגות פאות זהות — הזוג השלישי חייב להיות $2$ מלבנים בגודל $3\\times2$."
  },
  {
    "id": "q-g3-net-10",
    "topic_id": "g3-box-net",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כאשר בונים תיבה, איזה תנאי הכרחי לגבי המלבנים שנבחרים?",
    "options": [
      "שלושה זוגות זהים המתאימים זה לזה בצלעות",
      "כל המלבנים חייבים להיות זהים",
      "חייבים בדיוק $4$ מלבנים",
      "אין שום תנאי"
    ],
    "correct_index": 0,
    "explanation": "רק שלושה זוגות מלבנים זהים ומתאימים יוצרים תיבה סגורה."
  },
  {
    "id": "q-g3-net-11",
    "topic_id": "g3-box-net",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פריסה בצורת \"צלב\" עם $6$ ריבועים זהים מתקפלת ל:",
    "options": [
      "קובייה",
      "תיבה מלבנית (לא קובייה)",
      "גליל",
      "פירמידה"
    ],
    "correct_index": 0,
    "explanation": "$6$ ריבועים זהים בצורת צלב הם פריסה קלאסית של קובייה."
  },
  {
    "id": "q-g3-clk-1",
    "topic_id": "g3-clock-minutes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כל מרווח בין שני מספרים עוקבים על השעון שווה ל:",
    "options": [
      "$5$ דקות",
      "$1$ דקה",
      "$10$ דקות",
      "$15$ דקות"
    ],
    "correct_index": 0,
    "explanation": "השעון מחולק ל-$12$ מרווחים של $5$ דקות כל אחד ($12\\times5=60$)."
  },
  {
    "id": "q-g3-clk-2",
    "topic_id": "g3-clock-minutes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "המחוג הארוך מצביע על ה-$6$. כמה דקות עברו מהשעה העגולה?",
    "options": [
      "$30$",
      "$6$",
      "$15$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times5=30$ דקות."
  },
  {
    "id": "q-g3-clk-3",
    "topic_id": "g3-clock-minutes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המחוג הארוך מצביע על ה-$7$. כמה דקות עברו?",
    "options": [
      "$35$",
      "$7$",
      "$42$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "$7\\times5=35$ דקות."
  },
  {
    "id": "q-g3-clk-4",
    "topic_id": "g3-clock-minutes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כיצד כותבים בשעון דיגיטלי את השעה \"שלוש ו-$35$ דקות\"?",
    "options": [
      "$3{:}35$",
      "$35{:}3$",
      "$3.35$ בלילה",
      "$3{:}05$"
    ],
    "correct_index": 0,
    "explanation": "שעון דיגיטלי מציג שעה:דקות."
  },
  {
    "id": "q-g3-clk-5",
    "topic_id": "g3-clock-minutes",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהי השעה $15{:}00$ במונחי בוקר/אחר-הצוהריים?",
    "options": [
      "$3$ אחר הצוהריים",
      "$3$ בבוקר",
      "$5$ אחר הצוהריים",
      "$1$ אחר הצוהריים"
    ],
    "correct_index": 0,
    "explanation": "$15-12=3$."
  },
  {
    "id": "q-g3-clk-6",
    "topic_id": "g3-clock-minutes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי השעה $20{:}00$ במונחי שעון $12$-שעתי?",
    "options": [
      "$8$ בערב",
      "$8$ בבוקר",
      "$10$ בערב",
      "$2$ בלילה"
    ],
    "correct_index": 0,
    "explanation": "$20-12=8$."
  },
  {
    "id": "q-g3-clk-7",
    "topic_id": "g3-clock-minutes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פעילות מתחילה ב-$9{:}20$ ומסתיימת ב-$10{:}05$. כמה זמן נמשכה?",
    "options": [
      "$45$ דקות",
      "$35$ דקות",
      "$55$ דקות",
      "$40$ דקות"
    ],
    "correct_index": 0,
    "explanation": "מ-$9{:}20$ עד $10{:}00$ עברו $40$ דקות, ועוד $5$ דקות עד $10{:}05$ — סה\"כ $45$."
  },
  {
    "id": "q-g3-clk-8",
    "topic_id": "g3-clock-minutes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "המחוג הארוך מצביע על ה-$10$. כמה דקות עברו?",
    "options": [
      "$50$",
      "$10$",
      "$40$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "$10\\times5=50$ דקות."
  },
  {
    "id": "q-g3-clk-9",
    "topic_id": "g3-clock-minutes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שיעור מתחיל ב-$13{:}45$ ונמשך $50$ דקות. באיזו שעה הוא מסתיים?",
    "options": [
      "$14{:}35$",
      "$14{:}45$",
      "$13{:}95$",
      "$15{:}35$"
    ],
    "correct_index": 0,
    "explanation": "מ-$13{:}45$ עד $14{:}00$ עוברות $15$ דקות, ונשארות עוד $35$ דקות: $14{:}35$."
  },
  {
    "id": "q-g3-clk-10",
    "topic_id": "g3-clock-minutes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "רכבת יוצאת ב-$23{:}00$ (שעון $24$ שעות). מהי השעה בשעון $12$-שעתי?",
    "options": [
      "$11$ בלילה",
      "$11$ בבוקר",
      "$1$ בלילה",
      "$9$ בערב"
    ],
    "correct_index": 0,
    "explanation": "$23-12=11$."
  },
  {
    "id": "q-g3-clk-11",
    "topic_id": "g3-clock-minutes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "סרט מתחיל ב-$21{:}40$ ונמשך שעה ו-$35$ דקות. באיזו שעה (שעון $24$) הוא מסתיים?",
    "options": [
      "$23{:}15$",
      "$22{:}75$",
      "$23{:}05$",
      "$22{:}15$"
    ],
    "correct_index": 0,
    "explanation": "$21{:}40$ ועוד שעה $=22{:}40$, ועוד $35$ דקות $=23{:}15$."
  },
  {
    "id": "q-g3-data-1",
    "topic_id": "g3-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כדי לאסוף מידע על ידי שאלת אנשים משתמשים ב:",
    "options": [
      "שאלון",
      "תצפית",
      "פיקטוגרם",
      "מקרא"
    ],
    "correct_index": 0,
    "explanation": "שאלון הוא כלי לאיסוף מידע על ידי שאלת אנשים."
  },
  {
    "id": "q-g3-data-2",
    "topic_id": "g3-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות כפולה משווים:",
    "options": [
      "שתי קבוצות נתונים באותו גרף",
      "רק קבוצה אחת",
      "שלוש קבוצות תמיד",
      "אין השוואה כלל"
    ],
    "correct_index": 0,
    "explanation": "דיאגרמת עמודות כפולה מציגה שתי קבוצות נתונים זו לצד זו."
  },
  {
    "id": "q-g3-data-3",
    "topic_id": "g3-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה תפקיד המקרא (לג'נדה) בגרף עמודות כפול?",
    "options": [
      "להסביר איזה צבע מייצג איזו קבוצה",
      "לקשט את הגרף",
      "לספור את הסך הכול",
      "לשנות את הצירים"
    ],
    "correct_index": 0,
    "explanation": "המקרא מסביר מה מסמל כל צבע בגרף."
  },
  {
    "id": "q-g3-data-4",
    "topic_id": "g3-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אילו שלוש דרכים אפשר להציג את אותו מידע?",
    "options": [
      "טבלה, דיאגרמת עמודות ופיקטוגרם",
      "רק טבלה",
      "רק גרף עוגה",
      "רק מספרים בודדים"
    ],
    "correct_index": 0,
    "explanation": "אותו מידע אפשר להציג במספר ייצוגים שקולים."
  },
  {
    "id": "q-g3-data-5",
    "topic_id": "g3-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בכיתה, $12$ בנים ו-$8$ בנות בחרו בצבע כחול כצבע האהוב. בכמה יותר בנים מבנות בחרו בכחול?",
    "options": [
      "$4$",
      "$20$",
      "$3$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$12-8=4$."
  },
  {
    "id": "q-g3-data-6",
    "topic_id": "g3-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מדוע חשוב להוסיף מקרא לגרף עמודות כפול?",
    "options": [
      "בלי מקרא לא נדע איזו עמודה שייכת לאיזו קבוצה",
      "המקרא הוא רק קישוט",
      "המקרא מחליף את הצירים",
      "אין צורך במקרא לעולם"
    ],
    "correct_index": 0,
    "explanation": "בלי מקרא אי אפשר לדעת מה מסמל כל צבע."
  },
  {
    "id": "q-g3-data-7",
    "topic_id": "g3-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בגרף עמודות כפול: קבוצה א' ענתה $15$ ו-$10$ בשתי קטגוריות; קבוצה ב' ענתה $9$ ו-$14$ באותן קטגוריות. מה סך כל התשובות בקטגוריה הראשונה (א'+ב')?",
    "options": [
      "$24$",
      "$25$",
      "$23$",
      "$26$"
    ],
    "correct_index": 0,
    "explanation": "$15+9=24$."
  },
  {
    "id": "q-g3-data-8",
    "topic_id": "g3-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בסקר על חיות מחמד: $18$ ילדים בחרו כלב, $12$ בחרו חתול, $6$ בחרו דג. כמה ילדים ענו בסך הכול על הסקר?",
    "options": [
      "$36$",
      "$30$",
      "$24$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "$18+12+6=36$."
  },
  {
    "id": "q-g3-data-9",
    "topic_id": "g3-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מאותו סקר (שאלה קודמת: $18$ כלב, $12$ חתול, $6$ דג), בכמה יותר ילדים בחרו בכלב מאשר בדג?",
    "options": [
      "$12$",
      "$18$",
      "$6$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$18-6=12$."
  },
  {
    "id": "q-g3-data-10",
    "topic_id": "g3-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אילו שני ייצוגים מציגים בדיוק את אותו מידע, רק בצורה שונה?",
    "options": [
      "טבלה ודיאגרמת עמודות של אותם נתונים",
      "טבלה של כיתה א' ודיאגרמה של כיתה ב'",
      "שני גרפים על נושאים שונים",
      "אין שני ייצוגים כאלה"
    ],
    "correct_index": 0,
    "explanation": "מעבר בין ייצוגים (טבלה, עמודות, פיקטוגרם) לא משנה את המידע עצמו."
  },
  {
    "id": "q-g3-data-11",
    "topic_id": "g3-data",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בגרף עמודות כפול המשווה בנים ובנות בשלוש קטגוריות (ספורט, אמנות, מדע): בנים - $10,6,14$; בנות - $8,12,9$. באיזו קטגוריה ההפרש בין בנים לבנות הוא הגדול ביותר?",
    "options": [
      "אמנות (הפרש $6$)",
      "ספורט (הפרש $2$)",
      "מדע (הפרש $5$)",
      "אין הפרש בכלל"
    ],
    "correct_index": 0,
    "explanation": "ספורט: $|10-8|=2$; אמנות: $|6-12|=6$; מדע: $|14-9|=5$. ההפרש הגדול ביותר הוא באמנות."
  },
  {
    "id": "q-g3-asx-1",
    "topic_id": "g3-add-sub-large",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מצאו את הערך החסר: $\\square+200=300+148$",
    "options": [
      "$248$",
      "$252$",
      "$448$",
      "$148$"
    ],
    "correct_index": 0,
    "explanation": "$300+148=448$, ולכן $\\square=448-200=248$."
  },
  {
    "id": "q-g3-asx-2",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אמדו את התוצאה של $398+512$ על ידי עיגול המספרים למאות הקרובות",
    "options": [
      "$\\approx900$",
      "$\\approx800$",
      "$\\approx1{,}000$",
      "$\\approx950$"
    ],
    "correct_index": 0,
    "explanation": "$398\\approx400$, $512\\approx500$: $400+500=900$."
  },
  {
    "id": "q-g3-asx-3",
    "topic_id": "g3-add-sub-large",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לפי עקרון ההזזה, $358+493$ שווה בדיוק לתרגיל:",
    "options": [
      "$351+500$",
      "$350+490$",
      "$360+490$",
      "$358+500$"
    ],
    "correct_index": 0,
    "explanation": "מזיזים $7$ מהאיבר הראשון לשני: $358-7=351$, $493+7=500$."
  },
  {
    "id": "q-g3-asx-4",
    "topic_id": "g3-add-sub-large",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מצאו $\\square$: $2{,}000+\\square=3{,}000+1{,}700$",
    "options": [
      "$2{,}700$",
      "$2{,}300$",
      "$4{,}700$",
      "$1{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$3{,}000+1{,}700=4{,}700$, ולכן $\\square=4{,}700-2{,}000=2{,}700$."
  },
  {
    "id": "q-g3-asx-5",
    "topic_id": "g3-add-sub-large",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה תרגיל שווה בדיוק ל-$647-289$?",
    "options": [
      "$650-292$",
      "$650-286$",
      "$640-289$",
      "$650-289$"
    ],
    "correct_index": 0,
    "explanation": "מזיזים $3$ בשני האיברים: $647+3=650$, $289+3=292$ — ההפרש נשמר."
  },
  {
    "id": "q-g3-mdx-1",
    "topic_id": "g3-mul-div-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$8\\times1=$",
    "options": [
      "$8$",
      "$0$",
      "$1$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "כל מספר כפול $1$ נשאר אותו מספר."
  },
  {
    "id": "q-g3-mdx-2",
    "topic_id": "g3-mul-div-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$8\\times0=$",
    "options": [
      "$0$",
      "$8$",
      "$1$",
      "$80$"
    ],
    "correct_index": 0,
    "explanation": "כל מספר כפול $0$ שווה $0$."
  },
  {
    "id": "q-g3-mdx-3",
    "topic_id": "g3-mul-div-100",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$9:1=$",
    "options": [
      "$9$",
      "$1$",
      "$0$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "כל מספר מחולק ב-$1$ נשאר אותו מספר."
  },
  {
    "id": "q-g3-mdx-4",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם $7\\times8=56$, כמה שווה $56:8$?",
    "options": [
      "$7$",
      "$8$",
      "$6$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "כפל וחילוק הם פעולות הפוכות."
  },
  {
    "id": "q-g3-mdx-5",
    "topic_id": "g3-mul-div-100",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם $9\\times6=54$, איזה מהתרגילים הבאים גם נכון?",
    "options": [
      "$54:6=9$",
      "$54:9=5$",
      "$54:6=6$",
      "$54:9=9$"
    ],
    "correct_index": 0,
    "explanation": "כפל וחילוק הפוכים: $9\\times6=54 \\Leftrightarrow 54:6=9$."
  },
  {
    "id": "q-g3-geox-1",
    "topic_id": "g3-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "זווית של $180°$ נקראת:",
    "options": [
      "זווית שטוחה",
      "זווית ישרה",
      "זווית חדה",
      "זווית קהה"
    ],
    "correct_index": 0,
    "explanation": "זווית שטוחה שווה בדיוק לקו ישר, $180°$."
  },
  {
    "id": "q-g3-geox-2",
    "topic_id": "g3-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה קובע את גודל הזווית?",
    "options": [
      "מידת ה\"פתיחה\" בין הקווים",
      "אורך הקווים המצוירים",
      "הצבע של הזווית",
      "מיקום הזווית בדף"
    ],
    "correct_index": 0,
    "explanation": "גודל הזווית תלוי רק בפתיחה בין הקווים, לא באורכם."
  },
  {
    "id": "q-g3-geox-3",
    "topic_id": "g3-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש שיש בו זווית אחת של $90°$ נקרא:",
    "options": [
      "משולש ישר-זווית",
      "משולש חד-זוויות",
      "משולש קהה-זווית",
      "משולש שטוח"
    ],
    "correct_index": 0,
    "explanation": "משולש ישר-זווית מכיל זווית ישרה אחת."
  },
  {
    "id": "q-g3-geox-4",
    "topic_id": "g3-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש שכל זוויותיו קטנות מ-$90°$ נקרא:",
    "options": [
      "משולש חד-זוויות",
      "משולש ישר-זווית",
      "משולש קהה-זווית",
      "משולש שווה-צלעות בלבד"
    ],
    "correct_index": 0,
    "explanation": "כל הזוויות חדות — לכן חד-זוויות."
  },
  {
    "id": "q-g3-geox-5",
    "topic_id": "g3-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "משולש הוא גם \"ישר-זווית\" וגם \"שווה-שוקיים\". מה זה אומר?",
    "options": [
      "יש בו זווית $90°$ ושתי צלעות שוות",
      "יש בו שלוש זוויות שוות",
      "כל צלעותיו שוות",
      "אין לו זוויות ישרות"
    ],
    "correct_index": 0,
    "explanation": "סיווג כפול משלב את התכונה של הזוויות (ישר-זווית) עם התכונה של הצלעות (שווה-שוקיים)."
  },
  {
    "id": "q-g3-arx-1",
    "topic_id": "g3-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אפשר להשוות שטחים של שתי צורות על ידי:",
    "options": [
      "הנחה ישירה אחת על השנייה",
      "מדידת ההיקף בלבד",
      "ספירת הצלעות",
      "צביעה בצבע זהה"
    ],
    "correct_index": 0,
    "explanation": "השוואה ישירה מאפשרת לדעת איזו צורה גדולה יותר בלי למדוד."
  },
  {
    "id": "q-g3-arx-2",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם גוזרים צורה ומרכיבים אותה מחדש בסידור אחר, השטח:",
    "options": [
      "נשאר אותו הדבר",
      "גדל תמיד",
      "קטן תמיד",
      "משתנה לפי הצבע"
    ],
    "correct_index": 0,
    "explanation": "עיקרון הפירוק וההרכבה מחדש: השטח הכולל לא משתנה."
  },
  {
    "id": "q-g3-arx-3",
    "topic_id": "g3-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שתי צורות בעלות אותו שטח חייבות להיות בעלות:",
    "options": [
      "לא בהכרח אותו היקף",
      "בהכרח אותו היקף",
      "אותה צורה בדיוק",
      "אותו מספר צלעות"
    ],
    "correct_index": 0,
    "explanation": "שטח שווה לא אומר היקף שווה — אלו שתי תכונות נפרדות."
  },
  {
    "id": "q-g3-arx-4",
    "topic_id": "g3-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לפני שימוש בסמ\"ר, אפשר למדוד שטח ביחידות:",
    "options": [
      "לא רשמיות, כמו כרטיסים או כפות ידיים",
      "רק בקילומטרים",
      "רק במטרים",
      "אי אפשר למדוד בלי סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "אפשר למדוד שטח גם ביחידות לא-סטנדרטיות."
  },
  {
    "id": "q-g3-arx-5",
    "topic_id": "g3-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לשטחים גדולים (כמו שטח כיתה) משתמשים ביחידה:",
    "options": [
      "מ\"ר (מטר רבוע)",
      "סמ\"ר בלבד",
      "ק\"מ בלבד",
      "ליטר"
    ],
    "correct_index": 0,
    "explanation": "מ\"ר הוא היחידה הסטנדרטית לשטחים גדולים יותר מסמ\"ר."
  },
  {
    "id": "q-g4-round-1",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "עגלו את $647{,}328$ לאלפים הקרובים.",
    "options": [
      "$647{,}000$",
      "$648{,}000$",
      "$650{,}000$",
      "$647{,}300$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות היא $3$, קטנה מ-$5$, לכן מעגלים למטה."
  },
  {
    "id": "q-g4-round-2",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "עגלו את $52{,}600$ לעשרות אלפים הקרובות.",
    "options": [
      "$50{,}000$",
      "$60{,}000$",
      "$52{,}000$",
      "$53{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת האלפים היא $2$, קטנה מ-$5$, לכן מעגלים למטה."
  },
  {
    "id": "q-g4-round-3",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עגלו את $384{,}900$ למאות אלפים הקרובות.",
    "options": [
      "$400{,}000$",
      "$300{,}000$",
      "$380{,}000$",
      "$390{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת עשרות האלפים היא $8$, גדולה מ-$5$, לכן מעגלים למעלה."
  },
  {
    "id": "q-g4-round-4",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עגלו את $215{,}499$ לאלפים הקרובים.",
    "options": [
      "$215{,}000$",
      "$216{,}000$",
      "$215{,}500$",
      "$220{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות היא $4$, קטנה מ-$5$, לכן מעגלים למטה."
  },
  {
    "id": "q-g4-round-5",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "עגלו את $73{,}200$ לעשרות אלפים הקרובות.",
    "options": [
      "$70{,}000$",
      "$80{,}000$",
      "$73{,}000$",
      "$75{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת האלפים היא $3$, קטנה מ-$5$, לכן מעגלים למטה."
  },
  {
    "id": "q-g4-round-6",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אמדו את $398{,}512+512{,}047$ על ידי עיגול למאות אלפים הקרובות.",
    "options": [
      "$\\approx900{,}000$",
      "$\\approx800{,}000$",
      "$\\approx1{,}000{,}000$",
      "$\\approx950{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$398{,}512\\approx400{,}000$ ו-$512{,}047\\approx500{,}000$: $400{,}000+500{,}000=900{,}000$."
  },
  {
    "id": "q-g4-round-7",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אמדו את $612{,}300-198{,}700$ על ידי עיגול למאות אלפים הקרובות.",
    "options": [
      "$\\approx400{,}000$",
      "$\\approx500{,}000$",
      "$\\approx300{,}000$",
      "$\\approx600{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$612{,}300\\approx600{,}000$ ו-$198{,}700\\approx200{,}000$: $600{,}000-200{,}000=400{,}000$."
  },
  {
    "id": "q-g4-round-8",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים, לאחר עיגול לאלפים הקרובים, נותן $50{,}000$?",
    "options": [
      "$49{,}600$",
      "$49{,}400$",
      "$50{,}600$",
      "$50{,}999$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות של $49{,}600$ היא $6$, ומעגלים למעלה ל-$50{,}000$."
  },
  {
    "id": "q-g4-round-9",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מספר מעוגל לעשרות אלפים הקרובות נתן $120{,}000$. איזה מהמספרים הבאים יכול להיות המספר המקורי?",
    "options": [
      "$116{,}200$",
      "$114{,}900$",
      "$125{,}100$",
      "$110{,}000$"
    ],
    "correct_index": 0,
    "explanation": "ספרת האלפים של $116{,}200$ היא $6$, ומעגלים למעלה ל-$120{,}000$."
  },
  {
    "id": "q-g4-round-10",
    "topic_id": "g4-rounding-estimation",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מעגלים את $999{,}600$ לאלפים הקרובים. מהי התוצאה?",
    "options": [
      "$1{,}000{,}000$",
      "$999{,}000$",
      "$990{,}000$",
      "$1{,}000{,}600$"
    ],
    "correct_index": 0,
    "explanation": "ספרת המאות היא $6$, ומעגלים למעלה, מה שגורם לגלישה: $999{,}600\\to1{,}000{,}000$."
  },
  {
    "id": "q-g4-addsub-1",
    "topic_id": "g4-add-sub-million",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לפי חוק החילוף, $324{,}000+178{,}000=$",
    "options": [
      "$178{,}000+324{,}000$",
      "$324{,}000-178{,}000$",
      "$178{,}000\\times324{,}000$",
      "אף אחד מהם"
    ],
    "correct_index": 0,
    "explanation": "חוק החילוף: $a+b=b+a$."
  },
  {
    "id": "q-g4-addsub-2",
    "topic_id": "g4-add-sub-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לפי חוק הקיבוץ, $(200+300)+400=$",
    "options": [
      "$200+(300+400)$",
      "$200\\times(300+400)$",
      "$(200+300)\\times400$",
      "$200-(300+400)$"
    ],
    "correct_index": 0,
    "explanation": "חוק הקיבוץ: אפשר לקבץ מחוברים בסדר אחר בלי לשנות את הסכום."
  },
  {
    "id": "q-g4-addsub-3",
    "topic_id": "g4-add-sub-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השלימו: $3{,}215+\\square=6{,}216$",
    "options": [
      "$3{,}001$",
      "$3{,}215$",
      "$9{,}431$",
      "$2{,}999$"
    ],
    "correct_index": 0,
    "explanation": "$\\square=6{,}216-3{,}215=3{,}001$."
  },
  {
    "id": "q-g4-addsub-4",
    "topic_id": "g4-add-sub-million",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השלימו: $\\square-4{,}000=2{,}357$",
    "options": [
      "$6{,}357$",
      "$1{,}643$",
      "$6{,}000$",
      "$2{,}357$"
    ],
    "correct_index": 0,
    "explanation": "$\\square=2{,}357+4{,}000=6{,}357$."
  },
  {
    "id": "q-g4-addsub-5",
    "topic_id": "g4-add-sub-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לפי עקרון ההזזה, $3{,}625+1{,}297$ שווה בדיוק ל:",
    "options": [
      "$3{,}622+1{,}300$",
      "$3{,}625+1{,}300$",
      "$3{,}600+1{,}297$",
      "$3{,}622+1{,}297$"
    ],
    "correct_index": 0,
    "explanation": "הורדנו $3$ מהאיבר הראשון והוספנו $3$ לשני: הסכום נשמר."
  },
  {
    "id": "q-g4-addsub-6",
    "topic_id": "g4-add-sub-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לפי עקרון ההזזה, $4{,}000-2{,}397$ שווה בדיוק ל:",
    "options": [
      "$3{,}999-2{,}396$",
      "$3{,}999-2{,}397$",
      "$4{,}001-2{,}397$",
      "$4{,}000-2{,}396$"
    ],
    "correct_index": 0,
    "explanation": "הקטנת המחוסר והמחסר באותה כמות ($1$) שומרת על ההפרש."
  },
  {
    "id": "q-g4-addsub-7",
    "topic_id": "g4-add-sub-million",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "השלימו סימן היחס המתאים: $20{,}753-2{,}753$ ___ $20{,}753-3{,}753$",
    "options": [
      "$>$",
      "$<$",
      "$=$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מחסרים פחות בצד שמאל, ולכן ההפרש שם גדול יותר."
  },
  {
    "id": "q-g4-addsub-8",
    "topic_id": "g4-add-sub-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מצאו מספר מתאים: $998{,}000+\\square>999{,}090$",
    "options": [
      "$1{,}100$",
      "$1{,}000$",
      "$1{,}090$",
      "$1{,}089$"
    ],
    "correct_index": 0,
    "explanation": "$998{,}000+1{,}100=999{,}100>999{,}090$."
  },
  {
    "id": "q-g4-addsub-9",
    "topic_id": "g4-add-sub-million",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מצאו את המספר השלם הגדול ביותר המתאים: $500{,}000-\\square>390{,}000$",
    "options": [
      "$109{,}999$",
      "$110{,}000$",
      "$110{,}001$",
      "$100{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$\\square<110{,}000$, ולכן המספר השלם הגדול ביותר המתאים הוא $109{,}999$."
  },
  {
    "id": "q-g4-addsub-10",
    "topic_id": "g4-add-sub-million",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מתוך $80{,}000,\\ 50{,}000,\\ 20{,}000,\\ 10{,}000$ — איזו התאמה נכונה למשוואה $\\square+\\square=\\square-\\square$?",
    "options": [
      "$20{,}000+10{,}000=80{,}000-50{,}000$",
      "$80{,}000+50{,}000=20{,}000-10{,}000$",
      "$10{,}000+20{,}000=50{,}000+80{,}000$",
      "$50{,}000-20{,}000=80{,}000+10{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$20{,}000+10{,}000=30{,}000$ וגם $80{,}000-50{,}000=30{,}000$."
  },
  {
    "id": "q-g4-mul-1",
    "topic_id": "g4-mul-basics",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$4{,}000\\times 3=$",
    "options": [
      "$12{,}000$",
      "$1{,}200$",
      "$120{,}000$",
      "$7{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times3=12$, ומוסיפים את שלושת האפסים."
  },
  {
    "id": "q-g4-mul-2",
    "topic_id": "g4-mul-basics",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לפי חוק הקיבוץ, $25\\times36=25\\times4\\times9=100\\times9=$",
    "options": [
      "$900$",
      "$800$",
      "$1{,}000$",
      "$625$"
    ],
    "correct_index": 0,
    "explanation": "$100\\times9=900$."
  },
  {
    "id": "q-g4-mul-3",
    "topic_id": "g4-mul-basics",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לפי חוק הפילוג, $32\\times19=32\\times20-32\\times1=640-32=$",
    "options": [
      "$608$",
      "$612$",
      "$600$",
      "$672$"
    ],
    "correct_index": 0,
    "explanation": "$640-32=608$."
  },
  {
    "id": "q-g4-mul-4",
    "topic_id": "g4-mul-basics",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם אחד הגורמים במכפלה הוא $0$, המכפלה:",
    "options": [
      "שווה $0$",
      "שווה לגורם האחר",
      "גדולה מ-$0$ תמיד",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כל מספר כפול $0$ שווה $0$."
  },
  {
    "id": "q-g4-mul-5",
    "topic_id": "g4-mul-basics",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם אחד הגורמים במכפלה הוא $1$, המכפלה:",
    "options": [
      "שווה לגורם האחר",
      "שווה $1$ תמיד",
      "שווה $0$",
      "גדולה פי $2$ מהגורם האחר"
    ],
    "correct_index": 0,
    "explanation": "כל מספר כפול $1$ נשאר אותו מספר."
  },
  {
    "id": "q-g4-mul-6",
    "topic_id": "g4-mul-basics",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "נתון $18\\times24$. איזה תרגיל נותן את אותה מכפלה?",
    "options": [
      "$36\\times12$",
      "$36\\times24$",
      "$9\\times12$",
      "$18\\times48$"
    ],
    "correct_index": 0,
    "explanation": "הכפלנו את $18$ פי $2$ (ל-$36$) והקטנו את $24$ פי $2$ (ל-$12$) — המכפלה נשמרת."
  },
  {
    "id": "q-g4-mul-7",
    "topic_id": "g4-mul-basics",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "המכפלה של איזה תרגיל גדולה פי $2$ ממכפלת $18\\times24$?",
    "options": [
      "$18\\times48$",
      "$9\\times24$",
      "$18\\times12$",
      "$36\\times12$"
    ],
    "correct_index": 0,
    "explanation": "הכפלת גורם אחד פי $2$ מכפילה את המכפלה כולה פי $2$."
  },
  {
    "id": "q-g4-mul-8",
    "topic_id": "g4-mul-basics",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "המכפלה של איזה תרגיל קטנה פי $2$ ממכפלת $12\\times9$?",
    "options": [
      "$6\\times9$",
      "$24\\times9$",
      "$12\\times18$",
      "$12\\times9$"
    ],
    "correct_index": 0,
    "explanation": "הקטנת גורם אחד פי $2$ מקטינה את המכפלה כולה פי $2$."
  },
  {
    "id": "q-g4-mul-9",
    "topic_id": "g4-mul-basics",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה תרגיל נותן מכפלה הקרובה ביותר ל-$6{,}000$?",
    "options": [
      "$2{,}000\\times3$",
      "$500\\times5$",
      "$700\\times7$",
      "$100\\times50$"
    ],
    "correct_index": 0,
    "explanation": "$2{,}000\\times3=6{,}000$ בדיוק."
  },
  {
    "id": "q-g4-mul-10",
    "topic_id": "g4-mul-basics",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בחרו שני מספרים מתוך $72,68,6,699,601$ שמכפלתם היא בערך $42{,}000$.",
    "options": [
      "$68\\times601$",
      "$72\\times601$",
      "$6\\times699$",
      "$68\\times699$"
    ],
    "correct_index": 0,
    "explanation": "$68\\times601=40{,}868$, הקרוב ביותר ל-$42{,}000$ מבין האפשרויות."
  },
  {
    "id": "q-g4-divnr-1",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$6{,}000:2=$",
    "options": [
      "$3{,}000$",
      "$300$",
      "$30{,}000$",
      "$3{,}600$"
    ],
    "correct_index": 0,
    "explanation": "$6:2=3$, ומשאירים את שלושת האפסים."
  },
  {
    "id": "q-g4-divnr-2",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לפי חוק הפילוג, $1{,}536:3=(1{,}500+30+6):3=500+10+2=$",
    "options": [
      "$512$",
      "$502$",
      "$520$",
      "$500$"
    ],
    "correct_index": 0,
    "explanation": "$500+10+2=512$."
  },
  {
    "id": "q-g4-divnr-3",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$9{,}000:3=$",
    "options": [
      "$3{,}000$",
      "$300$",
      "$30{,}000$",
      "$6{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$9:3=3$, ומשאירים את שלושת האפסים."
  },
  {
    "id": "q-g4-divnr-4",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כל מספר מחולק ב-$1$:",
    "options": [
      "נשאר אותו מספר",
      "שווה $0$",
      "שווה $1$",
      "גדול פי $2$"
    ],
    "correct_index": 0,
    "explanation": "חילוק ב-$1$ אינו משנה את המספר."
  },
  {
    "id": "q-g4-divnr-5",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מדוע אסור לחלק ב-$0$?",
    "options": [
      "אין מספר שכפול $0$ נותן תוצאה שאינה $0$",
      "כי $0$ הוא מספר קטן",
      "כי אין טעם בכך",
      "כי זה תמיד נותן $1$"
    ],
    "correct_index": 0,
    "explanation": "אם $a:0=b$ אז $b\\times0$ צריך להיות $a$, אבל כל מספר כפול $0$ הוא $0$."
  },
  {
    "id": "q-g4-divnr-6",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$8{,}000:\\square=20$. מהו $\\square$?",
    "options": [
      "$400$",
      "$40{,}000$",
      "$160{,}000$",
      "$4{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$8{,}000:400=20$."
  },
  {
    "id": "q-g4-divnr-7",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה משפט חילוק נותן מנה של $300$?",
    "options": [
      "$3{,}000:10$",
      "$300:100$",
      "$30:100$",
      "$3{,}000:100$"
    ],
    "correct_index": 0,
    "explanation": "$3{,}000:10=300$."
  },
  {
    "id": "q-g4-divnr-8",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהי המשמעות של \"חילוק להכלה\"?",
    "options": [
      "בודקים כמה פעמים מספר נכנס בתוך מספר אחר",
      "מחלקים כמות לחלקים שווים",
      "מחברים מספרים שוב ושוב",
      "מוצאים את השארית"
    ],
    "correct_index": 0,
    "explanation": "חילוק להכלה בודק כמה פעמים המחלק \"נכנס\" במחולק."
  },
  {
    "id": "q-g4-divnr-9",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהי המשמעות של \"חילוק לחלקים\"?",
    "options": [
      "מחלקים כמות לחלקים שווים",
      "בודקים כמה פעמים מספר נכנס במספר אחר",
      "מכפילים מספר בעצמו",
      "מוצאים סימן התחלקות"
    ],
    "correct_index": 0,
    "explanation": "חילוק לחלקים מחלק כמות נתונה למספר חלקים שווים."
  },
  {
    "id": "q-g4-divnr-10",
    "topic_id": "g4-div-no-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$84{,}000:4=(80{,}000:4)+(4{,}000:4)=20{,}000+1{,}000=$",
    "options": [
      "$21{,}000$",
      "$20{,}000$",
      "$24{,}000$",
      "$22{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$20{,}000+1{,}000=21{,}000$."
  },
  {
    "id": "q-g4-divr-1",
    "topic_id": "g4-div-remainder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$307:50=$",
    "options": [
      "$6$ שארית $7$",
      "$6$ שארית $0$",
      "$7$ שארית $6$",
      "$6$ שארית $50$"
    ],
    "correct_index": 0,
    "explanation": "$50\\times6=300$, ונשאר $7$."
  },
  {
    "id": "q-g4-divr-2",
    "topic_id": "g4-div-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בדיקה: מנה $\\times$ מחלק $+$ שארית $=$",
    "options": [
      "המחולק המקורי",
      "המחלק",
      "השארית בלבד",
      "אפס תמיד"
    ],
    "correct_index": 0,
    "explanation": "זו נוסחת הבדיקה הבסיסית של חילוק עם שארית."
  },
  {
    "id": "q-g4-divr-3",
    "topic_id": "g4-div-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$307$ תלמידים חוזרים באוטובוסים בני $50$ מקומות. כמה אוטובוסים צריך להזמין כדי שכולם ייסעו?",
    "options": [
      "$7$",
      "$6$",
      "$8$",
      "$307$"
    ],
    "correct_index": 0,
    "explanation": "$307:50=6$ שארית $7$, כך שצריך אוטובוס נוסף לשארית — סה\"כ $7$."
  },
  {
    "id": "q-g4-divr-4",
    "topic_id": "g4-div-remainder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "באותה שאלה (307 תלמידים, אוטובוסים בני 50, 7 אוטובוסים), כמה מקומות ריקים יישארו?",
    "options": [
      "$43$",
      "$7$",
      "$50$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "$7\\times50=350$ מקומות, $350-307=43$ ריקים."
  },
  {
    "id": "q-g4-divr-5",
    "topic_id": "g4-div-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "למורה היו $23$ עפרונות, וחילקה שווה בשווה ל-$4$ תלמידים. מה מספר העפרונות הגדול ביותר שכל תלמיד יכול לקבל?",
    "options": [
      "$5$",
      "$6$",
      "$4$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "$23:4=5$ שארית $3$."
  },
  {
    "id": "q-g4-divr-6",
    "topic_id": "g4-div-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באותה שאלה (23 עפרונות, 4 תלמידים), האם יישארו למורה עפרונות?",
    "options": [
      "כן, $3$ עפרונות",
      "לא, יתחלקו בדיוק",
      "כן, $5$ עפרונות",
      "כן, $4$ עפרונות"
    ],
    "correct_index": 0,
    "explanation": "השארית היא $3$."
  },
  {
    "id": "q-g4-divr-7",
    "topic_id": "g4-div-remainder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "נתון $81:5=16$ שארית $1$. בכמה צריך להגדיל את המחולק כדי לקבל מנה בלי שארית (הכי קרוב)?",
    "options": [
      "$4$ (כדי לקבל $85$)",
      "$1$",
      "$2$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "$85:5=17$ בדיוק, ולכן צריך להוסיף $4$."
  },
  {
    "id": "q-g4-divr-8",
    "topic_id": "g4-div-remainder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כשמחלקים $317$ ב-$10$, השארית היא $7$. איזה מהמספרים הבאים ייתן גם הוא שארית $7$ בחילוק ב-$10$?",
    "options": [
      "$427$",
      "$420$",
      "$425$",
      "$430$"
    ],
    "correct_index": 0,
    "explanation": "ספרת היחידות של $427$ היא $7$, בדיוק כמו השארית."
  },
  {
    "id": "q-g4-divr-9",
    "topic_id": "g4-div-remainder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה המשותף לכל המספרים שנותנים שארית $7$ בחילוק ב-$10$?",
    "options": [
      "ספרת היחידות שלהם היא $7$",
      "הם זוגיים",
      "הם מתחלקים ב-$7$",
      "סכום ספרותיהם הוא $7$"
    ],
    "correct_index": 0,
    "explanation": "שארית החילוק ב-$10$ שווה תמיד לספרת היחידות."
  },
  {
    "id": "q-g4-divr-10",
    "topic_id": "g4-div-remainder",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מלאי בית ספר: $650$ עפרונות מתחלקים בין $9$ כיתות בשווה. כמה עפרונות יישארו במחסן?",
    "options": [
      "$2$",
      "$0$",
      "$7$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$650:9=72$ שארית $2$."
  },
  {
    "id": "q-g4-div369-1",
    "topic_id": "g4-divisibility-369",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם $246$ מתחלק ב-$3$?",
    "options": [
      "כן, כי $2+4+6=12$ מתחלק ב-$3$",
      "לא",
      "רק ב-$9$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "סכום הספרות $12$ מתחלק ב-$3$."
  },
  {
    "id": "q-g4-div369-2",
    "topic_id": "g4-divisibility-369",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם $1{,}827$ מתחלק ב-$9$?",
    "options": [
      "כן, כי $1+8+2+7=18$ מתחלק ב-$9$",
      "לא",
      "רק ב-$3$",
      "רק ב-$6$"
    ],
    "correct_index": 0,
    "explanation": "סכום הספרות $18$ מתחלק ב-$9$."
  },
  {
    "id": "q-g4-div369-3",
    "topic_id": "g4-divisibility-369",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו סכום הספרות של $531$?",
    "options": [
      "$9$",
      "$5$",
      "$3$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "$5+3+1=9$."
  },
  {
    "id": "q-g4-div369-4",
    "topic_id": "g4-divisibility-369",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם $531$ מתחלק ב-$3$?",
    "options": [
      "כן, כי סכום הספרות ($9$) מתחלק ב-$3$",
      "לא",
      "רק ב-$9$",
      "רק ב-$2$"
    ],
    "correct_index": 0,
    "explanation": "סכום הספרות $9$ מתחלק ב-$3$."
  },
  {
    "id": "q-g4-div369-5",
    "topic_id": "g4-divisibility-369",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם $531$ מתחלק ב-$6$?",
    "options": [
      "לא, כי הוא אינו זוגי",
      "כן",
      "רק ב-$2$",
      "רק ב-$9$"
    ],
    "correct_index": 0,
    "explanation": "מתחלק ב-$6$ דורש התחלקות גם ב-$2$; $531$ אי-זוגי."
  },
  {
    "id": "q-g4-div369-6",
    "topic_id": "g4-divisibility-369",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק ב-$9$?",
    "options": [
      "$3{,}618$",
      "$3{,}617$",
      "$3{,}619$",
      "$3{,}620$"
    ],
    "correct_index": 0,
    "explanation": "$3+6+1+8=18$, מתחלק ב-$9$."
  },
  {
    "id": "q-g4-div369-7",
    "topic_id": "g4-divisibility-369",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים מתחלק ב-$6$?",
    "options": [
      "$924$",
      "$923$",
      "$925$",
      "$927$"
    ],
    "correct_index": 0,
    "explanation": "$924$ זוגי, וסכום ספרותיו ($15$) מתחלק ב-$3$."
  },
  {
    "id": "q-g4-div369-8",
    "topic_id": "g4-divisibility-369",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מספר שסכום ספרותיו הוא $21$ מתחלק ב:",
    "options": [
      "$3$ (אך לא בהכרח ב-$9$)",
      "$9$ תמיד",
      "$2$ תמיד",
      "$6$ תמיד"
    ],
    "correct_index": 0,
    "explanation": "$21$ מתחלק ב-$3$ אך לא ב-$9$."
  },
  {
    "id": "q-g4-div369-9",
    "topic_id": "g4-divisibility-369",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כשמחלקים $47$ ב-$3$, מה השארית (לפי סכום הספרות)?",
    "options": [
      "$2$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$4+7=11$, ו-$11:3=3$ שארית $2$."
  },
  {
    "id": "q-g4-div369-10",
    "topic_id": "g4-divisibility-369",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים אינו מתחלק לא ב-$3$ ולא ב-$9$?",
    "options": [
      "$100$",
      "$102$",
      "$108$",
      "$117$"
    ],
    "correct_index": 0,
    "explanation": "סכום הספרות של $100$ הוא $1$, שאינו מתחלק ב-$3$."
  },
  {
    "id": "q-g4-ooo-1",
    "topic_id": "g4-order-of-operations",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$12-2\\times3=$",
    "options": [
      "$6$",
      "$30$",
      "$10$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "כפל קודם: $2\\times3=6$, ואז $12-6=6$."
  },
  {
    "id": "q-g4-ooo-2",
    "topic_id": "g4-order-of-operations",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$(12-2)\\times3=$",
    "options": [
      "$30$",
      "$6$",
      "$10$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "סוגריים קודם: $12-2=10$, ואז $10\\times3=30$."
  },
  {
    "id": "q-g4-ooo-3",
    "topic_id": "g4-order-of-operations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$20+4\\times5=$",
    "options": [
      "$40$",
      "$120$",
      "$24$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times5=20$, ואז $20+20=40$."
  },
  {
    "id": "q-g4-ooo-4",
    "topic_id": "g4-order-of-operations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$(20+4)\\times5=$",
    "options": [
      "$120$",
      "$40$",
      "$24$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "$20+4=24$, ואז $24\\times5=120$."
  },
  {
    "id": "q-g4-ooo-5",
    "topic_id": "g4-order-of-operations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$100+20\\times50$ לעומת $(100+20)\\times50$ — מה נכון?",
    "options": [
      "הראשון קטן משמעותית מהשני",
      "הם שווים",
      "הראשון גדול מהשני",
      "אי אפשר לדעת בלי לחשב"
    ],
    "correct_index": 0,
    "explanation": "$100+20\\times50=1{,}100$, ואילו $(100+20)\\times50=6{,}000$."
  },
  {
    "id": "q-g4-ooo-6",
    "topic_id": "g4-order-of-operations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$18:3+2\\times4=$",
    "options": [
      "$14$",
      "$28$",
      "$10$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$18:3=6$ ו-$2\\times4=8$: $6+8=14$."
  },
  {
    "id": "q-g4-ooo-7",
    "topic_id": "g4-order-of-operations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$(18:3+2)\\times4=$",
    "options": [
      "$32$",
      "$14$",
      "$40$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$18:3=6$, $6+2=8$, $8\\times4=32$."
  },
  {
    "id": "q-g4-ooo-8",
    "topic_id": "g4-order-of-operations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בתרגיל ללא סוגריים שיש בו רק חיבור וחיסור, פותרים:",
    "options": [
      "לפי סדר הכתיבה, משמאל לימין",
      "תמיד את החיסור קודם",
      "תמיד את החיבור קודם",
      "אי אפשר לפתור"
    ],
    "correct_index": 0,
    "explanation": "פעולות מאותה \"רמה\" נפתרות משמאל לימין."
  },
  {
    "id": "q-g4-ooo-9",
    "topic_id": "g4-order-of-operations",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$5+3\\times(8-2\\times3)=$",
    "options": [
      "$11$",
      "$21$",
      "$14$",
      "$41$"
    ],
    "correct_index": 0,
    "explanation": "בתוך הסוגריים: $2\\times3=6$, $8-6=2$; ואז $3\\times2=6$; $5+6=11$."
  },
  {
    "id": "q-g4-ooo-10",
    "topic_id": "g4-order-of-operations",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בלי לחשב, סמנו: $20\\times300$ לעומת $20\\times3\\times100$",
    "options": [
      "שווים",
      "הראשון גדול יותר",
      "השני גדול יותר",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$300=3\\times100$, ולכן שני התרגילים שקולים."
  },
  {
    "id": "q-g4-frint-1",
    "topic_id": "g4-fractions-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מהשברים הבאים הוא שבר יחידה?",
    "options": [
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{5}{5}$",
      "$\\frac{5}{2}$"
    ],
    "correct_index": 0,
    "explanation": "שבר יחידה הוא שבר שהמונה שלו $1$."
  },
  {
    "id": "q-g4-frint-2",
    "topic_id": "g4-fractions-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו המונה בשבר $\\frac{3}{7}$?",
    "options": [
      "$3$",
      "$7$",
      "$10$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "המונה הוא המספר שמעל קו השבר."
  },
  {
    "id": "q-g4-frint-3",
    "topic_id": "g4-fractions-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו המכנה בשבר $\\frac{3}{7}$?",
    "options": [
      "$7$",
      "$3$",
      "$10$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "המכנה הוא המספר שמתחת לקו השבר."
  },
  {
    "id": "q-g4-frint-4",
    "topic_id": "g4-fractions-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השבר $\\frac{5}{5}$ שווה ל:",
    "options": [
      "$1$",
      "$5$",
      "$0$",
      "$\\frac{1}{5}$"
    ],
    "correct_index": 0,
    "explanation": "כאשר המונה שווה למכנה, השבר שווה ל-$1$."
  },
  {
    "id": "q-g4-frint-5",
    "topic_id": "g4-fractions-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השבר $\\frac{0}{4}$ שווה ל:",
    "options": [
      "$0$",
      "$4$",
      "$1$",
      "$\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "מונה $0$ אומר שלא נלקח אף חלק."
  },
  {
    "id": "q-g4-frint-6",
    "topic_id": "g4-fractions-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השבר $\\frac{7}{5}$:",
    "options": [
      "גדול מ-$1$",
      "קטן מ-$1$",
      "שווה $1$",
      "שווה $0$"
    ],
    "correct_index": 0,
    "explanation": "מונה גדול מהמכנה — השבר גדול מ-$1$."
  },
  {
    "id": "q-g4-frint-7",
    "topic_id": "g4-fractions-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהשברים הבאים גדול מ-$1$?",
    "options": [
      "$\\frac{9}{4}$",
      "$\\frac{3}{4}$",
      "$\\frac{4}{4}$",
      "$\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$9>4$, ולכן $\\frac{9}{4}>1$."
  },
  {
    "id": "q-g4-frint-8",
    "topic_id": "g4-fractions-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהשברים הבאים שווה בדיוק ל-$1$?",
    "options": [
      "$\\frac{6}{6}$",
      "$\\frac{6}{5}$",
      "$\\frac{5}{6}$",
      "$\\frac{0}{6}$"
    ],
    "correct_index": 0,
    "explanation": "מונה שווה למכנה."
  },
  {
    "id": "q-g4-frint-9",
    "topic_id": "g4-fractions-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מלבן מחולק ל-$5$ חלקים שווים, ו-$3$ חלקים צבועים. איזה שבר מייצג את החלק הצבוע?",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{5}{3}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{2}$"
    ],
    "correct_index": 0,
    "explanation": "$3$ מתוך $5$ חלקים צבועים."
  },
  {
    "id": "q-g4-frint-10",
    "topic_id": "g4-fractions-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהשברים הבאים אינו שבר יחידה?",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{1}{5}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{8}$"
    ],
    "correct_index": 0,
    "explanation": "המונה $2$, ולא $1$."
  },
  {
    "id": "q-g4-frmean-1",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי המשמעות של $\\frac{1}{5}$ מ-$15$ כדורים?",
    "options": [
      "מחלקים ל-$5$ חלקים שווים ובוחרים חלק אחד",
      "מכפילים $15$ ב-$5$",
      "מחלקים ל-$15$ חלקים",
      "מוסיפים $5$ כדורים"
    ],
    "correct_index": 0,
    "explanation": "שבר כחלק מכמות: מחלקים למכנה חלקים ובוחרים כמונה."
  },
  {
    "id": "q-g4-frmean-2",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$\\frac{1}{5}$ מ-$15$ שווה ל:",
    "options": [
      "$3$",
      "$5$",
      "$15$",
      "$75$"
    ],
    "correct_index": 0,
    "explanation": "$15:5=3$."
  },
  {
    "id": "q-g4-frmean-3",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$\\frac{1}{4}$ מ-$20$ שווה ל:",
    "options": [
      "$5$",
      "$4$",
      "$20$",
      "$80$"
    ],
    "correct_index": 0,
    "explanation": "$20:4=5$."
  },
  {
    "id": "q-g4-frmean-4",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$\\frac{3}{4}$ מ-$20$ שווה ל:",
    "options": [
      "$15$",
      "$5$",
      "$60$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "$20:4=5$, ו-$5\\times3=15$."
  },
  {
    "id": "q-g4-frmean-5",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם חצי מ-$10$ תפוחים שווה לחצי מ-$20$ תפוחים?",
    "options": [
      "לא, חצי מ-$10$ הוא $5$ וחצי מ-$20$ הוא $10$",
      "כן, שניהם שווים ל-$1$",
      "כן, שניהם שווים ל-$5$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "אותו שבר מכמויות שונות נותן כמויות חלקיות שונות."
  },
  {
    "id": "q-g4-frmean-6",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שלושה ילדים חילקו חבילת גבינה ואכלו את כולה, כל אחד חלק שווה. מהו החלק של כל ילד?",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{1}$",
      "$\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים שלם שווה ל-$3$ ילדים: כל אחד מקבל $\\frac{1}{3}$."
  },
  {
    "id": "q-g4-frmean-7",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בדוגמה \"חצי מקבוצה של $8$ כדורים\", מהו השלם?",
    "options": [
      "קבוצת ה-$8$ כדורים",
      "כדור אחד",
      "$4$ כדורים",
      "החצי עצמו"
    ],
    "correct_index": 0,
    "explanation": "השלם הוא הכמות המלאה שממנה לוקחים חלק."
  },
  {
    "id": "q-g4-frmean-8",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$\\frac{2}{3}$ מ-$18$ עפרונות שווה ל:",
    "options": [
      "$12$",
      "$9$",
      "$6$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "$18:3=6$, ו-$6\\times2=12$."
  },
  {
    "id": "q-g4-frmean-9",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יואב אכל חצי חבילת גבינה, ועידו ותומר אכלו את שאר החבילה שווה בשווה. מה החלק שכל אחד מעידו ותומר אכל?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{4}$"
    ],
    "correct_index": 0,
    "explanation": "נשאר חצי, שמתחלק שווה בשווה בין $2$ ילדים: כל אחד מקבל $\\frac{1}{4}$ מהחבילה."
  },
  {
    "id": "q-g4-frmean-10",
    "topic_id": "g4-fractions-meaning",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$\\frac{5}{6}$ מ-$24$ ילדים שווה ל:",
    "options": [
      "$20$",
      "$18$",
      "$4$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "$24:6=4$, ו-$4\\times5=20$."
  },
  {
    "id": "q-g4-frcmp-1",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה שבר יחידה גדול יותר: $\\frac{1}{4}$ או $\\frac{1}{8}$?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{8}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מכנה קטן יותר — כל חלק גדול יותר."
  },
  {
    "id": "q-g4-frcmp-2",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השלימו: $\\frac{1}{8}$ ___ $\\frac{1}{4}$",
    "options": [
      "$<$",
      "$>$",
      "$=$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מכנה גדול יותר ⟸ חלק קטן יותר."
  },
  {
    "id": "q-g4-frcmp-3",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "היכן ממוקם $\\frac{1}{3}$ על ישר המספרים בין $0$ ל-$1$?",
    "options": [
      "בשליש המרחק מ-$0$",
      "בדיוק באמצע",
      "קרוב ל-$1$",
      "בשלוש נקודות שונות"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{3}$ ממוקם שליש מהדרך מ-$0$ ל-$1$."
  },
  {
    "id": "q-g4-frcmp-4",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה שבר קרוב יותר ל-$\\frac{1}{2}$: $\\frac{2}{5}$ או $\\frac{1}{5}$?",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{1}{5}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{2}{5}$ קרוב יותר ל-$\\frac{1}{2}$."
  },
  {
    "id": "q-g4-frcmp-5",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדי להשוות $\\frac{3}{4}$ ו-$\\frac{7}{8}$ בשיטת ההשלמה לשלם, כמה חסר לכל אחד?",
    "options": [
      "ל-$\\frac{3}{4}$ חסר $\\frac{1}{4}$, ול-$\\frac{7}{8}$ חסר $\\frac{1}{8}$",
      "לשניהם חסר אותו הדבר",
      "ל-$\\frac{3}{4}$ חסר יותר מ-$\\frac{7}{8}$",
      "אין דרך להשוות כך"
    ],
    "correct_index": 0,
    "explanation": "משלימים כל שבר לשלם אחד ובודקים כמה חסר."
  },
  {
    "id": "q-g4-frcmp-6",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לפי השלמה לשלם, איזה מהשברים גדול יותר: $\\frac{3}{4}$ או $\\frac{7}{8}$?",
    "options": [
      "$\\frac{7}{8}$ (כי חסר לו פחות כדי להשלים לשלם)",
      "$\\frac{3}{4}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ל-$\\frac{7}{8}$ חסר רק $\\frac{1}{8}$, פחות מכפי שחסר ל-$\\frac{3}{4}$."
  },
  {
    "id": "q-g4-frcmp-7",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר גדול מ-$\\frac{1}{2}$?",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{5}$",
      "$\\frac{2}{6}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{3}{5}$ גדול מחצי, כי $3$ גדול מחצי מ-$5$."
  },
  {
    "id": "q-g4-frcmp-8",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "סדרו מהקטן לגדול: $\\frac{1}{2},\\frac{1}{6},\\frac{1}{3}$",
    "options": [
      "$\\frac{1}{6}<\\frac{1}{3}<\\frac{1}{2}$",
      "$\\frac{1}{2}<\\frac{1}{3}<\\frac{1}{6}$",
      "$\\frac{1}{3}<\\frac{1}{6}<\\frac{1}{2}$",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "ככל שהמכנה גדול יותר, השבר קטן יותר."
  },
  {
    "id": "q-g4-frcmp-9",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בהשוואה לחצי: $\\frac{5}{9}$ הוא:",
    "options": [
      "גדול מ-$\\frac{1}{2}$",
      "קטן מ-$\\frac{1}{2}$",
      "שווה ל-$\\frac{1}{2}$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "חצי מ-$9$ הוא $4.5$, ו-$5>4.5$."
  },
  {
    "id": "q-g4-frcmp-10",
    "topic_id": "g4-fractions-compare-numberline",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה שבר קרוב יותר ל-$1$: $\\frac{9}{10}$ או $\\frac{5}{6}$?",
    "options": [
      "$\\frac{9}{10}$ (חסר לו רק $\\frac{1}{10}$)",
      "$\\frac{5}{6}$ (חסר לו רק $\\frac{1}{6}$)",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{10}<\\frac{1}{6}$, ולכן ל-$\\frac{9}{10}$ חסר פחות."
  },
  {
    "id": "q-g4-parperp-1",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "ישרים מקבילים הם ישרים ש:",
    "options": [
      "לעולם לא נפגשים",
      "תמיד נפגשים בזווית ישרה",
      "נפגשים בנקודה אחת בלבד",
      "חופפים תמיד"
    ],
    "correct_index": 0,
    "explanation": "מקבילים לא נפגשים לעולם ואין להם נקודה משותפת."
  },
  {
    "id": "q-g4-parperp-2",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "ישרים מאונכים יוצרים ביניהם זווית של:",
    "options": [
      "$90°$",
      "$45°$",
      "$180°$",
      "$0°$"
    ],
    "correct_index": 0,
    "explanation": "מאונכים נחתכים ויוצרים זווית ישרה."
  },
  {
    "id": "q-g4-parperp-3",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה אנכים אפשר להעביר מנקודה מסוימת מחוץ לישר נתון, לאותו ישר?",
    "options": [
      "רק אחד",
      "שניים",
      "אינסוף",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "מכל נקודה מחוץ לישר יש רק אנך אחד לישר זה."
  },
  {
    "id": "q-g4-parperp-4",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה ישרים מקבילים לישר נתון אפשר להעביר דרך נקודה מסוימת מחוץ לו?",
    "options": [
      "רק אחד",
      "שניים",
      "אינסוף",
      "אף אחד"
    ],
    "correct_index": 0,
    "explanation": "דרך כל נקודה מחוץ לישר אפשר להעביר ישר מקביל אחד בלבד."
  },
  {
    "id": "q-g4-parperp-5",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במלבן, כמה זוגות של צלעות מקבילות יש?",
    "options": [
      "$2$",
      "$1$",
      "$4$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "במלבן יש שני זוגות צלעות נגדיות מקבילות."
  },
  {
    "id": "q-g4-parperp-6",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "במלבן, כל שתי צלעות סמוכות הן:",
    "options": [
      "מאונכות זו לזו",
      "מקבילות זו לזו",
      "חופפות זו לזו",
      "אינן קשורות זו לזו"
    ],
    "correct_index": 0,
    "explanation": "בכל פינה של מלבן נוצרת זווית ישרה."
  },
  {
    "id": "q-g4-parperp-7",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "המרחק בין שני ישרים מקבילים:",
    "options": [
      "קבוע לאורך כל הישר",
      "גדל ככל שמתרחקים",
      "קטן ככל שמתרחקים",
      "משתנה באקראי"
    ],
    "correct_index": 0,
    "explanation": "זו התכונה המגדירה ישרים מקבילים."
  },
  {
    "id": "q-g4-parperp-8",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם שני ישרים נחתכים אך לא יוצרים זווית ישרה, הם:",
    "options": [
      "לא מאונכים ולא מקבילים",
      "מאונכים",
      "מקבילים",
      "גם מאונכים וגם מקבילים"
    ],
    "correct_index": 0,
    "explanation": "ישרים נחתכים אינם מקבילים, וללא זווית ישרה גם אינם מאונכים."
  },
  {
    "id": "q-g4-parperp-9",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בטרפז שיש בו רק זוג אחד של צלעות מקבילות, כמה זוגות צלעות מקבילות יש בסך הכול?",
    "options": [
      "$1$",
      "$2$",
      "$0$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של טרפז."
  },
  {
    "id": "q-g4-parperp-10",
    "topic_id": "g4-parallel-perpendicular",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמשפטים הבאים נכון?",
    "options": [
      "אם שני ישרים מאונכים לאותו ישר שלישי, הם מקבילים זה לזה",
      "שני ישרים מאונכים תמיד חופפים",
      "ישרים מקבילים תמיד נחתכים בסוף",
      "אין קשר בין מאונכות למקבילות"
    ],
    "correct_index": 0,
    "explanation": "זהו עיקרון גאומטרי בסיסי הקושר מאונכות ומקבילות."
  },
  {
    "id": "q-g4-diag-1",
    "topic_id": "g4-diagonals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה אלכסונים יש במשולש?",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "בכל משולש כל הקודקודים סמוכים זה לזה — אין אלכסונים."
  },
  {
    "id": "q-g4-diag-2",
    "topic_id": "g4-diagonals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה אלכסונים יש במרובע?",
    "options": [
      "$2$",
      "$1$",
      "$0$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "במרובע יש בדיוק $2$ אלכסונים."
  },
  {
    "id": "q-g4-diag-3",
    "topic_id": "g4-diagonals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה אלכסונים יש במחומש?",
    "options": [
      "$5$",
      "$2$",
      "$9$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "במחומש (5 צלעות) יש $5$ אלכסונים."
  },
  {
    "id": "q-g4-diag-4",
    "topic_id": "g4-diagonals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה אלכסונים יש במשושה?",
    "options": [
      "$9$",
      "$5$",
      "$6$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "במשושה (6 צלעות) יש $9$ אלכסונים."
  },
  {
    "id": "q-g4-diag-5",
    "topic_id": "g4-diagonals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אלכסון מחבר:",
    "options": [
      "שני קודקודים שאינם סמוכים",
      "שתי צלעות סמוכות",
      "שני קודקודים סמוכים",
      "מרכז הצורה לקודקוד"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של אלכסון."
  },
  {
    "id": "q-g4-diag-6",
    "topic_id": "g4-diagonals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "במצולע קמור, האלכסונים נמצאים:",
    "options": [
      "בתוך המצולע",
      "תמיד מחוץ למצולע",
      "חלקם בפנים וחלקם בחוץ תמיד",
      "על הצלעות"
    ],
    "correct_index": 0,
    "explanation": "במצולע קמור כל האלכסונים נמצאים בתוכו."
  },
  {
    "id": "q-g4-diag-7",
    "topic_id": "g4-diagonals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "במרובע לא קמור מסוים, אחד האלכסונים עשוי להיות:",
    "options": [
      "מחוץ למצולע (כולו או בחלקו)",
      "תמיד בתוך המצולע",
      "שווה לצלע",
      "לא קיים כלל"
    ],
    "correct_index": 0,
    "explanation": "במצולעים לא קמורים חלק מהאלכסונים יכולים לצאת החוצה."
  },
  {
    "id": "q-g4-diag-8",
    "topic_id": "g4-diagonals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה אלכסונים יוצאים מקודקוד אחד של מחומש?",
    "options": [
      "$2$",
      "$1$",
      "$5$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "מכל קודקוד יוצאים אלכסונים לכל הקודקודים חוץ מעצמו ומשני שכניו: $5-3=2$."
  },
  {
    "id": "q-g4-diag-9",
    "topic_id": "g4-diagonals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה אלכסונים יוצאים מקודקוד אחד של משושה?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "$6-3=3$."
  },
  {
    "id": "q-g4-diag-10",
    "topic_id": "g4-diagonals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "באיזה מרובע האלכסון יכול לשמש גם כציר סימטריה קווית?",
    "options": [
      "מעוין",
      "טרפז כללי",
      "מקבילית כללית (לא ריבוע)",
      "אף אחד מהם"
    ],
    "correct_index": 0,
    "explanation": "באלכסון של מעוין יש סימטריה קווית."
  },
  {
    "id": "q-g4-quadx-1",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "באיזה מרובע כל הצלעות שוות וכל הזוויות ישרות?",
    "options": [
      "ריבוע",
      "מלבן",
      "מעוין",
      "טרפז"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של ריבוע."
  },
  {
    "id": "q-g4-quadx-2",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "באיזה מרובע צלעות נגדיות שוות ומקבילות וכל הזוויות ישרות, אך לא כל הצלעות בהכרח שוות?",
    "options": [
      "מלבן",
      "ריבוע",
      "מעוין",
      "טרפז"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של מלבן."
  },
  {
    "id": "q-g4-quadx-3",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באיזה מרובע כל הצלעות שוות אך הזוויות אינן בהכרח ישרות?",
    "options": [
      "מעוין",
      "ריבוע",
      "מלבן",
      "טרפז"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של מעוין."
  },
  {
    "id": "q-g4-quadx-4",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה מייחד טרפז משאר המרובעים שנלמדו?",
    "options": [
      "רק זוג אחד של צלעות מקבילות",
      "כל הצלעות שוות",
      "כל הזוויות ישרות",
      "אין לו אלכסונים"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של טרפז."
  },
  {
    "id": "q-g4-quadx-5",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "באיזה מרובע האלכסונים תמיד שווים זה לזה?",
    "options": [
      "מלבן (וריבוע כמקרה פרטי)",
      "מעוין",
      "טרפז",
      "מקבילית כללית"
    ],
    "correct_index": 0,
    "explanation": "במלבן (ובריבוע) האלכסונים שווים."
  },
  {
    "id": "q-g4-len-1",
    "topic_id": "g4-length-units",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$1$ ק\"מ שווה ל:",
    "options": [
      "$1{,}000$ מ'",
      "$100$ מ'",
      "$10$ מ'",
      "$10{,}000$ מ'"
    ],
    "correct_index": 0,
    "explanation": "$1$ ק\"מ $=1{,}000$ מטר."
  },
  {
    "id": "q-g4-len-2",
    "topic_id": "g4-length-units",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$1$ מ' שווה ל:",
    "options": [
      "$100$ ס\"מ",
      "$10$ ס\"מ",
      "$1{,}000$ ס\"מ",
      "$1$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$1$ מטר $=100$ ס\"מ."
  },
  {
    "id": "q-g4-len-3",
    "topic_id": "g4-length-units",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$1$ ס\"מ שווה ל:",
    "options": [
      "$10$ מ\"מ",
      "$100$ מ\"מ",
      "$1$ מ\"מ",
      "$1{,}000$ מ\"מ"
    ],
    "correct_index": 0,
    "explanation": "$1$ ס\"מ $=10$ מ\"מ."
  },
  {
    "id": "q-g4-len-4",
    "topic_id": "g4-length-units",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$3$ מ' שווים ל:",
    "options": [
      "$300$ ס\"מ",
      "$30$ ס\"מ",
      "$3{,}000$ ס\"מ",
      "$3$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$3\\times100=300$."
  },
  {
    "id": "q-g4-len-5",
    "topic_id": "g4-length-units",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$5{,}000$ מ' שווים ל:",
    "options": [
      "$5$ ק\"מ",
      "$50$ ק\"מ",
      "$500$ ק\"מ",
      "$0.5$ ק\"מ"
    ],
    "correct_index": 0,
    "explanation": "$5{,}000:1{,}000=5$."
  },
  {
    "id": "q-g4-len-6",
    "topic_id": "g4-length-units",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$2$ דצ\"מ שווים ל:",
    "options": [
      "$20$ ס\"מ",
      "$2$ ס\"מ",
      "$200$ ס\"מ",
      "$0.2$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$1$ דצ\"מ $=10$ ס\"מ, ולכן $2\\times10=20$."
  },
  {
    "id": "q-g4-len-7",
    "topic_id": "g4-length-units",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזו מהאפשרויות הבאות היא אומדן סביר לגובה דלת כניסה לכיתה?",
    "options": [
      "$200$ ס\"מ",
      "$2$ ק\"מ",
      "$20$ מ'",
      "$2$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$200$ ס\"מ הם $2$ מטר, אומדן סביר לגובה דלת."
  },
  {
    "id": "q-g4-len-8",
    "topic_id": "g4-length-units",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזו מהאפשרויות הבאות היא אומדן סביר לאורך עיפרון?",
    "options": [
      "$15$ ס\"מ",
      "$15$ מ'",
      "$15$ ק\"מ",
      "$15$ מ\"מ"
    ],
    "correct_index": 0,
    "explanation": "עיפרון רגיל אורכו בסביבות $15$ ס\"מ."
  },
  {
    "id": "q-g4-len-9",
    "topic_id": "g4-length-units",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה ס\"מ הם $2$ מ' ו-$5$ ס\"מ?",
    "options": [
      "$205$ ס\"מ",
      "$25$ ס\"מ",
      "$250$ ס\"מ",
      "$2{,}005$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$2$ מ' $=200$ ס\"מ, ועוד $5$ ס\"מ: $205$ ס\"מ."
  },
  {
    "id": "q-g4-len-10",
    "topic_id": "g4-length-units",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה מ\"מ יש ב-$4$ ס\"מ?",
    "options": [
      "$40$",
      "$4$",
      "$400$",
      "$0.4$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times10=40$."
  },
  {
    "id": "q-g4-boxsa-1",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לתיבה יש:",
    "options": [
      "$6$ פאות מלבניות",
      "$4$ פאות",
      "$8$ פאות",
      "$5$ פאות"
    ],
    "correct_index": 0,
    "explanation": "לתיבה יש בדיוק $6$ פאות."
  },
  {
    "id": "q-g4-boxsa-2",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "קובייה היא תיבה שבה:",
    "options": [
      "כל הפאות ריבועים זהים",
      "יש רק $3$ פאות",
      "אין פאות מלבניות",
      "כל הפאות משולשים"
    ],
    "correct_index": 0,
    "explanation": "קובייה היא מקרה פרטי של תיבה."
  },
  {
    "id": "q-g4-boxsa-3",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המושג \"מקצוע\" בתיבה מתאר:",
    "options": [
      "קו המפגש בין שתי פאות",
      "נקודת מפגש של שלושה מקצועות",
      "המשטח השטוח",
      "נפח התיבה"
    ],
    "correct_index": 0,
    "explanation": "מקצוע הוא הקו שבו נפגשות שתי פאות."
  },
  {
    "id": "q-g4-boxsa-4",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המושג \"קודקוד\" בתיבה מתאר:",
    "options": [
      "נקודה שבה נפגשים שלושה מקצועות",
      "קו מפגש בין שתי פאות",
      "משטח שטוח של התיבה",
      "האורך של התיבה"
    ],
    "correct_index": 0,
    "explanation": "קודקוד הוא נקודה — הפינה שבה נפגשים שלושה מקצועות (ושלוש פאות)."
  },
  {
    "id": "q-g4-boxsa-5",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זוגות פאות זהות יש בתיבה?",
    "options": [
      "$3$",
      "$6$",
      "$2$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "בתיבה יש $3$ זוגות פאות זהות (מנוגדות)."
  },
  {
    "id": "q-g4-boxsa-6",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בתיבה שאורכה $5$, רוחבה $3$ וגובהה $2$, מה שטח זוג הפאות $5\\times3$ (שתי הפאות יחד)?",
    "options": [
      "$30$",
      "$15$",
      "$10$",
      "$60$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times(5\\times3)=30$."
  },
  {
    "id": "q-g4-boxsa-7",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באותה תיבה ($5\\times3\\times2$), מה שטח זוג הפאות $3\\times2$ (שתי הפאות יחד)?",
    "options": [
      "$12$",
      "$6$",
      "$8$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times(3\\times2)=12$."
  },
  {
    "id": "q-g4-boxsa-8",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו שטח הפנים הכולל של תיבה שאורכה $5$, רוחבה $3$ וגובהה $2$?",
    "options": [
      "$62$",
      "$30$",
      "$60$",
      "$31$"
    ],
    "correct_index": 0,
    "explanation": "$30+20+12=62$."
  },
  {
    "id": "q-g4-boxsa-9",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו שטח הפנים של קובייה שצלעה $4$?",
    "options": [
      "$96$",
      "$64$",
      "$16$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times4^2=6\\times16=96$."
  },
  {
    "id": "q-g4-boxsa-10",
    "topic_id": "g4-boxes-surface-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "תיבה שאורכה $6$, רוחבה $4$ וגובהה $3$. מה שטח הפנים שלה?",
    "options": [
      "$108$",
      "$72$",
      "$36$",
      "$96$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times(6\\times4)+2\\times(6\\times3)+2\\times(4\\times3)=48+36+24=108$."
  },
  {
    "id": "q-g4-time-1",
    "topic_id": "g4-time-measurement",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה חודשים יש בשנה בלוח השנה הלועזי?",
    "options": [
      "$12$",
      "$10$",
      "$13$",
      "$52$"
    ],
    "correct_index": 0,
    "explanation": "בלוח השנה הלועזי יש $12$ חודשים."
  },
  {
    "id": "q-g4-time-2",
    "topic_id": "g4-time-measurement",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה ימים יש בשבוע?",
    "options": [
      "$7$",
      "$5$",
      "$10$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "בשבוע יש $7$ ימים."
  },
  {
    "id": "q-g4-time-3",
    "topic_id": "g4-time-measurement",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$3$ שבועות שווים ל:",
    "options": [
      "$21$ ימים",
      "$14$ ימים",
      "$30$ ימים",
      "$3$ ימים"
    ],
    "correct_index": 0,
    "explanation": "$3\\times7=21$."
  },
  {
    "id": "q-g4-time-4",
    "topic_id": "g4-time-measurement",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$3$ שבועות ו-$4$ ימים שווים בסך הכול ל:",
    "options": [
      "$25$ ימים",
      "$21$ ימים",
      "$28$ ימים",
      "$24$ ימים"
    ],
    "correct_index": 0,
    "explanation": "$3\\times7+4=25$."
  },
  {
    "id": "q-g4-time-5",
    "topic_id": "g4-time-measurement",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$25$ ימים שווים ל:",
    "options": [
      "$3$ שבועות ו-$4$ ימים",
      "$4$ שבועות ו-$3$ ימים",
      "$2$ שבועות ו-$11$ ימים",
      "$3$ שבועות בדיוק"
    ],
    "correct_index": 0,
    "explanation": "$25:7=3$ שארית $4$."
  },
  {
    "id": "q-g4-time-6",
    "topic_id": "g4-time-measurement",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לוח השנה העברי מבוסס בעיקר על:",
    "options": [
      "מחזור הירח",
      "מחזור השמש בלבד",
      "מספר קבוע של ימים בחודש",
      "מחזור כוכבי הלכת"
    ],
    "correct_index": 0,
    "explanation": "לוח השנה העברי הוא לוח ירחי (עם עיבור)."
  },
  {
    "id": "q-g4-time-7",
    "topic_id": "g4-time-measurement",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$40$ ימים שווים ל:",
    "options": [
      "$5$ שבועות ו-$5$ ימים",
      "$5$ שבועות בדיוק",
      "$4$ שבועות ו-$12$ ימים",
      "$6$ שבועות"
    ],
    "correct_index": 0,
    "explanation": "$40:7=5$ שארית $5$."
  },
  {
    "id": "q-g4-time-8",
    "topic_id": "g4-time-measurement",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פעילות נמשכת $2$ שבועות ו-$3$ ימים. כמה ימים זה בסך הכול?",
    "options": [
      "$17$",
      "$14$",
      "$21$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times7+3=17$."
  },
  {
    "id": "q-g4-time-9",
    "topic_id": "g4-time-measurement",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה שבועות מלאים יש ב-$50$ ימים?",
    "options": [
      "$7$",
      "$8$",
      "$6$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$50:7=7$ שארית $1$."
  },
  {
    "id": "q-g4-time-10",
    "topic_id": "g4-time-measurement",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה ההבדל העיקרי בין לוח השנה הלועזי ללוח השנה העברי?",
    "options": [
      "הלועזי מבוסס על השמש, העברי משלב את הירח (עם עיבור)",
      "אין הבדל כלל",
      "בעברי יש תמיד $365$ ימים",
      "בלועזי יש חודש עיבור"
    ],
    "correct_index": 0,
    "explanation": "זהו ההבדל המרכזי בין שני הלוחות."
  },
  {
    "id": "q-g4-tbar-1",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בטבלה, כדי למצוא ערך מסוים:",
    "options": [
      "מאתרים את השורה והעמודה המתאימות",
      "מסתכלים רק בעמודה הראשונה",
      "סופרים את כל השורות",
      "מסתכלים רק בכותרת"
    ],
    "correct_index": 0,
    "explanation": "הערך נמצא במפגש שורה-עמודה."
  },
  {
    "id": "q-g4-tbar-2",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות, עמודה גבוהה יותר מייצגת:",
    "options": [
      "כמות גדולה יותר",
      "כמות קטנה יותר",
      "אותה כמות תמיד",
      "אין קשר לכמות"
    ],
    "correct_index": 0,
    "explanation": "גובה העמודה משקף את הכמות."
  },
  {
    "id": "q-g4-tbar-3",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "דיאגרמת עמודות כפולה משמשת כדי:",
    "options": [
      "להשוות שתי קבוצות נתונים באותו גרף",
      "להציג רק קבוצה אחת",
      "להראות רק ממוצע",
      "לחשב שטח"
    ],
    "correct_index": 0,
    "explanation": "עמודות כפולות מציגות שתי קבוצות זו לצד זו."
  },
  {
    "id": "q-g4-tbar-4",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם הציר האנכי של דיאגרמת עמודות לא מתחיל ב-$0$, זה עלול:",
    "options": [
      "לגרום להבדלים להיראות גדולים או קטנים מכפי שהם באמת",
      "לא לשנות דבר",
      "לגרום לגרף להיות מדויק יותר",
      "להוסיף נתונים חסרים"
    ],
    "correct_index": 0,
    "explanation": "זו הטיה נפוצה בהצגת נתונים."
  },
  {
    "id": "q-g4-tbar-5",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות כפולה המשווה בין שתי כיתות בקטגוריית \"בנים\", מה ניתן לדעת?",
    "options": [
      "את מספר הבנים בכל כיתה בנפרד",
      "רק את הסך הכול משתי הכיתות",
      "רק אם יש יותר בנות או בנים",
      "שום דבר בלי לחשב"
    ],
    "correct_index": 0,
    "explanation": "כל עמודה מייצגת נתון נפרד לכל קבוצה."
  },
  {
    "id": "q-g4-tbar-6",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בטבלה עם $3$ שורות ו-$4$ עמודות (לא כולל כותרות), כמה תאי נתונים יש?",
    "options": [
      "$12$",
      "$7$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$3\\times4=12$."
  },
  {
    "id": "q-g4-tbar-7",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדי לאסוף נתונים רלוונטיים לכיתה, אפשר להשתמש ב:",
    "options": [
      "שאלון או תצפית",
      "ניחוש בלבד",
      "חישוב אקראי",
      "המצאה"
    ],
    "correct_index": 0,
    "explanation": "שאלון ותצפית הן שיטות איסוף נתונים מהימנות."
  },
  {
    "id": "q-g4-tbar-8",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות המציגה מכירות בחמישה ימים, איך יודעים באיזה יום נמכר הכי הרבה?",
    "options": [
      "מחפשים את העמודה הגבוהה ביותר",
      "מחפשים את העמודה הנמוכה ביותר",
      "סופרים את כל העמודות",
      "מסתכלים בציר האופקי בלבד"
    ],
    "correct_index": 0,
    "explanation": "העמודה הגבוהה ביותר מייצגת את הכמות הגדולה ביותר."
  },
  {
    "id": "q-g4-tbar-9",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בטבלה המציגה מכירות בשלושה חודשים, כדי למצוא את הסך הכול, יש:",
    "options": [
      "לחבר את כל הערכים בטבלה",
      "לקחת רק את הערך הגבוה ביותר",
      "לחלק בשלושה",
      "להתעלם מהחודש האמצעי"
    ],
    "correct_index": 0,
    "explanation": "הסך הכול הוא סכום כל הערכים."
  },
  {
    "id": "q-g4-tbar-10",
    "topic_id": "g4-data-tables-bars",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מדוע כדאי לבדוק אם הציר האנכי בדיאגרמת עמודות מתחיל ב-$0$?",
    "options": [
      "כדי לא להיטעות לגבי גודל ההבדלים בין העמודות",
      "כי זה חוק שאסור לשבור",
      "כדי שהגרף ייראה יפה יותר",
      "זה לא משנה בכלל"
    ],
    "correct_index": 0,
    "explanation": "ציר שלא מתחיל ב-$0$ עלול להטעות לגבי גודל ההבדלים."
  },
  {
    "id": "q-g4-pictpie-1",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בפיקטוגרם שבו סמל אחד מייצג $10$ בקבוקים, אם רואים $3$ סמלים, כמה בקבוקים יש?",
    "options": [
      "$30$",
      "$3$",
      "$13$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$3\\times10=30$."
  },
  {
    "id": "q-g4-pictpie-2",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בפיקטוגרם, אם רואים $2$ סמלים וחצי סמל (כל סמל $=10$), כמה יש בסך הכול?",
    "options": [
      "$25$",
      "$20$",
      "$21$",
      "$30$"
    ],
    "correct_index": 0,
    "explanation": "$2\\times10+5=25$."
  },
  {
    "id": "q-g4-pictpie-3",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "דיאגרמת עוגה מציגה מידע על:",
    "options": [
      "חלוקת השלם לחלקים",
      "שכיחויות ערכים שונים לאורך זמן",
      "מספר מוחלט בלבד ללא הקשר",
      "אין לה שימוש מיוחד"
    ],
    "correct_index": 0,
    "explanation": "עוגה מציגה כיצד השלם מתחלק לקטגוריות."
  },
  {
    "id": "q-g4-pictpie-4",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בדיאגרמת עוגה, ככל שה\"פרוסה\" גדולה יותר:",
    "options": [
      "החלק שהיא מייצגת גדול יותר",
      "החלק שהיא מייצגת קטן יותר",
      "אין קשר לגודל החלק",
      "היא תמיד שווה לחצי"
    ],
    "correct_index": 0,
    "explanation": "גודל הפרוסה משקף את גודל החלק היחסי."
  },
  {
    "id": "q-g4-pictpie-5",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בדיאגרמת עוגה, $60$ תלמידים הצביעו \"בעד\" וזה מהווה חצי מהעוגה. כמה תלמידים השתתפו בסך הכול?",
    "options": [
      "$120$",
      "$60$",
      "$30$",
      "$90$"
    ],
    "correct_index": 0,
    "explanation": "אם $60$ הם חצי, הסך הכול הוא $120$."
  },
  {
    "id": "q-g4-pictpie-6",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדי לדעת כמות מדויקת מתוך דיאגרמת עוגה, צריך לדעת גם:",
    "options": [
      "את סך כל הנתונים",
      "רק את הצבעים",
      "רק את מספר הפרוסות",
      "דבר נוסף אינו נדרש"
    ],
    "correct_index": 0,
    "explanation": "עוגה מציגה יחס בלבד, ולכן צריך גם את הסך הכול."
  },
  {
    "id": "q-g4-pictpie-7",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "דיאגרמת עוגה מראה שנטע קיבלה רבע מהקולות מתוך $80$ קולות בסך הכול. כמה קולות קיבלה נטע?",
    "options": [
      "$20$",
      "$40$",
      "$4$",
      "$60$"
    ],
    "correct_index": 0,
    "explanation": "$80:4=20$."
  },
  {
    "id": "q-g4-pictpie-8",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "ההבדל העיקרי בין דיאגרמת עוגה לדיאגרמת עמודות הוא:",
    "options": [
      "עוגה מציגה חלוקת שלם, עמודות מציגות שכיחויות",
      "אין הבדל בכלל",
      "עמודות תמיד מדויקות יותר",
      "עוגה משמשת רק למספרים שליליים"
    ],
    "correct_index": 0,
    "explanation": "אלו שני סוגי מידע שונים לגמרי."
  },
  {
    "id": "q-g4-pictpie-9",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בפיקטוגרם שבו סמל אחד מייצג $5$ ילדים, כמה סמלים נדרשים כדי להציג $23$ ילדים?",
    "options": [
      "$4$ סמלים ו-$\\frac{3}{5}$ מסמל נוסף",
      "$5$ סמלים שלמים",
      "$23$ סמלים",
      "$4$ סמלים שלמים בלבד"
    ],
    "correct_index": 0,
    "explanation": "$23:5=4$ שארית $3$, ולכן צריך גם חלק סמל נוסף."
  },
  {
    "id": "q-g4-pictpie-10",
    "topic_id": "g4-data-pictograph-pie",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בדיאגרמת עוגה, קטגוריה אחת תופסת רבע מהעוגה ומייצגת $45$ תלמידים. כמה תלמידים בסך הכול?",
    "options": [
      "$180$",
      "$90$",
      "$135$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "$45\\times4=180$."
  },
  {
    "id": "q-g4-lnx-1",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כיצד כותבים במילים את המספר $324{,}500$?",
    "options": [
      "שלוש מאות עשרים וארבעה אלף וחמש מאות",
      "שלושים ושניים אלף וארבע מאות וחמישים",
      "שלוש מאות עשרים וארבעה",
      "שלושת אלפים מאתיים וחמישים"
    ],
    "correct_index": 0,
    "explanation": "מפרקים לקבוצת האלפים (324) ולקבוצת היחידות (500)."
  },
  {
    "id": "q-g4-lnx-2",
    "topic_id": "g4-large-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השלימו את סימן היחס המתאים: $752{,}300$ ___ $752{,}299$",
    "options": [
      "$>$",
      "$<$",
      "$=$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $752{,}300$ גדול יותר."
  },
  {
    "id": "q-g4-lnx-3",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מספר נכתב נכון בקבוצות של 3 ספרות המופרדות בפסיק: $1250000$?",
    "options": [
      "$1{,}250{,}000$",
      "$12{,}500{,}00$",
      "$1{,}25{,}0000$",
      "$125{,}0000$"
    ],
    "correct_index": 0,
    "explanation": "מפרידים בפסיק כל 3 ספרות החל מהיחידות."
  },
  {
    "id": "q-g4-lnx-4",
    "topic_id": "g4-large-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה גדול יותר: $99{,}999$ או $100{,}000$?",
    "options": [
      "$100{,}000$, כי יש לו יותר ספרות",
      "$99{,}999$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מספר עם יותר ספרות תמיד גדול יותר (בהנחה שאין אפסים מובילים)."
  },
  {
    "id": "q-g4-lnx-5",
    "topic_id": "g4-large-numbers",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "האם קיים מספר שהוא הגדול ביותר מכולם?",
    "options": [
      "לא, תמיד אפשר להוסיף עוד $1$",
      "כן, זה מיליון",
      "כן, זה טריליון",
      "כן, כל מספר בן $7$ ספרות"
    ],
    "correct_index": 0,
    "explanation": "לכל מספר אפשר להוסיף $1$ ולקבל מספר גדול יותר."
  },
  {
    "id": "q-g4-frx-1",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{2}+\\frac{1}{4}$",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{2}{6}$",
      "$\\frac{1}{6}$",
      "$\\frac{2}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{2}=\\frac{2}{4}$, ו-$\\frac{2}{4}+\\frac{1}{4}=\\frac{3}{4}$."
  },
  {
    "id": "q-g4-frx-2",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{1}{3}+\\frac{1}{6}$",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{2}{9}$",
      "$\\frac{1}{9}$",
      "$\\frac{2}{6}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{3}=\\frac{2}{6}$, ו-$\\frac{2}{6}+\\frac{1}{6}=\\frac{3}{6}=\\frac{1}{2}$."
  },
  {
    "id": "q-g4-frx-3",
    "topic_id": "g4-fractions-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי המשמעות של $3\\times\\frac{2}{5}$ כחיבור חוזר?",
    "options": [
      "$\\frac{2}{5}+\\frac{2}{5}+\\frac{2}{5}$",
      "$\\frac{2}{5}\\times\\frac{2}{5}\\times\\frac{2}{5}$",
      "$\\frac{2}{5}+3$",
      "$\\frac{6}{15}$"
    ],
    "correct_index": 0,
    "explanation": "כפל שלם בשבר הוא חיבור חוזר של השבר."
  },
  {
    "id": "q-g4-frx-4",
    "topic_id": "g4-fractions-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פתרו: $1>\\frac{\\square}{5}+\\frac{1}{5}$. איזה ערך של $\\square$ אינו מתאים?",
    "options": [
      "$4$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "אם $\\square=4$: $\\frac{4}{5}+\\frac{1}{5}=1$, וזה לא קטן מ-$1$ ממש."
  },
  {
    "id": "q-g4-frx-5",
    "topic_id": "g4-fractions-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חשבו: $\\frac{2}{3}+\\frac{1}{6}$",
    "options": [
      "$\\frac{5}{6}$",
      "$\\frac{3}{9}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{6}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{2}{3}=\\frac{4}{6}$, ו-$\\frac{4}{6}+\\frac{1}{6}=\\frac{5}{6}$."
  },
  {
    "id": "q-g5-frmodel-1",
    "topic_id": "g5-fractions-models",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה משפט נכון לגבי ייצוג שברים?",
    "options": [
      "אפשר לייצג את אותו שבר במודל עוגה, מודל מלבני או רצועת שברים",
      "כל שבר אפשר לייצג רק במודל עוגה",
      "מודל מלבני מתאים רק לשברי יחידה",
      "רצועת שברים משמשת רק למספרים שלמים"
    ],
    "correct_index": 0,
    "explanation": "אותו שבר אפשר לייצג בכמה מודלים חזותיים שונים."
  },
  {
    "id": "q-g5-frmodel-2",
    "topic_id": "g5-fractions-models",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "באיזה מודל משתמשים כשמחלקים עיגול לחלקים שווים?",
    "options": [
      "מודל עוגה",
      "מודל מלבני",
      "רצועת שברים",
      "ישר מספרים בלבד"
    ],
    "correct_index": 0,
    "explanation": "עיגול מחולק לחלקים הוא מודל \"עוגה\"."
  },
  {
    "id": "q-g5-frmodel-3",
    "topic_id": "g5-fractions-models",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "היכן ממוקם השבר $\\frac{7}{4}$ על ישר המספרים?",
    "options": [
      "בין $1$ ל-$2$",
      "בין $0$ ל-$1$",
      "בין $2$ ל-$3$",
      "בדיוק על $2$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{7}{4}=1.75$, נמצא בין $1$ ל-$2$."
  },
  {
    "id": "q-g5-frmodel-4",
    "topic_id": "g5-fractions-models",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "היכן ממוקם השבר $\\frac{9}{2}$ על ישר המספרים?",
    "options": [
      "בין $4$ ל-$5$",
      "בין $3$ ל-$4$",
      "בין $2$ ל-$3$",
      "בדיוק על $5$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{9}{2}=4.5$, נמצא בין $4$ ל-$5$."
  },
  {
    "id": "q-g5-frmodel-5",
    "topic_id": "g5-fractions-models",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השבר $\\frac{11}{3}$ קרוב יותר ל:",
    "options": [
      "$4$",
      "$3$",
      "$2$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{11}{3}\\approx3.67$, קרוב יותר ל-$4$."
  },
  {
    "id": "q-g5-frmodel-6",
    "topic_id": "g5-fractions-models",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר ממוקם בדיוק על הנקודה $2$ על ישר המספרים?",
    "options": [
      "$\\frac{8}{4}$",
      "$\\frac{7}{4}$",
      "$\\frac{9}{4}$",
      "$\\frac{6}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{8}{4}=2$."
  },
  {
    "id": "q-g5-frmodel-7",
    "topic_id": "g5-fractions-models",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה משותף לכל השברים שגדולים מ-$1$ על ישר המספרים?",
    "options": [
      "המונה שלהם גדול מהמכנה",
      "הם תמיד קטנים מ-$2$",
      "הם תמיד שברי יחידה",
      "אין להם ייצוג על הישר"
    ],
    "correct_index": 0,
    "explanation": "שבר גדול מ-$1$ הוא בדיוק שבר שהמונה שלו גדול מהמכנה."
  },
  {
    "id": "q-g5-frmodel-8",
    "topic_id": "g5-fractions-models",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בין השברים $\\frac{1}{2}$ ו-$\\frac{2}{3}$ על ישר המספרים, איזה שבר יכול להיות ביניהם?",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{4}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{2}=0.5$, $\\frac{2}{3}\\approx0.67$, ו-$\\frac{3}{5}=0.6$ נמצא ביניהם."
  },
  {
    "id": "q-g5-frmodel-9",
    "topic_id": "g5-fractions-models",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה שברים אפשר למצוא בין $\\frac{1}{3}$ ל-$\\frac{1}{2}$ על ישר המספרים?",
    "options": [
      "אינסוף",
      "אף אחד",
      "בדיוק אחד",
      "בדיוק שניים"
    ],
    "correct_index": 0,
    "explanation": "בין כל שני שברים שונים יש תמיד אינסוף שברים נוספים."
  },
  {
    "id": "q-g5-frmodel-10",
    "topic_id": "g5-fractions-models",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "השבר $2\\frac{1}{3}$ ממוקם על ישר המספרים:",
    "options": [
      "בין $2$ ל-$3$, קרוב יותר ל-$2$",
      "בין $1$ ל-$2$",
      "בדיוק על $2$",
      "בין $3$ ל-$4$"
    ],
    "correct_index": 0,
    "explanation": "$2\\frac{1}{3}\\approx2.33$."
  },
  {
    "id": "q-g5-frcmp-1",
    "topic_id": "g5-fractions-compare",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "השוו לפי מכנה משותף: $\\frac{2}{3}$ מול $\\frac{3}{5}$.",
    "options": [
      "$\\frac{2}{3}>\\frac{3}{5}$",
      "$\\frac{2}{3}<\\frac{3}{5}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{10}{15}>\\frac{9}{15}$."
  },
  {
    "id": "q-g5-frcmp-2",
    "topic_id": "g5-fractions-compare",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "השוו לפי חצי: $\\frac{3}{5}$ מול $\\frac{2}{5}$.",
    "options": [
      "$\\frac{3}{5}>\\frac{2}{5}$ (כי $\\frac{3}{5}>\\frac{1}{2}$ ו-$\\frac{2}{5}<\\frac{1}{2}$)",
      "שווים",
      "$\\frac{2}{5}>\\frac{3}{5}$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "השוואה לחצי מראה מיד ש-$\\frac{3}{5}$ גדול יותר."
  },
  {
    "id": "q-g5-frcmp-3",
    "topic_id": "g5-fractions-compare",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השוו לפי השלמה לשלם: $\\frac{7}{8}$ מול $\\frac{5}{6}$.",
    "options": [
      "$\\frac{7}{8}>\\frac{5}{6}$ (חסר לו רק $\\frac{1}{8}$)",
      "$\\frac{5}{6}>\\frac{7}{8}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ל-$\\frac{7}{8}$ חסר $\\frac{1}{8}$ ול-$\\frac{5}{6}$ חסר $\\frac{1}{6}$; $\\frac{1}{8}<\\frac{1}{6}$."
  },
  {
    "id": "q-g5-frcmp-4",
    "topic_id": "g5-fractions-compare",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השוו במונים שווים: $\\frac{3}{7}$ מול $\\frac{3}{10}$.",
    "options": [
      "$\\frac{3}{7}>\\frac{3}{10}$",
      "$\\frac{3}{10}>\\frac{3}{7}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מונים שווים: מכנה קטן יותר נותן שבר גדול יותר."
  },
  {
    "id": "q-g5-frcmp-5",
    "topic_id": "g5-fractions-compare",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה נכון לגבי $\\frac{4}{9}$ ו-$\\frac{1}{2}$?",
    "options": [
      "$\\frac{4}{9}<\\frac{1}{2}$",
      "$\\frac{4}{9}>\\frac{1}{2}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "חצי מ-$9$ הוא $4.5$, ו-$4<4.5$."
  },
  {
    "id": "q-g5-frcmp-6",
    "topic_id": "g5-fractions-compare",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "השוו: $\\frac{5}{6}$ מול $\\frac{7}{9}$ (רמז: השלמה לשלם).",
    "options": [
      "$\\frac{5}{6}>\\frac{7}{9}$",
      "$\\frac{7}{9}>\\frac{5}{6}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "חסר ל-$\\frac{5}{6}$: $\\frac{1}{6}\\approx0.167$; חסר ל-$\\frac{7}{9}$: $\\frac{2}{9}\\approx0.222$. פחות חסר ל-$\\frac{5}{6}$."
  },
  {
    "id": "q-g5-frcmp-7",
    "topic_id": "g5-fractions-compare",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהי הדרך היעילה ביותר להשוות $\\frac{2}{9}$ ו-$\\frac{2}{11}$?",
    "options": [
      "השוואה במונים שווים — מכנה קטן יותר גדול יותר",
      "מכנה משותף בהכרח",
      "השלמה לשלם",
      "אי אפשר להשוות"
    ],
    "correct_index": 0,
    "explanation": "כשהמונים שווים, פשוט משווים את המכנים."
  },
  {
    "id": "q-g5-frcmp-8",
    "topic_id": "g5-fractions-compare",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סדרו מהקטן לגדול: $\\frac{3}{4},\\frac{1}{4},\\frac{1}{2}$",
    "options": [
      "$\\frac{1}{4}<\\frac{1}{2}<\\frac{3}{4}$",
      "$\\frac{3}{4}<\\frac{1}{2}<\\frac{1}{4}$",
      "$\\frac{1}{2}<\\frac{1}{4}<\\frac{3}{4}$",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "מכנים שווים: משווים לפי המונים."
  },
  {
    "id": "q-g5-frcmp-9",
    "topic_id": "g5-fractions-compare",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{5}{12}$ או $\\frac{7}{12}$?",
    "options": [
      "$\\frac{7}{12}$",
      "$\\frac{5}{12}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מכנים שווים: מונה גדול יותר גדול יותר."
  },
  {
    "id": "q-g5-frcmp-10",
    "topic_id": "g5-fractions-compare",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "השוו: $\\frac{9}{10}$ מול $\\frac{11}{12}$.",
    "options": [
      "$\\frac{11}{12}>\\frac{9}{10}$ (חסר לו רק $\\frac{1}{12}$)",
      "$\\frac{9}{10}>\\frac{11}{12}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{12}<\\frac{1}{10}$."
  },
  {
    "id": "q-g5-frmul-1",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי המשמעות של $4\\times\\frac{2}{5}$ כחיבור חוזר?",
    "options": [
      "$\\frac{2}{5}+\\frac{2}{5}+\\frac{2}{5}+\\frac{2}{5}$",
      "$\\frac{2}{5}\\times\\frac{2}{5}\\times\\frac{2}{5}\\times\\frac{2}{5}$",
      "$\\frac{2}{5}+4$",
      "$\\frac{8}{20}$"
    ],
    "correct_index": 0,
    "explanation": "כפל שלם בשבר הוא חיבור חוזר של אותו שבר."
  },
  {
    "id": "q-g5-frmul-2",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$4\\times\\frac{2}{5}=$",
    "options": [
      "$\\frac{8}{5}$",
      "$\\frac{2}{20}$",
      "$\\frac{6}{5}$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times\\frac{2}{5}=\\frac{4\\times2}{5}=\\frac{8}{5}$."
  },
  {
    "id": "q-g5-frmul-3",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$3\\times\\frac{1}{4}=$",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{1}{12}$",
      "$\\frac{4}{3}$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{3\\times1}{4}=\\frac{3}{4}$."
  },
  {
    "id": "q-g5-frmul-4",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$5\\times\\frac{2}{3}=$",
    "options": [
      "$\\frac{10}{3}$",
      "$\\frac{2}{15}$",
      "$\\frac{7}{3}$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{5\\times2}{3}=\\frac{10}{3}$."
  },
  {
    "id": "q-g5-frmul-5",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "$2\\times\\frac{5}{6}=$",
    "options": [
      "$\\frac{10}{6}$",
      "$\\frac{5}{12}$",
      "$\\frac{7}{6}$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{2\\times5}{6}=\\frac{10}{6}$."
  },
  {
    "id": "q-g5-frmul-6",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדי לכפול שלם במספר מעורב, קודם:",
    "options": [
      "הופכים את המספר המעורב לשבר מדומה",
      "הופכים את השלם לשבר",
      "מתעלמים מהשלם של המספר המעורב",
      "מחלקים את השלם ב-$2$"
    ],
    "correct_index": 0,
    "explanation": "אחרי ההפיכה לשבר מדומה, מכפילים כרגיל."
  },
  {
    "id": "q-g5-frmul-7",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$3\\times2\\frac{1}{4}=$",
    "options": [
      "$6\\frac{3}{4}$",
      "$6\\frac{1}{4}$",
      "$5\\frac{3}{4}$",
      "$2\\frac{3}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$2\\frac{1}{4}=\\frac{9}{4}$, $3\\times\\frac{9}{4}=\\frac{27}{4}=6\\frac{3}{4}$."
  },
  {
    "id": "q-g5-frmul-8",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "$4\\times1\\frac{1}{2}=$",
    "options": [
      "$6$",
      "$5\\frac{1}{2}$",
      "$4\\frac{1}{2}$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$1\\frac{1}{2}=\\frac{3}{2}$, $4\\times\\frac{3}{2}=6$."
  },
  {
    "id": "q-g5-frmul-9",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "התוצאה של $3\\times\\frac{4}{3}$ ביחס למספר $3$ היא:",
    "options": [
      "גדולה מ-$3$ (כי $\\frac{4}{3}>1$)",
      "קטנה מ-$3$",
      "שווה בדיוק ל-$3$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$3\\times\\frac{4}{3}=4>3$."
  },
  {
    "id": "q-g5-frmul-10",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "התוצאה של $5\\times\\frac{2}{7}$ ביחס למספר $5$ היא:",
    "options": [
      "קטנה מ-$5$ (כי $\\frac{2}{7}<1$)",
      "גדולה מ-$5$",
      "שווה בדיוק ל-$5$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כפל בשבר קטן מ-$1$ מקטין את התוצאה."
  },
  {
    "id": "q-g5-frre-1",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "צמצמו לחלוטין: $\\frac{8}{12}$",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{4}{6}$",
      "$\\frac{8}{12}$",
      "$\\frac{1}{3}$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים מונה ומכנה ב-$4$: $\\frac{2}{3}$."
  },
  {
    "id": "q-g5-frre-2",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הרחיבו את $\\frac{2}{3}$ למכנה $9$.",
    "options": [
      "$\\frac{6}{9}$",
      "$\\frac{2}{9}$",
      "$\\frac{4}{9}$",
      "$\\frac{3}{9}$"
    ],
    "correct_index": 0,
    "explanation": "מכפילים מונה ומכנה ב-$3$: $\\frac{6}{9}$."
  },
  {
    "id": "q-g5-frre-3",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "צמצמו: $\\frac{10}{15}$",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{5}{15}$",
      "$\\frac{1}{3}$",
      "$\\frac{10}{5}$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים מונה ומכנה ב-$5$: $\\frac{2}{3}$."
  },
  {
    "id": "q-g5-frre-4",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "הרחיבו את $\\frac{3}{4}$ למכנה $16$.",
    "options": [
      "$\\frac{12}{16}$",
      "$\\frac{3}{16}$",
      "$\\frac{9}{16}$",
      "$\\frac{4}{16}$"
    ],
    "correct_index": 0,
    "explanation": "מכפילים מונה ומכנה ב-$4$: $\\frac{12}{16}$."
  },
  {
    "id": "q-g5-frre-5",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו המכנה המשותף הקטן ביותר של $3$ ו-$4$?",
    "options": [
      "$12$",
      "$7$",
      "$1$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$12$ הוא המספר הקטן ביותר שגם $3$ וגם $4$ נכנסים בו."
  },
  {
    "id": "q-g5-frre-6",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "צמצמו לחלוטין: $\\frac{18}{24}$",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{9}{12}$",
      "$\\frac{6}{8}$",
      "$\\frac{2}{3}$"
    ],
    "correct_index": 0,
    "explanation": "המחלק המשותף הגדול ביותר הוא $6$: $\\frac{3}{4}$."
  },
  {
    "id": "q-g5-frre-7",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו המכנה המשותף הקטן ביותר של $6$ ו-$8$?",
    "options": [
      "$24$",
      "$48$",
      "$14$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "$24$ הוא המספר הקטן ביותר שגם $6$ וגם $8$ נכנסים בו."
  },
  {
    "id": "q-g5-frre-8",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר מדומה שקול ל-$\\frac{7}{4}$?",
    "options": [
      "$\\frac{14}{8}$",
      "$\\frac{7}{8}$",
      "$\\frac{4}{7}$",
      "$\\frac{21}{8}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{7}{4}=\\frac{7\\times2}{4\\times2}=\\frac{14}{8}$."
  },
  {
    "id": "q-g5-frre-9",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פירוק לגורמים עוזר למצוא מכנה משותף. פרקו את $12$ לגורמים ראשוניים:",
    "options": [
      "$2\\times2\\times3$",
      "$2\\times6$",
      "$3\\times4$",
      "$1\\times12$"
    ],
    "correct_index": 0,
    "explanation": "פירוק מלא לגורמים ראשוניים בלבד."
  },
  {
    "id": "q-g5-frre-10",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $\\frac{7}{4}$ כמספר מעורב?",
    "options": [
      "$1\\frac{3}{4}$",
      "$1\\frac{4}{7}$",
      "$2\\frac{1}{4}$",
      "$1\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$7:4=1$ שארית $3$."
  },
  {
    "id": "q-g5-triheight-1",
    "topic_id": "g5-triangle-height",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הגובה במשולש הוא:",
    "options": [
      "קטע מאונך מקודקוד לצלע שמולו",
      "קטע המחבר שני קודקודים",
      "אחת הצלעות תמיד",
      "קו אלכסוני כלשהו"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של גובה במשולש."
  },
  {
    "id": "q-g5-triheight-2",
    "topic_id": "g5-triangle-height",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "במשולש חד-זוויות, הגובה מכל קודקוד נופל:",
    "options": [
      "בתוך המשולש",
      "תמיד מחוץ למשולש",
      "על קודקוד אחר",
      "אף פעם לא קיים"
    ],
    "correct_index": 0,
    "explanation": "בחד-זוויות כל הגבהים נמצאים בתוך המשולש."
  },
  {
    "id": "q-g5-triheight-3",
    "topic_id": "g5-triangle-height",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במשולש ישר-זווית, אילו צלעות משמשות כגבהים?",
    "options": [
      "שני הניצבים",
      "היתר בלבד",
      "כל שלוש הצלעות",
      "אף צלע"
    ],
    "correct_index": 0,
    "explanation": "שני הניצבים מאונכים זה לזה, ולכן משמשים גם כגבהים."
  },
  {
    "id": "q-g5-triheight-4",
    "topic_id": "g5-triangle-height",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במשולש קהה-זווית, חלק מהגבהים:",
    "options": [
      "נופלים מחוץ למשולש, על המשך הבסיס",
      "תמיד בתוך המשולש",
      "שווים לצלעות",
      "אינם קיימים"
    ],
    "correct_index": 0,
    "explanation": "בקהה-זווית לפחות גובה אחד נופל מחוץ למשולש."
  },
  {
    "id": "q-g5-triheight-5",
    "topic_id": "g5-triangle-height",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה גבהים אפשריים יש לכל משולש?",
    "options": [
      "$3$",
      "$1$",
      "$2$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "לכל אחת משלוש הצלעות יש גובה מתאים."
  },
  {
    "id": "q-g5-triheight-6",
    "topic_id": "g5-triangle-height",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש עם זווית של $110°$ הוא:",
    "options": [
      "קהה-זווית",
      "חד-זוויות",
      "ישר-זווית",
      "לא ניתן לקבוע"
    ],
    "correct_index": 0,
    "explanation": "יש בו זווית גדולה מ-$90°$."
  },
  {
    "id": "q-g5-triheight-7",
    "topic_id": "g5-triangle-height",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש עם זוויות $50°,60°,70°$ הוא:",
    "options": [
      "חד-זוויות",
      "קהה-זווית",
      "ישר-זווית",
      "לא ניתן לקבוע"
    ],
    "correct_index": 0,
    "explanation": "כל הזוויות קטנות מ-$90°$."
  },
  {
    "id": "q-g5-triheight-8",
    "topic_id": "g5-triangle-height",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדי לסרטט גובה במשולש, משתמשים ב:",
    "options": [
      "סרגל משולש (כדי להציב זווית ישרה)",
      "סרגל רגיל בלבד",
      "מחוגה בלבד",
      "לא צריך כלים מיוחדים"
    ],
    "correct_index": 0,
    "explanation": "סרגל משולש מסייע ליצור זווית ישרה מדויקת."
  },
  {
    "id": "q-g5-triheight-9",
    "topic_id": "g5-triangle-height",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במשולש ישר-זווית שהזווית הישרה בו נמצאת בין הצלעות $3$ ו-$4$, מהו הגובה ביחס לבסיס $3$?",
    "options": [
      "$4$ (הניצב השני)",
      "$3$",
      "$5$",
      "לא ניתן לדעת"
    ],
    "correct_index": 0,
    "explanation": "הניצב השני מאונך לבסיס שנבחר."
  },
  {
    "id": "q-g5-triheight-10",
    "topic_id": "g5-triangle-height",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בסרטוט משולש קהה-זווית, הגובה לצלע הקצרה ביותר לרוב:",
    "options": [
      "נופל מחוץ למשולש",
      "נופל תמיד בתוכו",
      "שווה לצלע עצמה",
      "אינו קיים"
    ],
    "correct_index": 0,
    "explanation": "בקהה-זווית גבהים מסוימים נופלים מחוץ למשולש."
  },
  {
    "id": "q-g5-parheight-1",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הגובה במקבילית הוא:",
    "options": [
      "המרחק המאונך בין שני הבסיסים המקבילים",
      "אחת הצלעות המשופעות",
      "אלכסון המקבילית",
      "היקף המקבילית"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של גובה מקבילית."
  },
  {
    "id": "q-g5-parheight-2",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה גבהים אפשריים יש למקבילית?",
    "options": [
      "$2$",
      "$1$",
      "$4$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "יש גובה אחד לכל זוג צלעות (בסיסים)."
  },
  {
    "id": "q-g5-parheight-3",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "הגובה במקבילית מאונך ל:",
    "options": [
      "הבסיס שנבחר",
      "לכל צלע",
      "לאלכסון בלבד",
      "לצלע המשופעת בלבד"
    ],
    "correct_index": 0,
    "explanation": "הגובה תמיד מאונך לבסיס שביחס אליו הוא נמדד."
  },
  {
    "id": "q-g5-parheight-4",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם מקבילית מוצגת עם צלע משופעת (לא אופקית), הגובה:",
    "options": [
      "עדיין אפשר לזהות ולסרטט אותו נכון",
      "לא ניתן לזהות",
      "תמיד שווה לצלע",
      "לא קיים"
    ],
    "correct_index": 0,
    "explanation": "הגובה תמיד מוגדר ביחס לבסיס, בכל מנח."
  },
  {
    "id": "q-g5-parheight-5",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מקבילית עם צלעות $10$ ו-$6$. כמה זוגות בסיס-גובה שונים אפשר להשתמש בהם לחישוב שטח?",
    "options": [
      "$2$",
      "$1$",
      "$4$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "יש שני זוגות צלעות, ולכן שני זוגות בסיס-גובה."
  },
  {
    "id": "q-g5-parheight-6",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "קטע המחבר קודקוד לצלע נגדית ומאונך לה נקרא:",
    "options": [
      "גובה",
      "אלכסון",
      "בסיס",
      "היקף"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של גובה."
  },
  {
    "id": "q-g5-parheight-7",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בציור של מקבילית, איך מזהים איזה קטע הוא הגובה ולא צלע?",
    "options": [
      "הוא יוצר זווית ישרה עם הבסיס",
      "הוא הקטע הארוך ביותר",
      "הוא תמיד מקווקו",
      "הוא תמיד אופקי"
    ],
    "correct_index": 0,
    "explanation": "הגובה מסומן בזווית ישרה מול הבסיס."
  },
  {
    "id": "q-g5-parheight-8",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מקבילית עם בסיס $8$ ס\"מ, וגובה לבסיס זה $5$ ס\"מ. הצלע המשופעת יכולה להיות:",
    "options": [
      "גדולה מ-$5$ ס\"מ",
      "בהכרח שווה ל-$5$ ס\"מ",
      "בהכרח קטנה מ-$5$ ס\"מ",
      "בהכרח שווה לבסיס"
    ],
    "correct_index": 0,
    "explanation": "הצלע המשופעת היא היתר במשולש שהגובה יוצר, ולכן ארוכה מהגובה."
  },
  {
    "id": "q-g5-parheight-9",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אם מותחים גובה במקבילית והוא נופל מחוץ לצורה (על המשך הבסיס), זה:",
    "options": [
      "אפשרי, בדומה למשולש קהה-זווית",
      "אף פעם לא קורה במקבילית",
      "אומר שהצורה אינה מקבילית",
      "טעות בסרטוט תמיד"
    ],
    "correct_index": 0,
    "explanation": "במקביליות \"משופעות\" מאוד, הגובה יכול ליפול מחוץ לצורה."
  },
  {
    "id": "q-g5-parheight-10",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במלבן (מקרה פרטי של מקבילית), הגובה שווה ל:",
    "options": [
      "אחת הצלעות (כי הזוויות ישרות)",
      "תמיד אפס",
      "האלכסון",
      "היקף חלקי"
    ],
    "correct_index": 0,
    "explanation": "במלבן הצלעות כבר מאונכות זו לזו."
  },
  {
    "id": "q-g5-datafreq-1",
    "topic_id": "g5-data-frequency",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "טבלת שכיחויות מראה:",
    "options": [
      "כמה פעמים כל ערך מופיע בנתונים",
      "רק את הערך הגבוה ביותר",
      "רק את הממוצע",
      "רק את מספר הנתונים"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של טבלת שכיחויות."
  },
  {
    "id": "q-g5-datafreq-2",
    "topic_id": "g5-data-frequency",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "השכיח הוא:",
    "options": [
      "הערך עם השכיחות הגבוהה ביותר",
      "הערך האמצעי",
      "סכום כל הערכים",
      "הערך הקטן ביותר"
    ],
    "correct_index": 0,
    "explanation": "השכיח הוא הערך שמופיע הכי הרבה פעמים."
  },
  {
    "id": "q-g5-datafreq-3",
    "topic_id": "g5-data-frequency",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטבלת שכיחויות: אדום-$5$, כחול-$8$, ירוק-$3$. מהו השכיח?",
    "options": [
      "כחול",
      "אדום",
      "ירוק",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$8$ הוא השכיחות הגבוהה ביותר."
  },
  {
    "id": "q-g5-datafreq-4",
    "topic_id": "g5-data-frequency",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה תלמידים השתתפו בסקר, לפי הטבלה: אדום-$5$, כחול-$8$, ירוק-$3$?",
    "options": [
      "$16$",
      "$8$",
      "$5$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$5+8+3=16$."
  },
  {
    "id": "q-g5-datafreq-5",
    "topic_id": "g5-data-frequency",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אילו דרכים אפשר להציג את אותם נתונים?",
    "options": [
      "טבלה, דיאגרמת עמודות, דיאגרמת עוגה או פיקטוגרם",
      "רק טבלה",
      "רק דיאגרמת עוגה",
      "אי אפשר להציג בכמה דרכים"
    ],
    "correct_index": 0,
    "explanation": "לאותם נתונים יש כמה ייצוגים אפשריים."
  },
  {
    "id": "q-g5-datafreq-6",
    "topic_id": "g5-data-frequency",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בפיקטוגרם, אם סמל אחד מייצג $5$ ילדים ורואים $4$ סמלים, כמה ילדים יש?",
    "options": [
      "$20$",
      "$4$",
      "$9$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times5=20$."
  },
  {
    "id": "q-g5-datafreq-7",
    "topic_id": "g5-data-frequency",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בפיקטוגרם, אם סמל אחד מייצג $10$ וסופרים $3$ סמלים וחצי, כמה זה?",
    "options": [
      "$35$",
      "$30$",
      "$31$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$3\\times10+5=35$."
  },
  {
    "id": "q-g5-datafreq-8",
    "topic_id": "g5-data-frequency",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזו דיאגרמה הכי מתאימה להצגת חלוקה יחסית של שלם?",
    "options": [
      "דיאגרמת עוגה",
      "דיאגרמת עמודות",
      "טבלה",
      "פיקטוגרם"
    ],
    "correct_index": 0,
    "explanation": "עוגה מציגה חלוקה יחסית של שלם."
  },
  {
    "id": "q-g5-datafreq-9",
    "topic_id": "g5-data-frequency",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בקבוצת נתונים: $3,5,5,5,7,8$. מהו השכיח?",
    "options": [
      "$5$",
      "$3$",
      "$7$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$5$ מופיע הכי הרבה פעמים (שלוש פעמים)."
  },
  {
    "id": "q-g5-datafreq-10",
    "topic_id": "g5-data-frequency",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בקבוצת נתונים: $2,2,4,4,6$. האם יש שכיח יחיד?",
    "options": [
      "לא, יש שני ערכים בעלי שכיחות מרבית שווה ($2$ ו-$4$)",
      "כן, השכיח הוא $2$ בלבד",
      "כן, השכיח הוא $6$",
      "אין שכיח בכלל"
    ],
    "correct_index": 0,
    "explanation": "$2$ ו-$4$ מופיעים שתי פעמים כל אחד."
  },
  {
    "id": "q-g5-datafreq-11",
    "topic_id": "g5-data-frequency",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בטבלה שמראה מכירות בחמישה ימים, כדי למצוא את סך הכול המכירות:",
    "options": [
      "מחברים את כל הערכים בטבלה",
      "לוקחים רק את הערך הגבוה",
      "מחלקים ב-$5$",
      "לוקחים את השכיח"
    ],
    "correct_index": 0,
    "explanation": "הסך הכול הוא סכום כל הערכים."
  },
  {
    "id": "q-g5-datafreq-12",
    "topic_id": "g5-data-frequency",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בדיאגרמת עוגה שבה קטגוריה אחת תופסת שליש מהעוגה ומייצגת $40$ תלמידים, כמה תלמידים בסך הכול?",
    "options": [
      "$120$",
      "$80$",
      "$40$",
      "$60$"
    ],
    "correct_index": 0,
    "explanation": "$40\\times3=120$."
  },
  {
    "id": "q-g5-parareax-1",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "שטח מקבילית עם בסיס $7$ ס\"מ וגובה $3$ ס\"מ:",
    "options": [
      "$21$ סמ\"ר",
      "$10$ סמ\"ר",
      "$14$ סמ\"ר",
      "$24$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "$7\\times3=21$."
  },
  {
    "id": "q-g5-parareax-2",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם חותכים משולש מקצה מקבילית ומזיזים אותו לצד השני, מתקבל:",
    "options": [
      "מלבן באותו שטח",
      "מלבן בשטח כפול",
      "משולש חדש",
      "מקבילית גדולה יותר"
    ],
    "correct_index": 0,
    "explanation": "פירוק והרכבה מחדש לא משנים את השטח."
  },
  {
    "id": "q-g5-parareax-3",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שטח משולש הוא מחצית משטח:",
    "options": [
      "המקבילית שנוצרת משני עותקים חופפים שלו",
      "הריבוע התוחם אותו",
      "המעגל התוחם אותו",
      "ההיקף שלו"
    ],
    "correct_index": 0,
    "explanation": "שני משולשים חופפים יוצרים מקבילית בשטח כפול."
  },
  {
    "id": "q-g5-parareax-4",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $6$ ס\"מ ושטחה $30$ סמ\"ר. מהו גובהה?",
    "options": [
      "$5$ ס\"מ",
      "$6$ ס\"מ",
      "$36$ ס\"מ",
      "$24$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$30:6=5$."
  },
  {
    "id": "q-g5-parareax-5",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במקבילית יש שני זוגות בסיס-גובה: ($10,4$) ו-($8,x$). אם השטח זהה, מהו $x$?",
    "options": [
      "$5$",
      "$4$",
      "$8$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$10\\times4=40$, ו-$8\\times x=40 \\Rightarrow x=5$."
  },
  {
    "id": "q-g5-parareax-6",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח מקבילית גדל פי $3$ כאשר מכפילים את הגובה שלה פי $3$ (הבסיס קבוע). האם זה נכון?",
    "options": [
      "כן",
      "לא",
      "רק אם הבסיס גדול מהגובה",
      "רק במקביליות מיוחדות"
    ],
    "correct_index": 0,
    "explanation": "שטח $=$ בסיס $\\times$ גובה, אז הכפלת הגובה פי $3$ מכפילה את השטח פי $3$."
  },
  {
    "id": "q-g5-solidsx-1",
    "topic_id": "g5-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה בסיסים יש לפירמידה?",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "לפירמידה יש בסיס אחד בלבד."
  },
  {
    "id": "q-g5-solidsx-2",
    "topic_id": "g5-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה בסיסים יש למנסרה?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "למנסרה יש שני בסיסים זהים ומקבילים."
  },
  {
    "id": "q-g5-solidsx-3",
    "topic_id": "g5-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פאות צדדיות של פירמידה הן תמיד:",
    "options": [
      "משולשים",
      "מלבנים",
      "מרובעים כלשהם",
      "עיגולים"
    ],
    "correct_index": 0,
    "explanation": "הפאות הצדדיות נפגשות כולן בפסגה, ולכן הן משולשים."
  },
  {
    "id": "q-g5-solidsx-4",
    "topic_id": "g5-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פאות צדדיות של מנסרה ישרה הן תמיד:",
    "options": [
      "מלבנים",
      "משולשים",
      "עיגולים",
      "מחומשים"
    ],
    "correct_index": 0,
    "explanation": "הפאות הצדדיות מחברות בין שני הבסיסים המקבילים."
  },
  {
    "id": "q-g5-solidsx-5",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פריסה של גוף היא צורה שכאשר מקפלים אותה:",
    "options": [
      "מתקבל הגוף התלת-ממדי",
      "היא נשארת שטוחה",
      "היא הופכת לעיגול",
      "אין לה שימוש"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של פריסה."
  },
  {
    "id": "q-g5-solidsx-6",
    "topic_id": "g5-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לגוף מסוים יכולות להתאים:",
    "options": [
      "כמה פריסות תקינות שונות",
      "רק פריסה אחת בלבד",
      "אף פריסה",
      "פריסה זהה לכל הגופים"
    ],
    "correct_index": 0,
    "explanation": "לרוב הגופים יש כמה פריסות תקינות אפשריות."
  },
  {
    "id": "q-g6-dataread-1",
    "topic_id": "g6-data-reading",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה ייצוג נתונים הכי מדויק לקריאת ערך ספציפי?",
    "options": [
      "טבלה",
      "דיאגרמת עוגה",
      "פיקטוגרם",
      "אין הבדל"
    ],
    "correct_index": 0,
    "explanation": "טבלה מציגה ערכים מדויקים ללא צורך בהערכה."
  },
  {
    "id": "q-g6-dataread-2",
    "topic_id": "g6-data-reading",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה ייצוג הכי מתאים להשוואה מהירה בין קטגוריות?",
    "options": [
      "דיאגרמת עמודות",
      "טבלה בלבד",
      "משפט מילולי",
      "אין דרך להשוות"
    ],
    "correct_index": 0,
    "explanation": "גובה העמודות מאפשר השוואה חזותית מהירה."
  },
  {
    "id": "q-g6-dataread-3",
    "topic_id": "g6-data-reading",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "דיאגרמת עוגה מציגה בעיקר:",
    "options": [
      "חלוקה יחסית של שלם",
      "שכיחות מוחלטת בלבד",
      "ערכים שליליים",
      "זמן בלבד"
    ],
    "correct_index": 0,
    "explanation": "כל פרוסה מייצגת חלק יחסי מהשלם."
  },
  {
    "id": "q-g6-dataread-4",
    "topic_id": "g6-data-reading",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בפיקטוגרם, אם סמל אחד מייצג $20$ ורואים $3$ סמלים וחצי, כמה זה?",
    "options": [
      "$70$",
      "$60$",
      "$65$",
      "$80$"
    ],
    "correct_index": 0,
    "explanation": "$3\\times20+10=70$."
  },
  {
    "id": "q-g6-dataread-5",
    "topic_id": "g6-data-reading",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטבלה: כיתה א'-$25$, כיתה ב'-$30$, כיתה ג'-$28$. איזו כיתה הכי גדולה?",
    "options": [
      "כיתה ב'",
      "כיתה א'",
      "כיתה ג'",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$30$ הוא הערך הגבוה ביותר בטבלה."
  },
  {
    "id": "q-g6-dataread-6",
    "topic_id": "g6-data-reading",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אותו מידע מוצג בטבלה ובדיאגרמת עמודות. איזה מהם ישתנה?",
    "options": [
      "שום דבר, המידע זהה בשתי הצורות",
      "הסכום הכולל",
      "מספר הקטגוריות",
      "הערכים עצמם"
    ],
    "correct_index": 0,
    "explanation": "מעבר בין ייצוגים לא משנה את המידע עצמו."
  },
  {
    "id": "q-g6-dataread-7",
    "topic_id": "g6-data-reading",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "דיאגרמת עוגה מראה שקטגוריה אחת תופסת רבע מהעוגה מתוך $200$ משתתפים בסך הכול. כמה משתתפים בקטגוריה זו?",
    "options": [
      "$50$",
      "$25$",
      "$100$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$200:4=50$."
  },
  {
    "id": "q-g6-dataread-8",
    "topic_id": "g6-data-reading",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו החיסרון העיקרי של פיקטוגרם לעומת טבלה?",
    "options": [
      "פחות מדויק, במיוחד עם חצאי סמלים",
      "הוא תמיד שגוי",
      "אי אפשר להבין אותו כלל",
      "הוא תמיד מדויק יותר מטבלה"
    ],
    "correct_index": 0,
    "explanation": "פיקטוגרם מבוסס על הערכה חזותית, לכן פחות מדויק."
  },
  {
    "id": "q-g6-dataread-9",
    "topic_id": "g6-data-reading",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בטבלה חלקית: אדום-$?$, כחול-$15$, ירוק-$10$, סה\"כ-$40$. כמה אדום?",
    "options": [
      "$15$",
      "$10$",
      "$25$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$40-15-10=15$."
  },
  {
    "id": "q-g6-dataread-10",
    "topic_id": "g6-data-reading",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אם דיאגרמת עמודות ודיאגרמת עוגה מציגות את אותם נתונים, מה משותף להן?",
    "options": [
      "אותו מידע בדיוק, בייצוגים שונים",
      "אותו ציר אופקי",
      "אותה צורה",
      "שום דבר לא משותף"
    ],
    "correct_index": 0,
    "explanation": "שני הייצוגים מציגים את אותו מידע בצורה שונה."
  },
  {
    "id": "q-g6-dataread-11",
    "topic_id": "g6-data-reading",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כדי להשלים נתון חסר בטבלה על סמך דיאגרמת עמודות, יש:",
    "options": [
      "לקרוא את הגובה המתאים בדיאגרמה ולהעתיק לטבלה",
      "לנחש",
      "להשאיר ריק",
      "לחשב ממוצע בלבד"
    ],
    "correct_index": 0,
    "explanation": "הייצוגים מציגים אותו מידע, ולכן אפשר להשלים אחד מהשני."
  },
  {
    "id": "q-g6-dataread-12",
    "topic_id": "g6-data-reading",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בדיאגרמת עוגה, שתי קטגוריות יחד תופסות $70\\%$ מהעוגה מתוך $300$ אנשים. כמה אנשים בשתי הקטגוריות יחד?",
    "options": [
      "$210$",
      "$70$",
      "$300$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "$300\\times0.7=210$."
  },
  {
    "id": "q-g6-nnox-1",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו ההבדל העיקרי בין השיטה העשרונית לשיטה הרומית?",
    "options": [
      "בעשרונית ערך הספרה תלוי במיקומה, ברומית לא",
      "ברומית יש $10$ סמלים, בעשרונית אין",
      "אין הבדל בכלל",
      "בעשרונית אין ערך למיקום"
    ],
    "correct_index": 0,
    "explanation": "השיטה העשרונית מבוססת על ערך-מקום, השיטה הרומית לא."
  },
  {
    "id": "q-g6-nnox-2",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בגימטריה (שיטת הא\"ב העברית), ערך האות:",
    "options": [
      "קבוע, ולא תלוי במיקומה במילה",
      "תלוי במיקומה כמו בעשרונית",
      "תמיד אפס",
      "משתנה בכל שימוש"
    ],
    "correct_index": 0,
    "explanation": "בגימטריה כל אות שווה ערך קבוע, בלי תלות במיקום."
  },
  {
    "id": "q-g6-nnox-3",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה סמלים משמשים לייצוג כל מספר בשיטה העשרונית?",
    "options": [
      "$10$",
      "$26$",
      "$1$",
      "אינסוף"
    ],
    "correct_index": 0,
    "explanation": "הספרות $0$ עד $9$."
  },
  {
    "id": "q-g6-nnox-4",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לכל מספר טבעי יש:",
    "options": [
      "מספר עוקב (גדול ב-$1$)",
      "רק מספר קודם",
      "גם עוקב וגם קודם תמיד",
      "לא עוקב ולא קודם"
    ],
    "correct_index": 0,
    "explanation": "לכל מספר טבעי יש עוקב (גדול ממנו ב-$1$). אבל ל-$1$, הטבעי הראשון, אין קודם טבעי."
  },
  {
    "id": "q-g6-nnox-5",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מספר שהוא גם זוגי וגם ראשוני:",
    "options": [
      "$2$ (המספר הראשוני הזוגי היחיד)",
      "כל מספר זוגי",
      "אין מספר כזה",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$2$ הוא המספר הראשוני הזוגי היחיד."
  },
  {
    "id": "q-g6-frx-1",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה קורה כשכופלים מספר בשבר קטן מ-$1$?",
    "options": [
      "התוצאה קטנה מהמספר המקורי",
      "התוצאה תמיד גדולה יותר",
      "התוצאה נשארת זהה",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כפל בשבר קטן מ-$1$ מקטין את התוצאה."
  },
  {
    "id": "q-g6-frx-2",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מה קורה כשמחלקים מספר בשבר קטן מ-$1$?",
    "options": [
      "התוצאה גדולה מהמספר המקורי",
      "התוצאה תמיד קטנה יותר",
      "התוצאה נשארת זהה",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "חילוק בשבר קטן מ-$1$ מגדיל את התוצאה."
  },
  {
    "id": "q-g6-frx-3",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם $\\frac{3}{4}$ מכמות מסוימת שווים $30$, מה השלם?",
    "options": [
      "$40$",
      "$30$",
      "$22.5$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$30:3=10$, ו-$10\\times4=40$."
  },
  {
    "id": "q-g6-frx-4",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם השלם הוא $40$ ורוצים למצוא $\\frac{3}{4}$ ממנו, מה עושים?",
    "options": [
      "כופלים $40$ ב-$\\frac{3}{4}$",
      "מחלקים $40$ ב-$\\frac{3}{4}$",
      "מחסרים $\\frac{3}{4}$ מ-$40$",
      "אין דרך לחשב"
    ],
    "correct_index": 0,
    "explanation": "מציאת חלק מכמות נעשית על ידי כפל בשבר."
  },
  {
    "id": "q-g6-frx-5",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "$12$ הם איזה חלק מ-$40$?",
    "options": [
      "$\\frac{3}{10}$",
      "$\\frac{10}{3}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{12}{40}=\\frac{3}{10}$."
  },
  {
    "id": "q-g6-geox-1",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מנסרה ששטח הבסיס שלה $20$ סמ\"ר וגובהה $5$ ס\"מ. מה נפחה?",
    "options": [
      "$100$ סמ\"ק",
      "$25$ סמ\"ק",
      "$15$ סמ\"ק",
      "$4$ סמ\"ק"
    ],
    "correct_index": 0,
    "explanation": "$20\\times5=100$."
  },
  {
    "id": "q-g6-geox-2",
    "topic_id": "g6-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מנסרה ששטח הבסיס שלה $12$ סמ\"ר וגובהה $8$ ס\"מ. מה נפחה?",
    "options": [
      "$96$ סמ\"ק",
      "$20$ סמ\"ק",
      "$4$ סמ\"ק",
      "$1.5$ סמ\"ק"
    ],
    "correct_index": 0,
    "explanation": "$12\\times8=96$."
  },
  {
    "id": "q-g6-geox-3",
    "topic_id": "g6-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "תיבה שנבנתה מקוביות של $1$ סמ\"ק: יש בה $4$ שכבות של $15$ קוביות כל אחת. מה הנפח?",
    "options": [
      "$60$ סמ\"ק",
      "$15$ סמ\"ק",
      "$19$ סמ\"ק",
      "$4$ סמ\"ק"
    ],
    "correct_index": 0,
    "explanation": "$4\\times15=60$."
  },
  {
    "id": "q-g6-geox-4",
    "topic_id": "g6-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו הכלל הכללי לנפח מנסרה (כולל תיבה כמקרה פרטי)?",
    "options": [
      "שטח הבסיס כפול הגובה",
      "היקף הבסיס כפול הגובה",
      "אורך כפול רוחב בלבד",
      "סכום כל הפאות"
    ],
    "correct_index": 0,
    "explanation": "נפח מנסרה כללי שווה תמיד לשטח הבסיס כפול הגובה."
  },
  {
    "id": "q-g6-geox-5",
    "topic_id": "g6-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מנסרה משולשת ששטח בסיסה (המשולש) הוא $6$ סמ\"ר וגובה המנסרה $10$ ס\"מ. מה נפחה?",
    "options": [
      "$60$ סמ\"ק",
      "$16$ סמ\"ק",
      "$30$ סמ\"ק",
      "$600$ סמ\"ק"
    ],
    "correct_index": 0,
    "explanation": "$6\\times10=60$."
  },
  {
    "id": "q-g2-add-sub-100-gapfill-e1",
    "topic_id": "g2-add-sub-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $10+20$?",
    "options": [
      "$30$",
      "$40$",
      "$20$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $10+20=30$."
  },
  {
    "id": "q-g2-add-sub-100-gapfill-e2",
    "topic_id": "g2-add-sub-100",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $50-20$?",
    "options": [
      "$30$",
      "$20$",
      "$40$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $50-20=30$."
  },
  {
    "id": "q-g3-add-sub-large-gapfill-e1",
    "topic_id": "g3-add-sub-large",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $2{,}000+3{,}000$?",
    "options": [
      "$5{,}000$",
      "$6{,}000$",
      "$4{,}000$",
      "$5{,}500$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2{,}000+3{,}000=5{,}000$."
  },
  {
    "id": "q-g3-add-sub-large-gapfill-e2",
    "topic_id": "g3-add-sub-large",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $5{,}000-1{,}000$?",
    "options": [
      "$4{,}000$",
      "$3{,}000$",
      "$6{,}000$",
      "$4{,}500$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $5{,}000-1{,}000=4{,}000$."
  },
  {
    "id": "q-g3-geometry-gapfill-e1",
    "topic_id": "g3-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה צלעות יש למשולש?",
    "options": [
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "למשולש יש $3$ צלעות."
  },
  {
    "id": "q-g3-geometry-gapfill-e2",
    "topic_id": "g3-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "קווים מאונכים נפגשים בזווית של:",
    "options": [
      "$90^\\circ$",
      "$45^\\circ$",
      "$180^\\circ$",
      "$60^\\circ$"
    ],
    "correct_index": 0,
    "explanation": "קווים מאונכים נפגשים בזווית ישרה, $90^\\circ$."
  },
  {
    "id": "q-g3-area-gapfill-e1",
    "topic_id": "g3-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $2$ וברוחב $3$?",
    "options": [
      "$6$",
      "$10$",
      "$5$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן הוא אורך כפול רוחב: $2\\times 3=6$."
  },
  {
    "id": "q-g3-area-gapfill-e2",
    "topic_id": "g3-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה משבצות של $1\\times 1$ יש בריבוע $3\\times 3$?",
    "options": [
      "$9$",
      "$6$",
      "$12$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "שטח הריבוע: $3\\times 3=9$ משבצות."
  },
  {
    "id": "q-g4-large-numbers-gapfill-e1",
    "topic_id": "g4-large-numbers",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $1{,}200$ או $980$?",
    "options": [
      "$1{,}200$",
      "$980$",
      "שווים",
      "$900$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}200>980$."
  },
  {
    "id": "q-g4-large-numbers-gapfill-e2",
    "topic_id": "g4-large-numbers",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה אפסים יש במספר $1{,}000$?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "במספר $1{,}000$ יש שלושה אפסים."
  },
  {
    "id": "q-g4-fractions-ops-gapfill-e1",
    "topic_id": "g4-fractions-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{5}+\\frac{2}{5}$?",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{3}{10}$",
      "$\\frac{2}{5}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{1+2}{5}=\\frac{3}{5}$."
  },
  {
    "id": "q-g4-fractions-ops-gapfill-e2",
    "topic_id": "g4-fractions-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{3}{4}-\\frac{1}{4}$?",
    "options": [
      "$\\frac{2}{4}$",
      "$\\frac{4}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{2}{8}$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{3-1}{4}=\\frac{2}{4}$."
  },
  {
    "id": "q-g4-quadrilaterals-gapfill-e1",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לריבוע יש כמה צלעות שוות?",
    "options": [
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "לריבוע יש $4$ צלעות שוות."
  },
  {
    "id": "q-g4-quadrilaterals-gapfill-e2",
    "topic_id": "g4-quadrilaterals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "היקף ריבוע עם צלע $3$:",
    "options": [
      "$12$",
      "$9$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $4\\times 3=12$."
  },
  {
    "id": "q-g5-fractions-add-sub-gapfill-e1",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{6}+\\frac{2}{6}$?",
    "options": [
      "$\\frac{3}{6}$",
      "$\\frac{2}{6}$",
      "$\\frac{1}{6}$",
      "$\\frac{3}{12}$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{1+2}{6}=\\frac{3}{6}$."
  },
  {
    "id": "q-g5-fractions-add-sub-gapfill-e2",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{5}{7}-\\frac{2}{7}$?",
    "options": [
      "$\\frac{3}{7}$",
      "$\\frac{7}{7}$",
      "$\\frac{2}{7}$",
      "$\\frac{3}{14}$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{5-2}{7}=\\frac{3}{7}$."
  },
  {
    "id": "q-g5-decimals-ops-gapfill-e1",
    "topic_id": "g5-decimals-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $0.2+0.3$?",
    "options": [
      "$0.5$",
      "$0.05$",
      "$0.6$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $0.2+0.3=0.5$."
  },
  {
    "id": "q-g5-decimals-ops-gapfill-e2",
    "topic_id": "g5-decimals-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $0.9-0.4$?",
    "options": [
      "$0.5$",
      "$0.4$",
      "$1.3$",
      "$0.05$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $0.9-0.4=0.5$."
  },
  {
    "id": "q-g5-mul-div-adv-gapfill-e1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $20\\times 3$?",
    "options": [
      "$60$",
      "$40$",
      "$23$",
      "$63$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $20\\times 3=60$."
  },
  {
    "id": "q-g5-mul-div-adv-gapfill-e2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $100:10$?",
    "options": [
      "$10$",
      "$1$",
      "$100$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $100:10=10$."
  },
  {
    "id": "q-g5-geometry-gapfill-e1",
    "topic_id": "g5-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $4$ וברוחב $2$?",
    "options": [
      "$8$",
      "$12$",
      "$6$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $4\\times 2=8$."
  },
  {
    "id": "q-g5-geometry-gapfill-e2",
    "topic_id": "g5-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "היקף ריבוע עם צלע $5$:",
    "options": [
      "$20$",
      "$25$",
      "$10$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $4\\times 5=20$."
  },
  {
    "id": "q-g5-median-average-gapfill-e1",
    "topic_id": "g5-median-average",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הממוצע של $4,6$:",
    "options": [
      "$5$",
      "$10$",
      "$4$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $(4+6):2=5$."
  },
  {
    "id": "q-g5-median-average-gapfill-e2",
    "topic_id": "g5-median-average",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הממוצע של $2,2,2$:",
    "options": [
      "$2$",
      "$6$",
      "$4$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "כל המספרים שווים, לכן הממוצע הוא $2$."
  },
  {
    "id": "q-g6-ratio-percent-gapfill-e1",
    "topic_id": "g6-ratio-percent",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $10\\%$ מ-$100$?",
    "options": [
      "$10$",
      "$1$",
      "$100$",
      "$90$"
    ],
    "correct_index": 0,
    "explanation": "$10\\%=\\frac{10}{100}$, ולכן $10\\%$ מ-$100$ הוא $10$."
  },
  {
    "id": "q-g6-ratio-percent-gapfill-e2",
    "topic_id": "g6-ratio-percent",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $50\\%$ מ-$20$?",
    "options": [
      "$10$",
      "$5$",
      "$15$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "$50\\%$ הוא חצי: $20:2=10$."
  },
  {
    "id": "q-g6-fractions-mul-div-gapfill-e1",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{2}\\times\\frac{1}{2}$?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{4}$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{1\\times 1}{2\\times 2}=\\frac{1}{4}$."
  },
  {
    "id": "q-g6-fractions-mul-div-gapfill-e2",
    "topic_id": "g6-fractions-mul-div",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{3}\\times 3$?",
    "options": [
      "$1$",
      "$3$",
      "$\\frac{1}{9}$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $\\frac{1}{3}\\times 3=\\frac{3}{3}=1$."
  },
  {
    "id": "q-g6-decimals-mul-div-gapfill-e1",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $2\\times 0.1$?",
    "options": [
      "$0.2$",
      "$2.1$",
      "$0.02$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2\\times 0.1=0.2$."
  },
  {
    "id": "q-g6-decimals-mul-div-gapfill-e2",
    "topic_id": "g6-decimals-mul-div",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $1\\div 10$?",
    "options": [
      "$0.1$",
      "$1$",
      "$10$",
      "$0.01$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $1\\div 10=0.1$."
  },
  {
    "id": "q-g6-geometry-gapfill-e1",
    "topic_id": "g6-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "נפח תיבה $1\\times 1\\times 1$:",
    "options": [
      "$1$",
      "$3$",
      "$0$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "נפח תיבה הוא מכפלת שלושת הממדים: $1\\times 1\\times 1=1$."
  },
  {
    "id": "q-g6-geometry-gapfill-e2",
    "topic_id": "g6-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "נפח תיבה $2\\times 2\\times 2$:",
    "options": [
      "$8$",
      "$6$",
      "$4$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2\\times 2\\times 2=8$."
  },
  {
    "id": "q-g5-numbers-million-gapfill-e1",
    "topic_id": "g5-numbers-million",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה ספרות יש במספר $1{,}000{,}000$?",
    "options": [
      "$7$",
      "$6$",
      "$8$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$1{,}000{,}000$ הוא מספר בן $7$ ספרות."
  },
  {
    "id": "q-g5-numbers-million-gapfill-e2",
    "topic_id": "g5-numbers-million",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $500{,}000$ או $50{,}000$?",
    "options": [
      "$500{,}000$",
      "$50{,}000$",
      "שווים",
      "$5{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$500{,}000>50{,}000$."
  },
  {
    "id": "q-g5-primes-gapfill-e1",
    "topic_id": "g5-primes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו המספר הראשוני הקטן ביותר?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "$2$ הוא המספר הראשוני הקטן ביותר ($1$ אינו נחשב מספר ראשוני)."
  },
  {
    "id": "q-g5-primes-gapfill-e2",
    "topic_id": "g5-primes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "$9$ הוא מספר:",
    "options": [
      "פריק",
      "ראשוני",
      "זוגי",
      "שלילי"
    ],
    "correct_index": 0,
    "explanation": "$9=3\\times 3$, ולכן הוא פריק."
  },
  {
    "id": "q-g5-fractions-meaning-gapfill-e1",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "השבר $\\frac{1}{2}$ מתאר:",
    "options": [
      "חצי מהשלם",
      "רבע מהשלם",
      "שליש מהשלם",
      "שלם אחד"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{2}$ הוא חצי מהשלם."
  },
  {
    "id": "q-g5-fractions-meaning-gapfill-e2",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "עוגה חתוכה ל-$4$ חלקים שווים. כמה חלקים כאלה יש בעוגה שלמה?",
    "options": [
      "$4$",
      "$2$",
      "$3$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "עוגה שלמה מחולקת ל-$4$ חלקים שווים."
  },
  {
    "id": "q-g5-decimals-intro-gapfill-e1",
    "topic_id": "g5-decimals-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כתבו את $\\frac{1}{10}$ כשבר עשרוני.",
    "options": [
      "$0.1$",
      "$1.0$",
      "$0.01$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "עשירית אחת נכתבת כ-$0.1$."
  },
  {
    "id": "q-g5-decimals-intro-gapfill-e2",
    "topic_id": "g5-decimals-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה גדול יותר: $0.5$ או $0.2$?",
    "options": [
      "$0.5$",
      "$0.2$",
      "שווים",
      "$0.02$"
    ],
    "correct_index": 0,
    "explanation": "$0.5>0.2$."
  },
  {
    "id": "q-g5-triangle-area-gapfill-e1",
    "topic_id": "g5-triangle-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "משולש שבסיסו $4$ ס\"מ וגובהו $2$ ס\"מ. מה שטחו?",
    "options": [
      "$4$ סמ\"ר",
      "$8$ סמ\"ר",
      "$6$ סמ\"ר",
      "$2$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח משולש $=\\frac{\\text{בסיס}\\times\\text{גובה}}{2}=\\frac{4\\times 2}{2}=4$."
  },
  {
    "id": "q-g5-triangle-area-gapfill-e2",
    "topic_id": "g5-triangle-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הנוסחה לשטח משולש?",
    "options": [
      "בסיס כפול גובה חלקי 2",
      "בסיס כפול גובה",
      "היקף חלקי 2",
      "אורך כפול רוחב"
    ],
    "correct_index": 0,
    "explanation": "שטח משולש שווה לבסיס כפול הגובה, חלקי $2$."
  },
  {
    "id": "q-g5-parallelogram-area-gapfill-e1",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $5$ ס\"מ וגובהה $2$ ס\"מ. מה שטחה?",
    "options": [
      "$10$ סמ\"ר",
      "$7$ סמ\"ר",
      "$14$ סמ\"ר",
      "$5$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח מקבילית $=$ בסיס $\\times$ גובה $=5\\times 2=10$."
  },
  {
    "id": "q-g5-parallelogram-area-gapfill-e2",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הנוסחה לשטח מקבילית?",
    "options": [
      "בסיס כפול גובה",
      "בסיס כפול גובה חלקי 2",
      "היקף חלקי 2",
      "אלכסון כפול אלכסון"
    ],
    "correct_index": 0,
    "explanation": "שטח מקבילית שווה לבסיס כפול הגובה."
  },
  {
    "id": "q-g6-natural-numbers-ops-gapfill-e1",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $2+3$?",
    "options": [
      "$5$",
      "$6$",
      "$1$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2+3=5$."
  },
  {
    "id": "q-g6-natural-numbers-ops-gapfill-e2",
    "topic_id": "g6-natural-numbers-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בתרגיל בלי סוגריים, מה מבצעים קודם: כפל או חיבור?",
    "options": [
      "כפל",
      "חיבור",
      "שניהם יחד",
      "תלוי בסדר הכתיבה"
    ],
    "correct_index": 0,
    "explanation": "לפי סדר פעולות החשבון, מבצעים קודם כפל וחילוק, ורק אחר כך חיבור וחיסור."
  },
  {
    "id": "q-g6-composite-shapes-gapfill-e1",
    "topic_id": "g6-composite-shapes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כדי לחשב שטח של צורה מורכבת, בדרך כלל:",
    "options": [
      "מפרקים אותה לצורות פשוטות יותר",
      "מודדים רק צלע אחת",
      "משתמשים רק בהיקף",
      "מתעלמים מהחלקים הקטנים"
    ],
    "correct_index": 0,
    "explanation": "צורה מורכבת מפורקת לצורות פשוטות (מלבנים, משולשים) שאפשר לחשב את שטחן בנפרד ולחבר."
  },
  {
    "id": "q-g6-composite-shapes-gapfill-e2",
    "topic_id": "g6-composite-shapes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מלבן $4\\times 2$ ולידו מלבן $4\\times 1$ (ללא חפיפה). מה שטח הצורה כולה?",
    "options": [
      "$12$",
      "$8$",
      "$4$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "שטח ראשון: $4\\times 2=8$. שטח שני: $4\\times 1=4$. סך הכול: $8+4=12$."
  },
  {
    "id": "q-g6-circle-gapfill-e1",
    "topic_id": "g6-circle",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "רדיוס מעגל הוא $3$ ס\"מ. מה קוטרו?",
    "options": [
      "$6$",
      "$3$",
      "$9$",
      "$1.5$"
    ],
    "correct_index": 0,
    "explanation": "קוטר $=2\\times$ רדיוס $=2\\times 3=6$."
  },
  {
    "id": "q-g6-circle-gapfill-e2",
    "topic_id": "g6-circle",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "קוטר מעגל הוא $10$ ס\"מ. מה רדיוסו?",
    "options": [
      "$5$",
      "$10$",
      "$20$",
      "$2.5$"
    ],
    "correct_index": 0,
    "explanation": "רדיוס $=$ קוטר $:2=10:2=5$."
  },
  {
    "id": "q-g6-average-gapfill-e1",
    "topic_id": "g6-average",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הממוצע של $2,4$:",
    "options": [
      "$3$",
      "$6$",
      "$2$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $(2+4):2=3$."
  },
  {
    "id": "q-g6-average-gapfill-e2",
    "topic_id": "g6-average",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הממוצע של $5,5,5$:",
    "options": [
      "$5$",
      "$15$",
      "$10$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "כל המספרים שווים, לכן הממוצע הוא $5$."
  },
  {
    "id": "q-g1-numbers-100-gapfill-h1",
    "topic_id": "g1-numbers-100",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "המספר $58$ מעוגל לעשרות הקרובות הוא:",
    "options": [
      "$60$",
      "$50$",
      "$58$",
      "$55$"
    ],
    "correct_index": 0,
    "explanation": "$58$ קרוב יותר ל-$60$ מאשר ל-$50$."
  },
  {
    "id": "q-g1-numbers-100-gapfill-h2",
    "topic_id": "g1-numbers-100",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מספר חסר ברצף: $23, 33, 43, \\square, 63$?",
    "options": [
      "$53$",
      "$52$",
      "$54$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "הרצף מתקדם בדילוגים של $10$: אחרי $43$ בא $53$."
  },
  {
    "id": "q-g1-add-sub-20-gapfill-h1",
    "topic_id": "g1-add-sub-20",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יש $9$ תפוחים. קנו עוד $7$ ואז אכלו $5$. כמה תפוחים נשארו?",
    "options": [
      "$11$",
      "$16$",
      "$14$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "קודם $9+7=16$, ואז $16-5=11$."
  },
  {
    "id": "q-g1-add-sub-20-gapfill-h2",
    "topic_id": "g1-add-sub-20",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מה המספר החסר: $8+\\square=15$?",
    "options": [
      "$7$",
      "$6$",
      "$9$",
      "$23$"
    ],
    "correct_index": 0,
    "explanation": "$15-8=7$."
  },
  {
    "id": "q-g1-shapes-gapfill-h1",
    "topic_id": "g1-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לצורה יש $4$ צלעות שוות וכל הזוויות שלה ישרות. איזו צורה זו?",
    "options": [
      "ריבוע",
      "מלבן",
      "משולש",
      "עיגול"
    ],
    "correct_index": 0,
    "explanation": "רק בריבוע כל הצלעות שוות וגם כל הזוויות ישרות (במלבן הצלעות לא תמיד שוות)."
  },
  {
    "id": "q-g1-shapes-gapfill-h2",
    "topic_id": "g1-shapes",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה משולשים מתקבלים כשחותכים ריבוע לאורך אלכסון אחד?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "חיתוך ריבוע לאורך אלכסון אחד נותן $2$ משולשים."
  },
  {
    "id": "q-g2-numbers-1000-gapfill-h1",
    "topic_id": "g2-numbers-1000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מספר בן 3 ספרות: במקום המאות $4$, בעשרות $0$, ביחידות $7$. מהו המספר?",
    "options": [
      "$407$",
      "$470$",
      "$047$",
      "$740$"
    ],
    "correct_index": 0,
    "explanation": "מרכיבים את המספר לפי המקומות: מאות-עשרות-יחידות = $4,0,7$ — כלומר $407$."
  },
  {
    "id": "q-g2-numbers-1000-gapfill-h2",
    "topic_id": "g2-numbers-1000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "עגלו את $685$ למאות הקרובות:",
    "options": [
      "$700$",
      "$600$",
      "$680$",
      "$690$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות היא $8$, ולכן מעגלים כלפי מעלה ל-$700$."
  },
  {
    "id": "q-g2-shapes-measure-gapfill-h1",
    "topic_id": "g2-shapes-measure",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מלבן שהיקפו $18$ ס\"מ ואורכו $6$ ס\"מ. מה רוחבו?",
    "options": [
      "$3$ ס\"מ",
      "$12$ ס\"מ",
      "$6$ ס\"מ",
      "$9$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "היקף $=2\\times(\\text{אורך}+\\text{רוחב})$: $18=2\\times(6+\\text{רוחב})$, ולכן רוחב $=3$."
  },
  {
    "id": "q-g2-shapes-measure-gapfill-h2",
    "topic_id": "g2-shapes-measure",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני מלבנים: הראשון $4\\times 3$, השני $2\\times 5$. באיזה מהם השטח גדול יותר?",
    "options": [
      "הראשון",
      "השני",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "שטח ראשון: $4\\times 3=12$. שטח שני: $2\\times 5=10$. $12>10$."
  },
  {
    "id": "q-g2-data-gapfill-h1",
    "topic_id": "g2-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בטבלה: כיתה א׳=$4$, כיתה ב׳=$7$, כיתה ג׳=$5$. כמה יותר ילדים בכיתה ב׳ מאשר בכיתה א׳?",
    "options": [
      "$3$",
      "$7$",
      "$4$",
      "$11$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $7-4=3$."
  },
  {
    "id": "q-g2-data-gapfill-h2",
    "topic_id": "g2-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות: אדום=$6$, כחול=$2$, ירוק=$4$. מה סך כל הילדים?",
    "options": [
      "$12$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $6+2+4=12$."
  },
  {
    "id": "q-g3-mul-div-100-gapfill-h1",
    "topic_id": "g3-mul-div-100",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $12\\times 12$?",
    "options": [
      "$144$",
      "$124$",
      "$132$",
      "$140$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $12\\times 12=144$."
  },
  {
    "id": "q-g3-mul-div-100-gapfill-h2",
    "topic_id": "g3-mul-div-100",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה קבוצות של $6$ יש ב-$54$?",
    "options": [
      "$9$",
      "$8$",
      "$10$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $54:6=9$."
  },
  {
    "id": "q-g3-fractions-unit-gapfill-h1",
    "topic_id": "g3-fractions-unit",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "סדרו מהקטן לגדול: $\\frac{1}{2},\\frac{1}{8},\\frac{1}{4}$.",
    "options": [
      "$\\frac{1}{8},\\frac{1}{4},\\frac{1}{2}$",
      "$\\frac{1}{2},\\frac{1}{4},\\frac{1}{8}$",
      "$\\frac{1}{4},\\frac{1}{8},\\frac{1}{2}$",
      "$\\frac{1}{2},\\frac{1}{8},\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "ככל שהמכנה גדול יותר, שבר היחידה קטן יותר."
  },
  {
    "id": "q-g3-fractions-unit-gapfill-h2",
    "topic_id": "g3-fractions-unit",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה שבר יחידה שווה בדיוק לחצי מ-$\\frac{1}{3}$?",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{9}$"
    ],
    "correct_index": 0,
    "explanation": "חצי מ-$\\frac{1}{3}$ הוא $\\frac{1}{3}\\div 2=\\frac{1}{6}$."
  },
  {
    "id": "q-g4-median-average-gapfill-h1",
    "topic_id": "g4-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בגרף עמודות: ינואר=$3$, פברואר=$5$, מרץ=$4$, אפריל=$8$. מה החציון של הנתונים?",
    "options": [
      "$4.5$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "מסדרים: $3,4,5,8$. מספר זוגי של ערכים — החציון הוא ממוצע שני האמצעיים: $(4+5):2=4.5$."
  },
  {
    "id": "q-g4-median-average-gapfill-h2",
    "topic_id": "g4-median-average",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חמישה ילדים קיבלו ציונים: $80,90,70,100,60$. מה הממוצע?",
    "options": [
      "$80$",
      "$90$",
      "$70$",
      "$85$"
    ],
    "correct_index": 0,
    "explanation": "סכום הציונים: $80+90+70+100+60=400$. $400:5=80$."
  },
  {
    "id": "q-g2-mul-div-intro-gapfill-e1",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $2\\times 3$?",
    "options": [
      "$6$",
      "$5$",
      "$8$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $2\\times 3=6$."
  },
  {
    "id": "q-g2-mul-div-intro-gapfill-e2",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו $10:2$?",
    "options": [
      "$5$",
      "$2$",
      "$10$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $10:2=5$."
  },
  {
    "id": "q-g2-mul-div-intro-gapfill-h1",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בכיתה יש $24$ תלמידים בקבוצות שוות של $4$. אם מוסיפים עוד $8$ תלמידים ושומרים על קבוצות של $4$, כמה קבוצות יהיו בסך הכל?",
    "options": [
      "$8$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "סך התלמידים אחרי התוספת: $24+8=32$. מספר הקבוצות: $32:4=8$."
  },
  {
    "id": "q-g2-mul-div-intro-gapfill-h2",
    "topic_id": "g2-mul-div-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהם שני המספרים שמכפלתם $20$ והפרשם $1$?",
    "options": [
      "$4$ ו־$5$",
      "$2$ ו־$10$",
      "$1$ ו־$20$",
      "$5$ ו־$3$"
    ],
    "correct_index": 0,
    "explanation": "$4\\times 5=20$ וגם $5-4=1$."
  },
  {
    "id": "q-g2-fractions-half-gapfill-e1",
    "topic_id": "g2-fractions-half",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "חצי מ-$4$ הוא:",
    "options": [
      "$2$",
      "$4$",
      "$1$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $4:2=2$."
  },
  {
    "id": "q-g2-fractions-half-gapfill-e2",
    "topic_id": "g2-fractions-half",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "רבע מ-$8$ הוא:",
    "options": [
      "$2$",
      "$4$",
      "$1$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "החישוב: $8:4=2$."
  },
  {
    "id": "q-g2-fractions-half-gapfill-h1",
    "topic_id": "g2-fractions-half",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פיצה נחתכה ל-$8$ חלקים שווים. איתי אכל רבע מהפיצה. כמה חלקים אכל איתי?",
    "options": [
      "$2$",
      "$4$",
      "$1$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "רבע מ-$8$ חלקים הוא $8:4=2$ חלקים."
  },
  {
    "id": "q-g2-fractions-half-gapfill-h2",
    "topic_id": "g2-fractions-half",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "יש $24$ סוכריות. נתנו חצי מהן לדני, ואז דני נתן רבע ממה שקיבל לחברו. כמה סוכריות נשארו לדני?",
    "options": [
      "$9$",
      "$12$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "חצי מ-$24$ הוא $12$. רבע מ-$12$ הוא $3$. נשארו לדני $12-3=9$."
  },
  {
    "id": "q-g3-numbers-10000-gapfill-e1",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $500$ או $50$?",
    "options": [
      "$500$",
      "$50$",
      "שווים",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "$500>50$."
  },
  {
    "id": "q-g3-numbers-10000-gapfill-e2",
    "topic_id": "g3-numbers-10000",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה ספרות יש במספר $10{,}000$?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "במספר $10{,}000$ יש $5$ ספרות."
  },
  {
    "id": "q-g3-numbers-10000-gapfill-h1",
    "topic_id": "g3-numbers-10000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "עגלו את $7{,}856$ למאות הקרובות, ולאחר מכן הוסיפו $200$.",
    "options": [
      "$8{,}100$",
      "$7{,}900$",
      "$8{,}000$",
      "$7{,}856$"
    ],
    "correct_index": 0,
    "explanation": "ספרת העשרות ב-$7{,}856$ היא $5$, ולכן מעגלים כלפי מעלה ל-$7{,}900$. ואז $7{,}900+200=8{,}100$."
  },
  {
    "id": "q-g3-numbers-10000-gapfill-h2",
    "topic_id": "g3-numbers-10000",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו המספר הגדול ביותר שאפשר להרכיב מהספרות $3,0,9,4$ (כל ספרה פעם אחת)?",
    "options": [
      "$9{,}430$",
      "$9{,}403$",
      "$4{,}390$",
      "$3{,}094$"
    ],
    "correct_index": 0,
    "explanation": "כדי לקבל את המספר הגדול ביותר, מסדרים את הספרות מהגדולה לקטנה: $9{,}430$."
  },
  {
    "id": "q-g4-decimals-intro-gapfill-e1",
    "topic_id": "g4-decimals-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה גדול יותר: $1.0$ או $0.9$?",
    "options": [
      "$1.0$",
      "$0.9$",
      "שווים",
      "$0.09$"
    ],
    "correct_index": 0,
    "explanation": "$1.0>0.9$."
  },
  {
    "id": "q-g4-decimals-intro-gapfill-e2",
    "topic_id": "g4-decimals-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כתבו את חצי כשבר עשרוני:",
    "options": [
      "$0.5$",
      "$0.05$",
      "$5$",
      "$1.5$"
    ],
    "correct_index": 0,
    "explanation": "חצי שווה ל-$0.5$."
  },
  {
    "id": "q-g4-decimals-intro-gapfill-h1",
    "topic_id": "g4-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "סדרו מהקטן לגדול: $0.45, 0.5, 0.09, 0.6$.",
    "options": [
      "$0.09,0.45,0.5,0.6$",
      "$0.6,0.5,0.45,0.09$",
      "$0.45,0.09,0.5,0.6$",
      "$0.09,0.5,0.45,0.6$"
    ],
    "correct_index": 0,
    "explanation": "משווים ספרה-ספרה: $0.09$ הקטן ביותר, ואז $0.45$, $0.5$, $0.6$."
  },
  {
    "id": "q-g4-decimals-intro-gapfill-h2",
    "topic_id": "g4-decimals-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מספר עשרוני נמצא בדיוק באמצע בין $0.3$ ל-$0.5$?",
    "options": [
      "$0.4$",
      "$0.35$",
      "$0.45$",
      "$0.2$"
    ],
    "correct_index": 0,
    "explanation": "האמצע בין $0.3$ ל-$0.5$ הוא $(0.3+0.5):2=0.4$."
  },
  {
    "id": "q-g1-count-20-gapfill-m2",
    "topic_id": "g1-count-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מי מהמספרים הבאים הכי גדול: $14, 9, 17$?",
    "options": [
      "$17$",
      "$14$",
      "$9$",
      "שווים"
    ],
    "correct_index": 0,
    "explanation": "$17$ הוא הגדול מבין השלושה."
  },
  {
    "id": "q-g6-composite-shapes-gapfill-m1",
    "topic_id": "g6-composite-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "צורה מורכבת ממלבן $5\\times 3$ ומלבן נוסף $2\\times 3$ (ללא חפיפה). מה השטח הכולל?",
    "options": [
      "$21$",
      "$15$",
      "$6$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "שטח ראשון: $5\\times 3=15$. שטח שני: $2\\times 3=6$. סך הכול: $15+6=21$."
  },
  {
    "id": "q-g6-composite-shapes-gapfill-m2",
    "topic_id": "g6-composite-shapes",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדי לחשב היקף של צורה מורכבת, סופרים:",
    "options": [
      "את כל הקטעים שמקיפים את הצורה מבחוץ",
      "רק שתי צלעות",
      "רק את השטח",
      "את מספר הפינות בלבד"
    ],
    "correct_index": 0,
    "explanation": "היקף הוא סכום אורכי כל הקטעים שמקיפים את הצורה מבחוץ."
  },
  {
    "id": "q-g1-count-20-restore-1",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר בא אחרי $9$?",
    "options": [
      "$10$",
      "$8$",
      "$11$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "המספר הבא אחרי $9$ בספירה הוא $10$."
  },
  {
    "id": "q-g1-count-20-restore-2",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר בא לפני $15$?",
    "options": [
      "$14$",
      "$16$",
      "$13$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "המספר שלפני $15$ בספירה הוא $14$."
  },
  {
    "id": "q-g1-count-20-restore-3",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "השלימו את הרצף: $5,6,7,\\square,9$",
    "options": [
      "$8$",
      "$10$",
      "$7$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "הרצף עולה באחד בכל פעם, לכן החסר הוא $8$."
  },
  {
    "id": "q-g1-count-20-restore-4",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $12$ או $18$?",
    "options": [
      "$18$",
      "$12$",
      "שווים",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$18$ נמצא רחוק יותר בספירה, ולכן גדול יותר."
  },
  {
    "id": "q-g1-count-20-restore-5",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר קטן יותר: $6$ או $2$?",
    "options": [
      "$2$",
      "$6$",
      "שווים",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$2$ נמצא קרוב יותר להתחלת הספירה, ולכן קטן יותר."
  },
  {
    "id": "q-g1-count-20-restore-6",
    "topic_id": "g1-count-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "ספרו לאחור: $20,19,18,\\square$",
    "options": [
      "$17$",
      "$16$",
      "$15$",
      "$21$"
    ],
    "correct_index": 0,
    "explanation": "בספירה לאחור כל מספר קטן באחד מהקודם, לכן אחרי $18$ בא $17$."
  },
  {
    "id": "q-g1-count-20-restore-7",
    "topic_id": "g1-count-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בדיוק באמצע בין $8$ ל-$10$?",
    "options": [
      "$9$",
      "$7$",
      "$11$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "בין $8$ ל-$10$ בספירה נמצא $9$."
  },
  {
    "id": "q-g1-count-20-restore-8",
    "topic_id": "g1-count-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סדרו מהקטן לגדול: $9,3,15$",
    "options": [
      "$3,9,15$",
      "$15,9,3$",
      "$9,3,15$",
      "$3,15,9$"
    ],
    "correct_index": 0,
    "explanation": "לפי סדר הספירה: $3$ הקטן ביותר, ואז $9$, ואז $15$."
  },
  {
    "id": "q-g1-count-20-restore-9",
    "topic_id": "g1-count-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה מהמספרים הכי קרוב ל-$10$: $7$, $14$, $19$?",
    "options": [
      "$14$",
      "$7$",
      "$19$",
      "$10$"
    ],
    "correct_index": 1,
    "explanation": "המרחק מ-$10$: ל-$7$ יש $3$, ל-$14$ יש $4$, ל-$19$ יש $9$. הכי קרוב הוא $7$."
  },
  {
    "id": "q-g1-count-20-restore-10",
    "topic_id": "g1-count-20",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה מספרים יש בין $5$ ל-$15$ (לא כולל את שני הקצוות)?",
    "options": [
      "$9$",
      "$10$",
      "$11$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "המספרים בין $5$ ל-$15$ הם $6,7,8,9,10,11,12,13,14$ — סך הכול $9$ מספרים."
  },
  {
    "id": "q-g2-data-restore-1",
    "topic_id": "g2-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות: תפוחים=$5$, בננות=$3$. איזה פרי יש יותר?",
    "options": [
      "תפוחים",
      "בננות",
      "שווה",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$5>3$, ולכן יש יותר תפוחים."
  },
  {
    "id": "q-g2-data-restore-2",
    "topic_id": "g2-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בטבלה: יום ראשון הגיעו $2$ ילדים, יום שני הגיעו $4$ ילדים. באיזה יום הגיעו יותר ילדים?",
    "options": [
      "יום שני",
      "יום ראשון",
      "שווה",
      "אין נתונים"
    ],
    "correct_index": 0,
    "explanation": "$4>2$, ולכן ביום שני הגיעו יותר ילדים."
  },
  {
    "id": "q-g2-data-restore-3",
    "topic_id": "g2-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בפיקטוגרם כל סמל 😀 מייצג ילד אחד. אם מופיעים $4$ סמלים, כמה ילדים מיוצגים?",
    "options": [
      "$4$",
      "$1$",
      "$8$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "כל סמל מייצג ילד אחד, ויש $4$ סמלים — לכן $4$ ילדים."
  },
  {
    "id": "q-g2-data-restore-4",
    "topic_id": "g2-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות: כדורים אדומים=$6$, כחולים=$3$, ירוקים=$5$. כמה כדורים בסך הכול?",
    "options": [
      "$14$",
      "$9$",
      "$11$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "מחברים את כל העמודות: $6+3+5=14$."
  },
  {
    "id": "q-g2-data-restore-5",
    "topic_id": "g2-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטבלה: כיתה א׳=$10$ תלמידים, כיתה ב׳=$12$, כיתה ג׳=$8$. באיזו כיתה הכי הרבה תלמידים?",
    "options": [
      "כיתה ב׳",
      "כיתה א׳",
      "כיתה ג׳",
      "שוות"
    ],
    "correct_index": 0,
    "explanation": "$12$ הוא המספר הגדול ביותר בטבלה."
  },
  {
    "id": "q-g2-data-restore-6",
    "topic_id": "g2-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בפיקטוגרם כל סמל 🍎 מייצג $2$ תפוחים. אם מופיעים $3$ סמלים, כמה תפוחים יש?",
    "options": [
      "$6$",
      "$3$",
      "$5$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "כל סמל מייצג $2$ תפוחים, ויש $3$ סמלים: $3\\times 2=6$."
  },
  {
    "id": "q-g2-data-restore-7",
    "topic_id": "g2-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "דיאגרמת עמודות מציגה מכירות בארבעה ימים: $3,5,2,6$. בכמה ימים היו יותר מ-$3$ מכירות?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ימים עם יותר מ-$3$ מכירות: $5$ ו-$6$ — סך הכול $2$ ימים."
  },
  {
    "id": "q-g1-count-20-enrich-1",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו המספר שבא מיד אחרי $19$?",
    "options": [
      "$20$",
      "$18$",
      "$21$",
      "$19$"
    ],
    "correct_index": 0,
    "explanation": "המספר הבא אחרי $19$ בספירה הוא $20$."
  },
  {
    "id": "q-g1-count-20-enrich-2",
    "topic_id": "g1-count-20",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו המספר שבא מיד לפני $20$?",
    "options": [
      "$19$",
      "$21$",
      "$18$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "המספר שלפני $20$ בספירה הוא $19$."
  },
  {
    "id": "q-g1-count-20-enrich-3",
    "topic_id": "g1-count-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "השלימו את הרצף: $11,12,13,\\square,15$",
    "options": [
      "$14$",
      "$16$",
      "$13$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "הרצף עולה באחד בכל פעם, לכן החסר הוא $14$."
  },
  {
    "id": "q-g1-count-20-enrich-4",
    "topic_id": "g1-count-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $20$ או $19$?",
    "options": [
      "$20$",
      "$19$",
      "שווים",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "$20$ נמצא רחוק יותר בספירה, ולכן גדול יותר."
  },
  {
    "id": "q-g1-count-20-enrich-5",
    "topic_id": "g1-count-20",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בדיוק באמצע בין $4$ ל-$6$?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "בין $4$ ל-$6$ בספירה נמצא $5$."
  },
  {
    "id": "q-g1-count-20-enrich-6",
    "topic_id": "g1-count-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סדרו מהגדול לקטן: $6,18,11$",
    "options": [
      "$18,11,6$",
      "$6,11,18$",
      "$11,18,6$",
      "$18,6,11$"
    ],
    "correct_index": 0,
    "explanation": "לפי סדר הספירה מהגדול לקטן: $18$, ואז $11$, ואז $6$."
  },
  {
    "id": "q-g1-count-20-enrich-7",
    "topic_id": "g1-count-20",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מספרים יש בין $1$ ל-$5$ (לא כולל את שני הקצוות)?",
    "options": [
      "$3$",
      "$4$",
      "$5$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "המספרים בין $1$ ל-$5$ הם $2,3,4$ — סך הכול $3$ מספרים."
  },
  {
    "id": "q-g1-count-20-enrich-8",
    "topic_id": "g1-count-20",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמספרים $8$, $16$, $3$ הכי רחוק מ-$10$?",
    "options": [
      "$3$",
      "$8$",
      "$16$",
      "כולם שווים"
    ],
    "correct_index": 0,
    "explanation": "המרחק מ-$10$: ל-$8$ יש $2$, ל-$16$ יש $6$, ל-$3$ יש $7$ — $3$ הכי רחוק."
  },
  {
    "id": "q-g2-data-enrich-1",
    "topic_id": "g2-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בטבלה: כלבים=$4$, חתולים=$6$. איזו חיה יש פחות?",
    "options": [
      "כלבים",
      "חתולים",
      "שווה",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$4<6$, ולכן יש פחות כלבים."
  },
  {
    "id": "q-g2-data-enrich-2",
    "topic_id": "g2-data",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות: כדורים כחולים=$7$, אדומים=$7$. מה ניתן לומר?",
    "options": [
      "יש מספר שווה מכל צבע",
      "יש יותר כחולים",
      "יש יותר אדומים",
      "אין נתונים מספיקים"
    ],
    "correct_index": 0,
    "explanation": "$7=7$, ולכן הכמויות שוות."
  },
  {
    "id": "q-g2-data-enrich-3",
    "topic_id": "g2-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בפיקטוגרם כל סמל ⭐ מייצג תלמיד אחד. אם מופיעים $6$ סמלים, כמה תלמידים מיוצגים?",
    "options": [
      "$6$",
      "$3$",
      "$12$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "כל סמל מייצג תלמיד אחד, ויש $6$ סמלים — לכן $6$ תלמידים."
  },
  {
    "id": "q-g2-data-enrich-4",
    "topic_id": "g2-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטבלה: יום א׳=$5$ מבקרים, יום ב׳=$3$, יום ג׳=$8$. באיזה יום הגיעו הכי מעט מבקרים?",
    "options": [
      "יום ב׳",
      "יום א׳",
      "יום ג׳",
      "שווה בכולם"
    ],
    "correct_index": 0,
    "explanation": "$3$ הוא המספר הקטן ביותר בטבלה — יום ב׳."
  },
  {
    "id": "q-g2-data-enrich-5",
    "topic_id": "g2-data",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטבלה: כיתה א׳=$9$ תלמידים, כיתה ב׳=$9$, כיתה ג׳=$11$. אילו שתי כיתות שוות בגודלן?",
    "options": [
      "כיתה א׳ וכיתה ב׳",
      "כיתה א׳ וכיתה ג׳",
      "כיתה ב׳ וכיתה ג׳",
      "כל השלוש"
    ],
    "correct_index": 0,
    "explanation": "כיתה א׳ וכיתה ב׳ מונות שתיהן $9$ תלמידים."
  },
  {
    "id": "q-g2-data-enrich-6",
    "topic_id": "g2-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בדיאגרמת עמודות: תפוחים=$4$, אגסים=$6$, בננות=$2$. כמה יותר אגסים יש מבננות?",
    "options": [
      "$4$",
      "$2$",
      "$6$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "ההפרש: $6-2=4$."
  },
  {
    "id": "q-g2-data-enrich-7",
    "topic_id": "g2-data",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בפיקטוגרם כל סמל 🐟 מייצג $3$ דגים. אם מופיעים $4$ סמלים, כמה דגים יש בסך הכול?",
    "options": [
      "$12$",
      "$4$",
      "$7$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "כל סמל מייצג $3$ דגים, ויש $4$ סמלים: $4\\times 3=12$."
  },
  {
    "id": "q-g2-data-enrich-8",
    "topic_id": "g2-data",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "דיאגרמת עמודות מציגה קריאת ספרים בחמישה ימים: $2,4,1,5,3$. בכמה ימים נקראו פחות מ-$3$ ספרים?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "ימים עם פחות מ-$3$ ספרים: $2$ ו-$1$ — סך הכול $2$ ימים."
  },
  {
    "id": "q-g3-geometry-enrich2-1",
    "topic_id": "g3-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "קווים מקבילים לעולם לא:",
    "options": [
      "נפגשים",
      "נמצאים באותו מרחק זה מזה",
      "ישרים",
      "נמדדים"
    ],
    "correct_index": 0,
    "explanation": "התכונה המרכזית של קווים מקבילים היא שהם לעולם לא נפגשים."
  },
  {
    "id": "q-g3-geometry-enrich2-2",
    "topic_id": "g3-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך נקראת זווית הקטנה מ-$90°$?",
    "options": [
      "זווית חדה",
      "זווית ישרה",
      "זווית קהה",
      "זווית שטוחה"
    ],
    "correct_index": 0,
    "explanation": "זווית הקטנה מ-$90°$ נקראת זווית חדה."
  },
  {
    "id": "q-g3-geometry-enrich2-3",
    "topic_id": "g3-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך נקראת זווית הגדולה מ-$90°$ וקטנה מ-$180°$?",
    "options": [
      "זווית קהה",
      "זווית חדה",
      "זווית ישרה",
      "זווית שטוחה"
    ],
    "correct_index": 0,
    "explanation": "זווית בין $90°$ ל-$180°$ נקראת זווית קהה."
  },
  {
    "id": "q-g3-geometry-enrich2-4",
    "topic_id": "g3-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש שיש בו זווית אחת גדולה מ-$90°$ נקרא:",
    "options": [
      "משולש קהה-זווית",
      "משולש חד-זוויות",
      "משולש ישר-זווית",
      "משולש שטוח"
    ],
    "correct_index": 0,
    "explanation": "משולש עם זווית קהה אחת (גדולה מ-$90°$) נקרא קהה-זווית."
  },
  {
    "id": "q-g3-geometry-enrich2-5",
    "topic_id": "g3-geometry",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לריבוע יש $4$ זוויות. כל זווית בריבוע היא:",
    "options": [
      "זווית ישרה ($90°$)",
      "זווית חדה",
      "זווית קהה",
      "זווית שטוחה"
    ],
    "correct_index": 0,
    "explanation": "כל זוויות הריבוע הן זוויות ישרות, בדיוק כמו פינת דף."
  },
  {
    "id": "q-g3-geometry-enrich2-6",
    "topic_id": "g3-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סדרו מהקטנה לגדולה: זווית ישרה, זווית חדה, זווית קהה",
    "options": [
      "חדה, ישרה, קהה",
      "קהה, ישרה, חדה",
      "ישרה, חדה, קהה",
      "חדה, קהה, ישרה"
    ],
    "correct_index": 0,
    "explanation": "לפי הגודל: חדה $<90°$, ישרה $=90°$, קהה $>90°$."
  },
  {
    "id": "q-g3-geometry-enrich2-7",
    "topic_id": "g3-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "משולש שיש בו זווית של $95°$ הוא משולש:",
    "options": [
      "קהה-זווית",
      "חד-זוויות",
      "ישר-זווית",
      "שטוח"
    ],
    "correct_index": 0,
    "explanation": "$95°$ גדולה מ-$90°$, ולכן זהו משולש קהה-זווית."
  },
  {
    "id": "q-g3-geometry-enrich2-8",
    "topic_id": "g3-geometry",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה זוג קווים לעולם לא נפגש ותמיד נמצא באותו מרחק קבוע זה מזה?",
    "options": [
      "קווים מקבילים",
      "קווים מאונכים",
      "קווים חופפים",
      "קווים נחתכים"
    ],
    "correct_index": 0,
    "explanation": "זו ההגדרה של קווים מקבילים."
  },
  {
    "id": "q-g3-geometry-enrich2-9",
    "topic_id": "g3-geometry",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במשולש שווה-צלעות (כל צלעותיו שוות), כל זוויותיו הן $60°$. אילו סוג משולש הוא לפי סיווג הזוויות?",
    "options": [
      "חד-זוויות (כי כל הזוויות קטנות מ-$90°$)",
      "ישר-זווית",
      "קהה-זווית",
      "שטוח"
    ],
    "correct_index": 0,
    "explanation": "$60°<90°$ בכל אחת משלוש הזוויות, ולכן משולש שווה-צלעות הוא תמיד חד-זוויות."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-1",
    "topic_id": "g3-fractions-unit",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "\"אחד מתוך שלושה\" נכתב כשבר:",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{3}{1}$",
      "$3$",
      "$\\frac{1}{1}$"
    ],
    "correct_index": 0,
    "explanation": "1 מתוך 3 נכתב כשבר $\\frac{1}{3}$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-2",
    "topic_id": "g3-fractions-unit",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "\"אחד מתוך שמונה\" נכתב כשבר:",
    "options": [
      "$\\frac{1}{8}$",
      "$\\frac{8}{1}$",
      "$8$",
      "$\\frac{1}{1}$"
    ],
    "correct_index": 0,
    "explanation": "1 מתוך 8 נכתב כשבר $\\frac{1}{8}$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-3",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{1}{3}$ או $\\frac{1}{8}$?",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{8}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ככל שהמכנה קטן יותר, שבר היחידה גדול יותר — ולכן $\\frac{1}{3}$ גדול מ-$\\frac{1}{8}$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-4",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{4}$ מ-$12$?",
    "options": [
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{4}$ מ-$12$ הוא $12\\div 4=3$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-5",
    "topic_id": "g3-fractions-unit",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{5}$ מ-$20$?",
    "options": [
      "$4$",
      "$5$",
      "$10$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{5}$ מ-$20$ הוא $20\\div 5=4$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-6",
    "topic_id": "g3-fractions-unit",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר קטן יותר: $\\frac{1}{10}$ או $\\frac{1}{6}$?",
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{1}{6}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ככל שהמכנה גדול יותר, שבר היחידה קטן יותר — ולכן $\\frac{1}{10}$ קטן מ-$\\frac{1}{6}$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-7",
    "topic_id": "g3-fractions-unit",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סדרו מהגדול לקטן: $\\frac{1}{2},\\frac{1}{10},\\frac{1}{5}$",
    "options": [
      "$\\frac{1}{2},\\frac{1}{5},\\frac{1}{10}$",
      "$\\frac{1}{10},\\frac{1}{5},\\frac{1}{2}$",
      "$\\frac{1}{5},\\frac{1}{2},\\frac{1}{10}$",
      "$\\frac{1}{2},\\frac{1}{10},\\frac{1}{5}$"
    ],
    "correct_index": 0,
    "explanation": "ככל שהמכנה קטן יותר, השבר גדול יותר: $\\frac{1}{2}$ הגדול ביותר, ואז $\\frac{1}{5}$, ואז $\\frac{1}{10}$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-8",
    "topic_id": "g3-fractions-unit",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה שבר יחידה שווה בדיוק לחצי מ-$\\frac{1}{4}$?",
    "options": [
      "$\\frac{1}{8}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{6}$",
      "$\\frac{2}{4}$"
    ],
    "correct_index": 0,
    "explanation": "חצי מ-$\\frac{1}{4}$ הוא $\\frac{1}{4}\\div 2=\\frac{1}{8}$."
  },
  {
    "id": "q-g3-fractions-unit-enrich2-9",
    "topic_id": "g3-fractions-unit",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $\\frac{1}{2}$ מ-$\\frac{1}{5}$ (כשבר יחידה)?",
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{1}{7}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{5}$"
    ],
    "correct_index": 0,
    "explanation": "חצי מ-$\\frac{1}{5}$ הוא $\\frac{1}{5}\\div 2=\\frac{1}{10}$."
  },
  {
    "id": "q-g5-fractions-reduce-expand-x2-1",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הרחיבו את השבר $\\frac{1}{2}$ למכנה $6$.",
    "options": [
      "$\\frac{3}{6}$",
      "$\\frac{2}{6}$",
      "$\\frac{1}{6}$",
      "$\\frac{4}{6}$"
    ],
    "correct_index": 0,
    "explanation": "מרחיבים פי $3$ (כי $6\\div2=3$): $\\frac{1\\times3}{2\\times3}=\\frac{3}{6}$."
  },
  {
    "id": "q-g5-fractions-reduce-expand-x2-2",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו המכנה המשותף הקטן ביותר של $\\frac{1}{6}$ ו-$\\frac{1}{8}$?",
    "options": [
      "$24$",
      "$48$",
      "$14$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$6=2\\times3$, $8=2^3$; המכנה המשותף הקטן ביותר הוא $2^3\\times3=24$."
  },
  {
    "id": "q-g5-fractions-reduce-expand-x2-3",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "צמצמו את השבר $\\frac{36}{48}$ לשבר הפשוט ביותר.",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{2}{3}$",
      "$\\frac{9}{12}$",
      "$\\frac{6}{8}$"
    ],
    "correct_index": 0,
    "explanation": "המחלק המשותף הגדול ביותר של $36$ ו-$48$ הוא $12$: $\\frac{36\\div12}{48\\div12}=\\frac{3}{4}$."
  },
  {
    "id": "q-g5-fractions-reduce-expand-x2-4",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו המכנה המשותף הקטן ביותר של $\\frac{3}{10}$ ו-$\\frac{7}{15}$?",
    "options": [
      "$30$",
      "$150$",
      "$25$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "$10=2\\times5$, $15=3\\times5$; המכנה המשותף הקטן ביותר הוא $2\\times3\\times5=30$."
  },
  {
    "id": "q-g5-fractions-reduce-expand-x2-5",
    "topic_id": "g5-fractions-reduce-expand",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "צמצמו לשבר הפשוט ביותר: $\\frac{84}{126}$.",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$",
      "$\\frac{42}{63}$",
      "$\\frac{14}{21}$"
    ],
    "correct_index": 0,
    "explanation": "המחלק המשותף הגדול ביותר של $84$ ו-$126$ הוא $42$: $\\frac{84\\div42}{126\\div42}=\\frac{2}{3}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-1",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה שווה $\\frac{2}{5}+\\frac{1}{5}$?",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{3}{10}$",
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$"
    ],
    "correct_index": 0,
    "explanation": "מכנים שווים: מחברים מונים: $2+1=3$, נשאר $\\frac{3}{5}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-2",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה שווה $\\frac{1}{2}+\\frac{1}{4}$?",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{2}{6}$",
      "$\\frac{1}{6}$",
      "$\\frac{2}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$4$ כפולה של $2$: $\\frac{1}{2}=\\frac{2}{4}$, ואז $\\frac{2}{4}+\\frac{1}{4}=\\frac{3}{4}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-3",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה שווה $\\frac{5}{6}-\\frac{1}{6}$?",
    "options": [
      "$\\frac{4}{6}$",
      "$\\frac{4}{12}$",
      "$\\frac{6}{6}$",
      "$\\frac{1}{6}$"
    ],
    "correct_index": 0,
    "explanation": "מכנים שווים: מחסרים מונים: $5-1=4$, נשאר $\\frac{4}{6}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-4",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה שווה $1\\frac{1}{3}+\\frac{1}{3}$?",
    "options": [
      "$1\\frac{2}{3}$",
      "$2\\frac{1}{3}$",
      "$1\\frac{1}{3}$",
      "$\\frac{2}{3}$"
    ],
    "correct_index": 0,
    "explanation": "מחברים את השלם בנפרד ואת השברים בנפרד: $1+\\left(\\frac{1}{3}+\\frac{1}{3}\\right)=1\\frac{2}{3}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-5",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה שווה $\\frac{2}{3}+\\frac{1}{6}$?",
    "options": [
      "$\\frac{5}{6}$",
      "$\\frac{3}{9}$",
      "$\\frac{3}{6}$",
      "$\\frac{1}{2}$"
    ],
    "correct_index": 0,
    "explanation": "$6$ כפולה של $3$: $\\frac{2}{3}=\\frac{4}{6}$, ואז $\\frac{4}{6}+\\frac{1}{6}=\\frac{5}{6}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-6",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה שווה $2\\frac{1}{4}-\\frac{3}{4}$?",
    "options": [
      "$1\\frac{1}{2}$",
      "$1\\frac{3}{4}$",
      "$2\\frac{1}{2}$",
      "$1\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$2\\frac{1}{4}=1\\frac{5}{4}$ (שואלים שלם), ואז $1\\frac{5}{4}-\\frac{3}{4}=1\\frac{2}{4}=1\\frac{1}{2}$."
  },
  {
    "id": "q-g5-fractions-add-sub-x2-7",
    "topic_id": "g5-fractions-add-sub",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה שווה $\\frac{3}{4}+\\frac{5}{6}$?",
    "options": [
      "$1\\frac{7}{12}$",
      "$1\\frac{1}{2}$",
      "$\\frac{19}{10}$",
      "$1\\frac{5}{12}$"
    ],
    "correct_index": 0,
    "explanation": "מכנה משותף $12$: $\\frac{3}{4}=\\frac{9}{12}$, $\\frac{5}{6}=\\frac{10}{12}$; $\\frac{9}{12}+\\frac{10}{12}=\\frac{19}{12}=1\\frac{7}{12}$."
  },
  {
    "id": "q-g5-fractions-mul-whole-x2-1",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה שווה $3\\times\\frac{1}{4}$?",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{1}{12}$",
      "$\\frac{4}{3}$",
      "$\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$3\\times\\frac{1}{4}=\\frac{3\\times1}{4}=\\frac{3}{4}$."
  },
  {
    "id": "q-g5-fractions-mul-whole-x2-2",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה שווה $5\\times1\\frac{2}{3}$?",
    "options": [
      "$8\\frac{1}{3}$",
      "$7\\frac{2}{3}$",
      "$8\\frac{2}{3}$",
      "$\\frac{25}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$1\\frac{2}{3}=\\frac{5}{3}$; $5\\times\\frac{5}{3}=\\frac{25}{3}=8\\frac{1}{3}$."
  },
  {
    "id": "q-g5-fractions-mul-whole-x2-3",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה שווה $6\\times2\\frac{3}{4}$?",
    "options": [
      "$16\\frac{1}{2}$",
      "$16\\frac{3}{4}$",
      "$17\\frac{1}{2}$",
      "$12\\frac{3}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$2\\frac{3}{4}=\\frac{11}{4}$; $6\\times\\frac{11}{4}=\\frac{66}{4}=16\\frac{2}{4}=16\\frac{1}{2}$."
  },
  {
    "id": "q-g5-fractions-mul-whole-x2-4",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה שווה $4\\times3\\frac{5}{6}$?",
    "options": [
      "$15\\frac{1}{3}$",
      "$15\\frac{2}{3}$",
      "$14\\frac{1}{3}$",
      "$\\frac{92}{4}$"
    ],
    "correct_index": 0,
    "explanation": "$3\\frac{5}{6}=\\frac{23}{6}$; $4\\times\\frac{23}{6}=\\frac{92}{6}=15\\frac{2}{6}=15\\frac{1}{3}$."
  },
  {
    "id": "q-g5-fractions-mul-whole-x2-5",
    "topic_id": "g5-fractions-mul-whole",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "התוצאה של $8\\times\\frac{5}{6}$ קרובה יותר לאיזה מספר שלם?",
    "options": [
      "$7$",
      "$6$",
      "$8$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$8\\times\\frac{5}{6}=\\frac{40}{6}=6\\frac{4}{6}\\approx6.67$, קרוב יותר ל-$7$."
  },
  {
    "id": "q-g5-decimals-ops-x2-1",
    "topic_id": "g5-decimals-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה שווה $2.3+1.4$?",
    "options": [
      "$3.7$",
      "$3.6$",
      "$3.8$",
      "$2.7$"
    ],
    "correct_index": 0,
    "explanation": "מיישרים נקודות עשרוניות: $2.3+1.4=3.7$."
  },
  {
    "id": "q-g5-decimals-ops-x2-2",
    "topic_id": "g5-decimals-ops",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $0.6$ או $0.45$?",
    "options": [
      "$0.6$",
      "$0.45$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$0.6=0.60$, ו-$60$ מאיות גדול מ-$45$ מאיות."
  },
  {
    "id": "q-g5-mul-div-adv-x2-1",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה שווה $250+130$?",
    "options": [
      "$380$",
      "$370$",
      "$390$",
      "$280$"
    ],
    "correct_index": 0,
    "explanation": "$250+130=380$."
  },
  {
    "id": "q-g5-mul-div-adv-x2-2",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהי התוצאה של $18\\times4$?",
    "options": [
      "$72$",
      "$68$",
      "$82$",
      "$76$"
    ],
    "correct_index": 0,
    "explanation": "$18\\times4=72$."
  },
  {
    "id": "q-g5-mul-div-adv-x2-3",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בחילוק $53\\div6$, מהי השארית?",
    "options": [
      "$5$",
      "$3$",
      "$8$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "$6\\times8=48$, ו-$53-48=5$; המנה $8$ והשארית $5$."
  },
  {
    "id": "q-g5-mul-div-adv-x2-4",
    "topic_id": "g5-mul-div-adv",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה שווה $(15+9)\\div3$?",
    "options": [
      "$8$",
      "$24$",
      "$12$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "קודם הסוגריים: $15+9=24$, ואז $24\\div3=8$."
  },
  {
    "id": "q-g5-geometry-x2-1",
    "topic_id": "g5-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה ההיקף של מלבן באורך $5$ וברוחב $3$?",
    "options": [
      "$16$",
      "$15$",
      "$8$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "היקף מלבן $=2\\times(5+3)=16$."
  },
  {
    "id": "q-g5-geometry-x2-2",
    "topic_id": "g5-geometry",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה השטח של מלבן באורך $6$ וברוחב $2$?",
    "options": [
      "$12$",
      "$16$",
      "$8$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "שטח מלבן $=6\\times2=12$."
  },
  {
    "id": "q-g5-data-frequency-x2-1",
    "topic_id": "g5-data-frequency",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בטבלת שכיחויות נספרו: אדום-$4$, כחול-$7$, ירוק-$2$. מהי השכיחות של הצבע הכחול?",
    "options": [
      "$7$",
      "$4$",
      "$2$",
      "$13$"
    ],
    "correct_index": 0,
    "explanation": "השכיחות של כחול היא מספר הפעמים שהוא נספר: $7$."
  },
  {
    "id": "q-g5-data-frequency-x2-2",
    "topic_id": "g5-data-frequency",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "נספרו ציונים: $85$ מופיע $3$ פעמים, $90$ מופיע $5$ פעמים, $75$ מופיע $4$ פעמים. כמה תלמידים נספרו בסך הכול?",
    "options": [
      "$12$",
      "$3$",
      "$5$",
      "$250$"
    ],
    "correct_index": 0,
    "explanation": "סוכמים את כל השכיחויות: $3+5+4=12$."
  },
  {
    "id": "q-g5-data-frequency-x2-3",
    "topic_id": "g5-data-frequency",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בפיקטוגרם כל סמל מייצג $4$ תלמידים. בשורה מסוימת מופיעים $3$ סמלים שלמים וחצי סמל. כמה תלמידים מיוצגים בשורה?",
    "options": [
      "$14$",
      "$12$",
      "$16$",
      "$7$"
    ],
    "correct_index": 0,
    "explanation": "$3$ סמלים שלמים $=3\\times4=12$, וחצי סמל $=2$; ביחד $12+2=14$."
  },
  {
    "id": "q-g5-median-average-x2-1",
    "topic_id": "g5-median-average",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו הממוצע של $4$ ו-$6$?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "ממוצע $=\\frac{4+6}{2}=5$."
  },
  {
    "id": "q-g5-median-average-x2-2",
    "topic_id": "g5-median-average",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו החציון של הרשימה $3,8,5$ (אחרי מיון)?",
    "options": [
      "$5$",
      "$3$",
      "$8$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "אחרי מיון: $3,5,8$; הערך האמצעי הוא $5$."
  },
  {
    "id": "q-g5-numbers-million-x2-1",
    "topic_id": "g5-numbers-million",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה אפסים יש במספר מיליון ($1{,}000{,}000$)?",
    "options": [
      "$6$",
      "$5$",
      "$7$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "מיליון נכתב $1{,}000{,}000$ — ספרה $1$ ואחריה $6$ אפסים."
  },
  {
    "id": "q-g5-numbers-million-x2-2",
    "topic_id": "g5-numbers-million",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו המספר הגדול יותר: $3{,}450{,}900$ או $3{,}450{,}890$?",
    "options": [
      "$3{,}450{,}900$",
      "$3{,}450{,}890$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "שתי הספרות הראשונות זהות עד המאות; במקום המאות $9>8$, לכן $3{,}450{,}900$ גדול יותר."
  },
  {
    "id": "q-g5-numbers-million-x2-3",
    "topic_id": "g5-numbers-million",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו העוקב של $999{,}999$?",
    "options": [
      "$1{,}000{,}000$",
      "$999{,}998$",
      "$1{,}000{,}001$",
      "$900{,}000$"
    ],
    "correct_index": 0,
    "explanation": "העוקב הוא המספר הבא, גדול ב-$1$: $999{,}999+1=1{,}000{,}000$."
  },
  {
    "id": "q-g5-primes-x2-1",
    "topic_id": "g5-primes",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם $2$ הוא מספר ראשוני?",
    "options": [
      "כן",
      "לא",
      "רק אם הוא זוגי",
      "רק אם הוא אי-זוגי"
    ],
    "correct_index": 0,
    "explanation": "ל-$2$ יש בדיוק שני מחלקים: $1$ ו-$2$ עצמו, לכן הוא ראשוני (המספר הראשוני היחיד שהוא זוגי)."
  },
  {
    "id": "q-g5-primes-x2-2",
    "topic_id": "g5-primes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "פרקו את $60$ לגורמים ראשוניים.",
    "options": [
      "$2\\times2\\times3\\times5$",
      "$2\\times3\\times10$",
      "$2\\times2\\times15$",
      "$4\\times3\\times5$"
    ],
    "correct_index": 0,
    "explanation": "$60=2\\times30=2\\times2\\times15=2\\times2\\times3\\times5$ — כל הגורמים ראשוניים."
  },
  {
    "id": "q-g5-primes-x2-3",
    "topic_id": "g5-primes",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה מספרים ראשוניים יש בין $20$ ל-$30$?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "בין $20$ ל-$30$ הראשוניים הם $23$ ו-$29$ בלבד — סך הכול $2$."
  },
  {
    "id": "q-g5-fractions-models-x2-1",
    "topic_id": "g5-fractions-models",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה שבר מיוצג כשמחלקים עיגול ל-$4$ חלקים שווים וצובעים חלק אחד?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{4}{1}$",
      "$\\frac{3}{4}$"
    ],
    "correct_index": 0,
    "explanation": "צבעו $1$ מתוך $4$ חלקים שווים — זה $\\frac{1}{4}$."
  },
  {
    "id": "q-g5-fractions-models-x2-2",
    "topic_id": "g5-fractions-models",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "על ישר המספרים, השבר $\\frac{9}{4}$ נמצא בין אילו שני מספרים שלמים?",
    "options": [
      "$2$ ל-$3$",
      "$1$ ל-$2$",
      "$3$ ל-$4$",
      "$0$ ל-$1$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{9}{4}=2\\frac{1}{4}$, כלומר נמצא בין $2$ ל-$3$."
  },
  {
    "id": "q-g5-fractions-models-x2-3",
    "topic_id": "g5-fractions-models",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה שבר מסומן בדיוק באמצע המרחק בין $1$ ל-$2$ על ישר המספרים?",
    "options": [
      "$\\frac{3}{2}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{4}{2}$"
    ],
    "correct_index": 0,
    "explanation": "האמצע בין $1$ ל-$2$ הוא $1\\frac{1}{2}=\\frac{3}{2}$."
  },
  {
    "id": "q-g5-fractions-models-x2-4",
    "topic_id": "g5-fractions-models",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "על ישר המספרים מסומנת נקודה בדיוק בין $\\frac{6}{4}$ ל-$\\frac{10}{4}$. איזה שבר מתאים לנקודה הזו?",
    "options": [
      "$\\frac{8}{4}$",
      "$\\frac{7}{4}$",
      "$\\frac{9}{4}$",
      "$2\\frac{1}{4}$"
    ],
    "correct_index": 0,
    "explanation": "המרחק בין $\\frac{6}{4}$ ל-$\\frac{10}{4}$ הוא $\\frac{4}{4}=1$, וחציו הוא $\\frac{2}{4}$; $\\frac{6}{4}+\\frac{2}{4}=\\frac{8}{4}=2$."
  },
  {
    "id": "q-g5-fractions-models-x2-5",
    "topic_id": "g5-fractions-models",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה מהשברים הבאים נמצא בין $1$ ל-$2$ על ישר המספרים?",
    "options": [
      "$\\frac{7}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{11}{5}$",
      "$\\frac{5}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{7}{5}=1\\frac{2}{5}$, שנמצא בין $1$ ל-$2$; לעומת זאת $\\frac{4}{5}<1$ ו-$\\frac{11}{5}>2$."
  },
  {
    "id": "q-g5-fractions-meaning-x2-1",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה שווה $\\frac{3}{4}$ כתוצאת חילוק?",
    "options": [
      "$3\\div4$",
      "$4\\div3$",
      "$3\\times4$",
      "$3+4$"
    ],
    "correct_index": 0,
    "explanation": "שבר הוא תוצאת חילוק: $\\frac{3}{4}=3\\div4$."
  },
  {
    "id": "q-g5-fractions-meaning-x2-2",
    "topic_id": "g5-fractions-meaning",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזה מספר שלם שווה השבר המדומה $\\frac{5}{5}$?",
    "options": [
      "$1$",
      "$5$",
      "$0$",
      "$\\frac{1}{5}$"
    ],
    "correct_index": 0,
    "explanation": "כאשר המונה שווה למכנה, השבר שווה ל-$1$ שלם: $\\frac{5}{5}=1$."
  },
  {
    "id": "q-g5-fractions-compare-x2-1",
    "topic_id": "g5-fractions-compare",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{3}{5}$ או $\\frac{1}{5}$?",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{1}{5}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מכנים שווים, לכן משווים מונים בלבד: $3>1$."
  },
  {
    "id": "q-g5-fractions-compare-x2-2",
    "topic_id": "g5-fractions-compare",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "השוו בעזרת מכנה משותף: $\\frac{5}{6}$ לעומת $\\frac{7}{9}$.",
    "options": [
      "$\\frac{5}{6}>\\frac{7}{9}$",
      "$\\frac{5}{6}<\\frac{7}{9}$",
      "$\\frac{5}{6}=\\frac{7}{9}$",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "מכנה משותף $18$: $\\frac{5}{6}=\\frac{15}{18}$, $\\frac{7}{9}=\\frac{14}{18}$; $15>14$."
  },
  {
    "id": "q-g5-fractions-compare-x2-3",
    "topic_id": "g5-fractions-compare",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{9}{10}$ או $\\frac{11}{12}$? (רמז: השלמה לשלם)",
    "options": [
      "$\\frac{11}{12}$",
      "$\\frac{9}{10}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ל-$\\frac{9}{10}$ חסר $\\frac{1}{10}$ להשלמה לשלם, ול-$\\frac{11}{12}$ חסר $\\frac{1}{12}$. מכיוון ש-$\\frac{1}{12}<\\frac{1}{10}$, מתקיים $\\frac{11}{12}>\\frac{9}{10}$."
  },
  {
    "id": "q-g5-fractions-compare-x2-4",
    "topic_id": "g5-fractions-compare",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{4}{9}$ או $\\frac{4}{7}$?",
    "options": [
      "$\\frac{4}{7}$",
      "$\\frac{4}{9}$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כשהמונים שווים, השבר עם המכנה הקטן יותר גדול יותר: $\\frac{4}{7}>\\frac{4}{9}$."
  },
  {
    "id": "q-g5-fractions-compare-x2-5",
    "topic_id": "g5-fractions-compare",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איזה מהסידורים הבאים נכון, מהקטן לגדול?",
    "options": [
      "$\\frac{1}{5}<\\frac{2}{5}<\\frac{3}{5}$",
      "$\\frac{3}{5}<\\frac{2}{5}<\\frac{1}{5}$",
      "$\\frac{2}{5}<\\frac{1}{5}<\\frac{3}{5}$",
      "$\\frac{1}{5}<\\frac{3}{5}<\\frac{2}{5}$"
    ],
    "correct_index": 0,
    "explanation": "מכנים שווים, לכן ממיינים לפי המונים: $1<2<3$."
  },
  {
    "id": "q-g5-decimals-intro-x2-1",
    "topic_id": "g5-decimals-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה שווה $0.1\\times10$?",
    "options": [
      "$1$",
      "$0.1$",
      "$10$",
      "$0.01$"
    ],
    "correct_index": 0,
    "explanation": "כפל ב-$10$: הנקודה זזה ימינה מקום אחד: $0.1\\times10=1$."
  },
  {
    "id": "q-g5-decimals-intro-x2-2",
    "topic_id": "g5-decimals-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה עשיריות יש במספר $0.7$?",
    "options": [
      "$7$",
      "$0.7$",
      "$70$",
      "$17$"
    ],
    "correct_index": 0,
    "explanation": "הספרה הראשונה אחרי הנקודה היא ספרת העשיריות: $0.7$ הוא $7$ עשיריות."
  },
  {
    "id": "q-g5-triangle-height-x2-1",
    "topic_id": "g5-triangle-height",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך נקרא הקטע המאונך מקודקוד המשולש אל הצלע שמולו?",
    "options": [
      "גובה",
      "תיכון",
      "אנך אמצעי",
      "היקף"
    ],
    "correct_index": 0,
    "explanation": "הקטע המאונך מקודקוד אל הצלע שמולו (הבסיס), או להמשכה, נקרא גובה."
  },
  {
    "id": "q-g5-triangle-height-x2-2",
    "topic_id": "g5-triangle-height",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במשולש קהה-זווית, חלק מהגבהים נופלים:",
    "options": [
      "מחוץ למשולש, על המשך הבסיס",
      "תמיד בתוך המשולש",
      "תמיד בדיוק על קודקוד",
      "לא ניתן לצייר אותם כלל"
    ],
    "correct_index": 0,
    "explanation": "בקהה-זווית יש זווית גדולה מ-$90°$, ולכן חלק מהגבהים נופלים מחוץ למשולש, על המשך הבסיס."
  },
  {
    "id": "q-g5-triangle-height-x2-3",
    "topic_id": "g5-triangle-height",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "במשולש ישר-זווית, כמה מבין $3$ הגבהים הם צלעות של המשולש עצמו?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "בישר-זווית שני הניצבים משמשים כגבהים זה לזה — לכן $2$ מתוך $3$ הגבהים הם צלעות."
  },
  {
    "id": "q-g5-triangle-height-x2-4",
    "topic_id": "g5-triangle-height",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כדי לחשב שטח משולש לפי בסיס וגובה, הגובה חייב להיות:",
    "options": [
      "מאונך לבסיס הנבחר",
      "מקביל לבסיס הנבחר",
      "אחת הצלעות האחרות",
      "האלכסון הארוך ביותר"
    ],
    "correct_index": 0,
    "explanation": "השטח מחושב רק כאשר הגובה מאונך (בזווית ישרה) לבסיס שבחרתם."
  },
  {
    "id": "q-g5-triangle-height-x2-5",
    "topic_id": "g5-triangle-height",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כדי לסרטט את הגובה מקודקוד $A$ במשולש $ABC$, לאיזו צלע צריך להיות הגובה מאונך?",
    "options": [
      "לצלע $BC$ (או להמשכה)",
      "לצלע $AB$",
      "לצלע $AC$",
      "לאף אחת מהצלעות"
    ],
    "correct_index": 0,
    "explanation": "הגובה מקודקוד $A$ תמיד מאונך לצלע שמולו — $BC$ — או להמשכה שלה."
  },
  {
    "id": "q-g5-triangle-area-x2-1",
    "topic_id": "g5-triangle-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "משולש שבסיסו $11$ ס\"מ וגובהו $4$ ס\"מ. מה שטחו?",
    "options": [
      "$22$ סמ\"ר",
      "$30$ סמ\"ר",
      "$15$ סמ\"ר",
      "$44$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח משולש $=\\frac{11\\times4}{2}=22$ סמ\"ר."
  },
  {
    "id": "q-g5-triangle-area-x2-2",
    "topic_id": "g5-triangle-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה היקף משולש שצלעותיו $6$, $8$ ו-$10$ ס\"מ?",
    "options": [
      "$24$ ס\"מ",
      "$48$ ס\"מ",
      "$14$ ס\"מ",
      "$18$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "היקף משולש $=6+8+10=24$ ס\"מ."
  },
  {
    "id": "q-g5-parallelogram-height-x2-1",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הגובה של מקבילית הוא:",
    "options": [
      "המרחק המאונך בין הבסיסים",
      "הצלע המשופעת",
      "האלכסון",
      "היקף המקבילית"
    ],
    "correct_index": 0,
    "explanation": "הגובה הוא תמיד המרחק המאונך בין שני הבסיסים המקבילים, לא הצלע המשופעת."
  },
  {
    "id": "q-g5-parallelogram-height-x2-2",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה גבהים אפשריים שונים יש למקבילית?",
    "options": [
      "$2$",
      "$1$",
      "$4$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "למקבילית יש שני זוגות צלעות מקבילות, ולכן שני גבהים אפשריים — אחד לכל זוג."
  },
  {
    "id": "q-g5-parallelogram-height-x2-3",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "במקבילית המוצגת ב\"שיפוע\" (בלי צלע אופקית), הגובה הוא תמיד:",
    "options": [
      "המרחק המאונך בין הבסיסים, בכל כיוון שהמקבילית מוצגת",
      "אחת הצלעות המשופעות",
      "האלכסון הקצר",
      "מקביל לבסיס"
    ],
    "correct_index": 0,
    "explanation": "הגובה הוא המרחק המאונך בין שני הבסיסים המקבילים — גם אם המקבילית מצוירת בשיפוע."
  },
  {
    "id": "q-g5-parallelogram-height-x2-4",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $10$ ס\"מ וגובהה (לבסיס זה) $4$ ס\"מ. מה נכון לגבי הבסיס השני ($6$ ס\"מ) והגובה שמתאים לו?",
    "options": [
      "בסיס $\\times$ גובה $=40$ גם עבורו",
      "הגובה שלו הוא גם $4$ ס\"מ",
      "הגובה שלו תמיד קטן מ-$4$",
      "אי אפשר לדעת כלום עליו"
    ],
    "correct_index": 0,
    "explanation": "שני הבסיסים עם הגבהים המתאימים נותנים תמיד את אותו שטח: $10\\times4=6\\times\\text{גובה}=40$."
  },
  {
    "id": "q-g5-parallelogram-height-x2-5",
    "topic_id": "g5-parallelogram-height",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מתי צריך להאריך (\"להמשיך\") את הבסיס כדי לצייר את הגובה?",
    "options": [
      "כשהמקבילית משופעת מאוד והרגל המאונכת נופלת מחוץ לבסיס",
      "בכל מקבילית, תמיד",
      "זה לעולם לא קורה",
      "רק כשיש זווית ישרה"
    ],
    "correct_index": 0,
    "explanation": "במקביליות \"אלכסוניות\" מאוד, הגובה מקודקוד נופל מחוץ לבסיס, ולכן מציירים אותו אל המשך הבסיס."
  },
  {
    "id": "q-g5-parallelogram-area-x2-1",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מקבילית שבסיסה $7$ ס\"מ וגובהה $6$ ס\"מ. מה שטחה?",
    "options": [
      "$42$ סמ\"ר",
      "$26$ סמ\"ר",
      "$13$ סמ\"ר",
      "$36$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח מקבילית $=$ בסיס $\\times$ גובה $=7\\times6=42$ סמ\"ר."
  },
  {
    "id": "q-g5-parallelogram-area-x2-2",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "שטח מקבילית הוא $45$ סמ\"ר, ובסיסה $9$ ס\"מ. מה גובהה?",
    "options": [
      "$5$ ס\"מ",
      "$9$ ס\"מ",
      "$36$ ס\"מ",
      "$54$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "גובה $=$ שטח $\\div$ בסיס $=45\\div9=5$ ס\"מ."
  },
  {
    "id": "q-g5-parallelogram-area-x2-3",
    "topic_id": "g5-parallelogram-area",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "משולש נחתך ממקבילית והוזז לצד השני עד שנוצר מלבן. מה קורה לשטח בתהליך הזה?",
    "options": [
      "השטח נשאר זהה",
      "השטח גדל",
      "השטח קטן",
      "אי אפשר לדעת בלי מספרים"
    ],
    "correct_index": 0,
    "explanation": "מזיזים חלק מהצורה בלי להוסיף או להוריד ממנה, ולכן השטח הכולל נשאר בדיוק אותו הדבר."
  },
  {
    "id": "q-g5-solids-x2-1",
    "topic_id": "g5-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בקובייה, איך קוראים לקווים שבהם נפגשות שתי פאות?",
    "options": [
      "מקצועות",
      "קודקודים",
      "פאות",
      "גבהים"
    ],
    "correct_index": 0,
    "explanation": "הקו שבו נפגשות שתי פאות נקרא מקצוע."
  },
  {
    "id": "q-g5-solids-x2-2",
    "topic_id": "g5-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לפירמידה עם בסיס מרובע, כמה פאות משולשות יש (לא כולל הבסיס)?",
    "options": [
      "$4$",
      "$3$",
      "$5$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "לכל צלע של הבסיס המרובע מתאימה פאה משולשת אחת שנפגשת בפסגה — סך הכול $4$."
  },
  {
    "id": "q-g5-solids-x2-3",
    "topic_id": "g5-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה קודקודים יש למנסרה משולשת (בסיס משולש)?",
    "options": [
      "$6$",
      "$5$",
      "$9$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "למנסרה משולשת יש שני בסיסים משולשים, ולכל אחד $3$ קודקודים: $3+3=6$."
  },
  {
    "id": "q-g5-solids-x2-4",
    "topic_id": "g5-solids",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לפירמידה עם בסיס משושה ($6$ צלעות), כמה מקצועות יש לה בסך הכול?",
    "options": [
      "$12$",
      "$6$",
      "$7$",
      "$18$"
    ],
    "correct_index": 0,
    "explanation": "$6$ מקצועות בבסיס המשושה, ועוד $6$ מקצועות צדדיים מהקודקודים לפסגה: ביחד $6+6=12$."
  },
  {
    "id": "q-g5-solids-x2-5",
    "topic_id": "g5-solids",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "למנסרה שהבסיס שלה הוא מחומש ($5$ צלעות), כמה פאות יש לה בסך הכול (כולל הבסיסים)?",
    "options": [
      "$7$",
      "$5$",
      "$10$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "מנסרה עם בסיס מחומש: $2$ בסיסים $+5$ פאות צדדיות מלבניות $=7$ פאות."
  },
  {
    "id": "q-g5-percent-1",
    "topic_id": "g5-percent-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה פירוש הסימן $\\%$?",
    "options": [
      "מתוך מאה",
      "מתוך עשר",
      "מתוך אלף",
      "חצי"
    ],
    "correct_index": 0,
    "explanation": "$\\%$ (אחוז) פירושו \"מתוך מאה\": $x\\%=\\frac{x}{100}$."
  },
  {
    "id": "q-g5-percent-2",
    "topic_id": "g5-percent-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה שווה $50\\%$ מכל מספר?",
    "options": [
      "חצי מהמספר",
      "רבע מהמספר",
      "כל המספר",
      "עשירית מהמספר"
    ],
    "correct_index": 0,
    "explanation": "$50\\%=\\frac{1}{2}$, כלומר חצי מהמספר."
  },
  {
    "id": "q-g5-percent-3",
    "topic_id": "g5-percent-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזה שבר שווה $25\\%$?",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$25\\%=\\frac{25}{100}=\\frac{1}{4}$."
  },
  {
    "id": "q-g5-percent-4",
    "topic_id": "g5-percent-intro",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזה שבר עשרוני שווה $10\\%$?",
    "options": [
      "$0.1$",
      "$0.01$",
      "$1$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "$10\\%=\\frac{10}{100}=0.1$."
  },
  {
    "id": "q-g5-percent-5",
    "topic_id": "g5-percent-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה שווה $1\\%$ מ-$300$?",
    "options": [
      "$3$",
      "$30$",
      "$300$",
      "$0.3$"
    ],
    "correct_index": 0,
    "explanation": "$1\\%$ מ-$300$ הוא $300\\div100=3$."
  },
  {
    "id": "q-g5-percent-6",
    "topic_id": "g5-percent-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה שווה $10\\%$ מ-$450$?",
    "options": [
      "$45$",
      "$4.5$",
      "$450$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$10\\%$ מתקבל בהזזת הנקודה העשרונית מקום אחד שמאלה: $450\\to45$."
  },
  {
    "id": "q-g5-percent-7",
    "topic_id": "g5-percent-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $50\\%$ מ-$84$?",
    "options": [
      "$42$",
      "$21$",
      "$84$",
      "$168$"
    ],
    "correct_index": 0,
    "explanation": "$50\\%$ הוא חצי: $84\\div2=42$."
  },
  {
    "id": "q-g5-percent-8",
    "topic_id": "g5-percent-intro",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה שבר עשרוני שווה ל-$60\\%$?",
    "options": [
      "$0.6$",
      "$0.06$",
      "$6.0$",
      "$0.16$"
    ],
    "correct_index": 0,
    "explanation": "$60\\%=\\frac{60}{100}=0.6$."
  },
  {
    "id": "q-g5-percent-9",
    "topic_id": "g5-percent-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה שווה $25\\%$ מ-$160$?",
    "options": [
      "$40$",
      "$60$",
      "$80$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "$25\\%$ הוא רבע: $160\\div4=40$."
  },
  {
    "id": "q-g5-percent-10",
    "topic_id": "g5-percent-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה שווה $20\\%$ מ-$90$?",
    "options": [
      "$18$",
      "$9$",
      "$20$",
      "$45$"
    ],
    "correct_index": 0,
    "explanation": "$10\\%$ מ-$90$ הוא $9$; $20\\%$ הוא כפול: $9\\times2=18$."
  },
  {
    "id": "q-g5-percent-11",
    "topic_id": "g5-percent-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "בכיתה בת $40$ תלמידים, $75\\%$ מהם הביאו שיעורי בית. כמה תלמידים זה?",
    "options": [
      "$30$",
      "$10$",
      "$35$",
      "$75$"
    ],
    "correct_index": 0,
    "explanation": "$75\\%=\\frac{3}{4}$; $\\frac{3}{4}$ מ-$40$ הוא $30$."
  },
  {
    "id": "q-g5-percent-12",
    "topic_id": "g5-percent-intro",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איזה שבר פשוט (אחרי צמצום) שווה ל-$80\\%$?",
    "options": [
      "$\\frac{4}{5}$",
      "$\\frac{3}{4}$",
      "$\\frac{5}{6}$",
      "$\\frac{2}{5}$"
    ],
    "correct_index": 0,
    "explanation": "$80\\%=\\frac{80}{100}=\\frac{4}{5}$ (מחלקים מונה ומכנה ב-$20$)."
  },
  {
    "id": "q-g5-percent-13",
    "topic_id": "g5-percent-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בכיתה $25$ תלמידים, $40\\%$ מהם בנים. כמה בנות יש בכיתה?",
    "options": [
      "$15$",
      "$10$",
      "$40$",
      "$25$"
    ],
    "correct_index": 0,
    "explanation": "בנים: $40\\%$ מ-$25=10$; בנות: $25-10=15$."
  },
  {
    "id": "q-g5-percent-14",
    "topic_id": "g5-percent-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מחיר חולצה הוא $80$ ש\"ח. כמה שווים $15\\%$ ממחיר החולצה?",
    "options": [
      "$12$",
      "$15$",
      "$8$",
      "$65$"
    ],
    "correct_index": 0,
    "explanation": "$10\\%$ מ-$80$ הוא $8$, ו-$5\\%$ הוא חצי מזה — $4$; ביחד $8+4=12$."
  },
  {
    "id": "q-g5-percent-15",
    "topic_id": "g5-percent-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה שווה $150\\%$ מ-$40$?",
    "options": [
      "$60$",
      "$40$",
      "$50$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "$150\\%=100\\%+50\\%$; $100\\%$ מ-$40$ הוא $40$, ו-$50\\%$ מ-$40$ הוא $20$; ביחד $40+20=60$."
  },
  {
    "id": "q-g5-percent-16",
    "topic_id": "g5-percent-intro",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בכד יש $200$ כדורים, $35\\%$ מהם אדומים. כמה כדורים אדומים יש?",
    "options": [
      "$70$",
      "$35$",
      "$65$",
      "$135$"
    ],
    "correct_index": 0,
    "explanation": "$10\\%$ מ-$200$ הוא $20$, ולכן $30\\%$ הם $60$. $5\\%$ הם חצי מ-$10\\%$, כלומר $10$. ביחד: $60+10=70$."
  },
  {
    "id": "q-g5-percent-17",
    "topic_id": "g5-percent-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מחיר מוצר עלה מ-$80$ ש\"ח ל-$100$ ש\"ח. באיזה אחוז עלה המחיר?",
    "options": [
      "$25\\%$",
      "$20\\%$",
      "$80\\%$",
      "$100\\%$"
    ],
    "correct_index": 0,
    "explanation": "העלייה היא $100-80=20$ ש\"ח; באחוזים מהמחיר המקורי: $\\frac{20}{80}=25\\%$."
  },
  {
    "id": "q-g5-percent-18",
    "topic_id": "g5-percent-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בכיתה $30\\%$ מהתלמידים, שהם $9$ תלמידים, משחקים כדורסל. כמה תלמידים יש בכיתה בסך הכול?",
    "options": [
      "$30$",
      "$27$",
      "$39$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "אם $30\\%$ שווים ל-$9$, אז $10\\%$ שווים ל-$3$, ו-$100\\%$ (השלם) שווים ל-$30$."
  },
  {
    "id": "q-g5-percent-19",
    "topic_id": "g5-percent-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בדיאגרמת עוגה יש שלושה פלחים: $45\\%,30\\%$ והשלישי. מהו אחוז הפלח השלישי?",
    "options": [
      "$25\\%$",
      "$75\\%$",
      "$15\\%$",
      "$35\\%$"
    ],
    "correct_index": 0,
    "explanation": "סכום כל הפלחים הוא $100\\%$: $100-45-30=25\\%$."
  },
  {
    "id": "q-g5-percent-20",
    "topic_id": "g5-percent-intro",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לכמה אחוזים שווה $\\frac{3}{8}$?",
    "options": [
      "$37.5\\%$",
      "$38\\%$",
      "$3.8\\%$",
      "$375\\%$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{3}{8}=0.375=37.5\\%$ (הופכים לשבר עשרוני ואז לאחוזים)."
  },
  {
    "id": "q-g5-roman-1",
    "topic_id": "g5-roman-numerals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה הספרה הרומית $V$?",
    "options": [
      "$5$",
      "$1$",
      "$10$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "$V$ מייצגת את המספר $5$."
  },
  {
    "id": "q-g5-roman-2",
    "topic_id": "g5-roman-numerals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה הספרה הרומית $X$?",
    "options": [
      "$10$",
      "$5$",
      "$1$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "$X$ מייצגת את המספר $10$."
  },
  {
    "id": "q-g5-roman-3",
    "topic_id": "g5-roman-numerals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $3$ בספרות רומיות?",
    "options": [
      "$III$",
      "$IV$",
      "$II$",
      "$VI$"
    ],
    "correct_index": 0,
    "explanation": "מחברים שלושה סמלי $I$: $I+I+I=3$."
  },
  {
    "id": "q-g5-roman-4",
    "topic_id": "g5-roman-numerals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה הצירוף הרומי $II$?",
    "options": [
      "$2$",
      "$1$",
      "$11$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "שני סמלי $I$ ברצף: $1+1=2$."
  },
  {
    "id": "q-g5-roman-5",
    "topic_id": "g5-roman-numerals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $4$ בספרות רומיות?",
    "options": [
      "$IV$",
      "$IIII$",
      "$VI$",
      "$IX$"
    ],
    "correct_index": 0,
    "explanation": "כלל החיסור: סמל קטן ($I$) לפני סמל גדול ($V$) — $5-1=4$."
  },
  {
    "id": "q-g5-roman-6",
    "topic_id": "g5-roman-numerals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $VII$?",
    "options": [
      "$7$",
      "$8$",
      "$6$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "$V+I+I=5+1+1=7$."
  },
  {
    "id": "q-g5-roman-7",
    "topic_id": "g5-roman-numerals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $9$ בספרות רומיות?",
    "options": [
      "$IX$",
      "$VIIII$",
      "$XI$",
      "$VI$"
    ],
    "correct_index": 0,
    "explanation": "כלל החיסור: $I$ לפני $X$ — $10-1=9$."
  },
  {
    "id": "q-g5-roman-8",
    "topic_id": "g5-roman-numerals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $XV$?",
    "options": [
      "$15$",
      "$5$",
      "$45$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "$X+V=10+5=15$."
  },
  {
    "id": "q-g5-roman-9",
    "topic_id": "g5-roman-numerals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $XL$?",
    "options": [
      "$40$",
      "$60$",
      "$10$",
      "$50$"
    ],
    "correct_index": 0,
    "explanation": "כלל החיסור: $X$ לפני $L$ — $50-10=40$."
  },
  {
    "id": "q-g5-roman-10",
    "topic_id": "g5-roman-numerals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $24$ בספרות רומיות?",
    "options": [
      "$XXIV$",
      "$XXIIII$",
      "$XIV$",
      "$XXVI$"
    ],
    "correct_index": 0,
    "explanation": "$20=XX$ ו-$4=IV$: ביחד $XXIV$."
  },
  {
    "id": "q-g5-roman-11",
    "topic_id": "g5-roman-numerals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $LXVI$?",
    "options": [
      "$66$",
      "$61$",
      "$56$",
      "$116$"
    ],
    "correct_index": 0,
    "explanation": "$L+X+V+I=50+10+5+1=66$."
  },
  {
    "id": "q-g5-roman-12",
    "topic_id": "g5-roman-numerals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $90$ בספרות רומיות?",
    "options": [
      "$XC$",
      "$LXXXX$",
      "$IC$",
      "$XXC$"
    ],
    "correct_index": 0,
    "explanation": "כלל החיסור: $X$ לפני $C$ — $100-10=90$."
  },
  {
    "id": "q-g5-roman-13",
    "topic_id": "g5-roman-numerals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $CDXLIV$?",
    "options": [
      "$444$",
      "$454$",
      "$446$",
      "$414$"
    ],
    "correct_index": 0,
    "explanation": "$CD(400)+XL(40)+IV(4)=444$."
  },
  {
    "id": "q-g5-roman-14",
    "topic_id": "g5-roman-numerals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $149$ בספרות רומיות?",
    "options": [
      "$CXLIX$",
      "$CLIX$",
      "$CXLVIIII$",
      "$CXXXXIX$"
    ],
    "correct_index": 0,
    "explanation": "$100=C$, $40=XL$, $9=IX$: ביחד $CXLIX$."
  },
  {
    "id": "q-g5-roman-15",
    "topic_id": "g5-roman-numerals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $CMXC$?",
    "options": [
      "$990$",
      "$1090$",
      "$910$",
      "$900$"
    ],
    "correct_index": 0,
    "explanation": "$CM(900)+XC(90)=990$."
  },
  {
    "id": "q-g5-roman-16",
    "topic_id": "g5-roman-numerals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $944$ בספרות רומיות?",
    "options": [
      "$CMXLIV$",
      "$CMXLVI$",
      "$CDXLIV$",
      "$CMXXXXIV$"
    ],
    "correct_index": 0,
    "explanation": "$900=CM$, $40=XL$, $4=IV$: ביחד $CMXLIV$."
  },
  {
    "id": "q-g5-roman-17",
    "topic_id": "g5-roman-numerals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $MCMXCIX$?",
    "options": [
      "$1999$",
      "$1899$",
      "$1989$",
      "$2099$"
    ],
    "correct_index": 0,
    "explanation": "$M(1000)+CM(900)+XC(90)+IX(9)=1999$."
  },
  {
    "id": "q-g5-roman-18",
    "topic_id": "g5-roman-numerals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "איך כותבים את המספר $2024$ בספרות רומיות?",
    "options": [
      "$MMXXIV$",
      "$MMXXVI$",
      "$MMXIV$",
      "$MXXIV$"
    ],
    "correct_index": 0,
    "explanation": "$2000=MM$, $20=XX$, $4=IV$: ביחד $MMXXIV$."
  },
  {
    "id": "q-g5-roman-19",
    "topic_id": "g5-roman-numerals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לאיזה מספר שווה $MMCDXLVIII$?",
    "options": [
      "$2448$",
      "$2548$",
      "$2438$",
      "$2048$"
    ],
    "correct_index": 0,
    "explanation": "$MM(2000)+CD(400)+XL(40)+VIII(8)=2448$."
  },
  {
    "id": "q-g5-roman-20",
    "topic_id": "g5-roman-numerals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מה הבעיה בכתיבה $IIX$ עבור המספר $8$?",
    "options": [
      "אסור לחסר שני סמלים ברצף לפני סמל גדול — $8$ נכתב $VIII$",
      "זו כתיבה תקינה לחלוטין",
      "צריך לכתוב $IIX$ עבור $2$ ולא $8$",
      "אין שום בעיה, זה רק לא נהוג"
    ],
    "correct_index": 0,
    "explanation": "בשיטה הרומית אי אפשר לחסר שני סמלים ברצף לפני סמל גדול; $8$ נכתב $V+I+I+I=VIII$."
  },
  {
    "id": "q-g5-quad-1",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה צלעות יש למרובע?",
    "options": [
      "$4$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "מרובע הוא צורה עם $4$ צלעות."
  },
  {
    "id": "q-g5-quad-2",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי מקבילית?",
    "options": [
      "מרובע עם שני זוגות צלעות מקבילות",
      "מרובע עם צלע אחת בלבד ישרה",
      "מרובע שכל זוויותיו שוות בהכרח",
      "מרובע בלי אף צלעות מקבילות"
    ],
    "correct_index": 0,
    "explanation": "מקבילית היא מרובע שיש בו שני זוגות של צלעות מקבילות."
  },
  {
    "id": "q-g5-quad-3",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זוויות ישרות יש במלבן?",
    "options": [
      "$4$",
      "$2$",
      "$1$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "בהגדרה, למלבן יש $4$ זוויות ישרות ($90°$ כל אחת)."
  },
  {
    "id": "q-g5-quad-4",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו מעוין?",
    "options": [
      "מקבילית שכל צלעותיה שוות",
      "מקבילית עם זווית ישרה אחת בלבד",
      "מרובע בלי צלעות מקבילות כלל",
      "מלבן עם אלכסון אחד בלבד"
    ],
    "correct_index": 0,
    "explanation": "מעוין הוא מקבילית שבה כל $4$ הצלעות שוות אורך."
  },
  {
    "id": "q-g5-quad-5",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם כל ריבוע הוא גם מלבן?",
    "options": [
      "כן, תמיד",
      "לא, אף פעם",
      "רק אם הצלעות לא שוות",
      "רק לפעמים"
    ],
    "correct_index": 0,
    "explanation": "ריבוע הוא מקרה פרטי של מלבן ($4$ זוויות ישרות) שבו גם כל הצלעות שוות."
  },
  {
    "id": "q-g5-quad-6",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם כל מלבן הוא גם מעוין?",
    "options": [
      "לא בהכרח — רק אם גם הצלעות שוות",
      "כן, תמיד",
      "לעולם לא",
      "רק אם יש לו זווית קהה"
    ],
    "correct_index": 0,
    "explanation": "מלבן הוא מעוין רק כאשר גם כל צלעותיו שוות — כלומר כשהוא גם ריבוע."
  },
  {
    "id": "q-g5-quad-7",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה זוגות צלעות מקבילות יש בטרפז?",
    "options": [
      "בדיוק זוג אחד",
      "שני זוגות",
      "אף זוג",
      "שלושה זוגות"
    ],
    "correct_index": 0,
    "explanation": "בהגדרה, לטרפז יש בדיוק זוג אחד של צלעות מקבילות."
  },
  {
    "id": "q-g5-quad-8",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו דלתון?",
    "options": [
      "מרובע עם שני זוגות צלעות סמוכות שוות",
      "מרובע עם כל הצלעות שוות",
      "מרובע בלי אף צלעות שוות",
      "מקבילית עם זווית ישרה"
    ],
    "correct_index": 0,
    "explanation": "בדלתון יש שני זוגות של צלעות סמוכות (לא נגדיות) השוות זו לזו."
  },
  {
    "id": "q-g5-quad-9",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באיזה מרובע האלכסונים תמיד חוצים זה את זה?",
    "options": [
      "מקבילית (וכל הנגזרות שלה)",
      "טרפז בלבד",
      "דלתון בלבד",
      "אף מרובע"
    ],
    "correct_index": 0,
    "explanation": "בכל מקבילית — כולל מלבן, מעוין וריבוע — האלכסונים חוצים זה את זה."
  },
  {
    "id": "q-g5-quad-10",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באיזה מרובע האלכסונים שווים באורכם?",
    "options": [
      "מלבן (וגם ריבוע)",
      "מעוין בלבד",
      "טרפז בלבד",
      "דלתון בלבד"
    ],
    "correct_index": 0,
    "explanation": "במלבן (ולכן גם בריבוע, שהוא מלבן מיוחד) שני האלכסונים שווים באורכם."
  },
  {
    "id": "q-g5-quad-11",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "באיזה מרובע האלכסונים מאונכים זה לזה?",
    "options": [
      "מעוין (וגם ריבוע)",
      "מלבן בלבד",
      "טרפז בלבד",
      "אף מרובע"
    ],
    "correct_index": 0,
    "explanation": "במעוין (ולכן גם בריבוע) האלכסונים מאונכים זה לזה."
  },
  {
    "id": "q-g5-quad-12",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "צורה היא גם מלבן וגם מעוין. איך קוראים לה?",
    "options": [
      "ריבוע",
      "דלתון",
      "טרפז",
      "מקבילית רגילה"
    ],
    "correct_index": 0,
    "explanation": "צורה שהיא גם מלבן (זוויות ישרות) וגם מעוין (צלעות שוות) היא ריבוע."
  },
  {
    "id": "q-g5-quad-13",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במקבילית מסוימת גילו ששני האלכסונים שווים זה לזה באורכם, אבל לא מאונכים. איזו מקבילית זו כנראה?",
    "options": [
      "מלבן שאינו ריבוע",
      "מעוין שאינו ריבוע",
      "דלתון",
      "טרפז"
    ],
    "correct_index": 0,
    "explanation": "אלכסונים שווים (אך לא מאונכים) הם הסימן המובהק של מלבן; אם היו גם מאונכים, זה היה ריבוע."
  },
  {
    "id": "q-g5-quad-14",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "במקבילית מסוימת האלכסונים מאונכים זה לזה, אבל לא שווים באורכם. איזו מקבילית זו כנראה?",
    "options": [
      "מעוין שאינו ריבוע",
      "מלבן שאינו ריבוע",
      "דלתון",
      "טרפז"
    ],
    "correct_index": 0,
    "explanation": "אלכסונים מאונכים (אך לא שווים) הם הסימן המובהק של מעוין; אם היו גם שווים, זה היה ריבוע."
  },
  {
    "id": "q-g5-quad-15",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בדלתון, אלכסון אחד (ציר הסימטריה) חוצה את האלכסון השני בניצב. האם גם האלכסון השני חוצה את הראשון?",
    "options": [
      "לא בהכרח",
      "כן, תמיד",
      "רק בדלתון קעור",
      "רק אם הדלתון הוא גם מעוין"
    ],
    "correct_index": 0,
    "explanation": "בדלתון (שאינו מעוין) רק אלכסון אחד — ציר הסימטריה — חוצה את השני; ההפך אינו נכון בהכרח."
  },
  {
    "id": "q-g5-quad-16",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה משפט נכון על טרפז שאינו מקבילית?",
    "options": [
      "האלכסונים בו אינם בהכרח חוצים זה את זה",
      "האלכסונים בו תמיד חוצים זה את זה",
      "יש לו שני זוגות צלעות מקבילות",
      "כל צלעותיו שוות"
    ],
    "correct_index": 0,
    "explanation": "בטרפז \"רגיל\" (לא מקבילית) אין הבטחה שהאלכסונים חוצים זה את זה — זו תכונה של מקביליות בלבד."
  },
  {
    "id": "q-g5-quad-17",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "צורה היא מרובע שיש לו גם $4$ זוויות ישרות וגם $4$ צלעות שוות. מה היחס בינה לבין מלבן, מעוין ומקבילית?",
    "options": [
      "היא גם מלבן, גם מעוין וגם מקבילית — כל שלושתם ביחד",
      "היא רק מלבן, ולא מעוין ולא מקבילית",
      "היא רק מקבילית, בלי תכונות נוספות",
      "היא לא שייכת לאף אחת מהמשפחות האלה"
    ],
    "correct_index": 0,
    "explanation": "ריבוע (זו הצורה המתוארת) הוא בו-זמנית גם מלבן, גם מעוין, וגם מקבילית — הוא נמצא בחיתוך של כל התכונות."
  },
  {
    "id": "q-g5-quad-18",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "אם ידוע שבמרובע מסוים האלכסונים חוצים זה את זה, שווים באורכם, ומאונכים זה לזה — איזה מרובע זה בהכרח?",
    "options": [
      "ריבוע",
      "מלבן שאינו ריבוע",
      "מעוין שאינו ריבוע",
      "דלתון"
    ],
    "correct_index": 0,
    "explanation": "שילוב כל שלוש התכונות (חוצים, שווים, ומאונכים) קיים רק בריבוע."
  },
  {
    "id": "q-g5-quad-19",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "האם ריבוע הוא גם דלתון?",
    "options": [
      "כן — בריבוע כל הצלעות שוות, כולל זוגות סמוכים",
      "לא, ריבוע ודלתון הם משפחות נפרדות לחלוטין",
      "רק אם הריבוע גדול מספיק",
      "רק אם יש לו זווית קהה"
    ],
    "correct_index": 0,
    "explanation": "בריבוע כל הצלעות שוות, כך שגם שני זוגות הצלעות הסמוכות שוות — לכן ריבוע מקיים גם את הגדרת הדלתון."
  },
  {
    "id": "q-g5-quad-20",
    "topic_id": "g5-quadrilaterals",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מרובע שבו יש בדיוק זוג אחד של צלעות מקבילות, ובנוסף שתי השוקיים שלו שוות באורכן. איך קוראים למרובע כזה?",
    "options": [
      "טרפז שווה-שוקיים",
      "מעוין",
      "מלבן",
      "דלתון"
    ],
    "correct_index": 0,
    "explanation": "טרפז עם שוקיים שוות נקרא טרפז שווה-שוקיים."
  },
  {
    "id": "q-g5-trapezoid-1",
    "topic_id": "g5-trapezoid",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה זוגות צלעות מקבילות יש בטרפז?",
    "options": [
      "$1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "לטרפז יש בדיוק זוג אחד של צלעות מקבילות — הבסיסים."
  },
  {
    "id": "q-g5-trapezoid-2",
    "topic_id": "g5-trapezoid",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך נקראות שתי הצלעות המקבילות בטרפז?",
    "options": [
      "בסיסים",
      "שוקיים",
      "אלכסונים",
      "גבהים"
    ],
    "correct_index": 0,
    "explanation": "שתי הצלעות המקבילות בטרפז נקראות בסיסים (בסיס גדול ובסיס קטן)."
  },
  {
    "id": "q-g5-trapezoid-3",
    "topic_id": "g5-trapezoid",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איך נקראות שתי הצלעות הלא-מקבילות בטרפז?",
    "options": [
      "שוקיים",
      "בסיסים",
      "גבהים",
      "קודקודים"
    ],
    "correct_index": 0,
    "explanation": "שתי הצלעות שאינן מקבילות נקראות שוקיים."
  },
  {
    "id": "q-g5-trapezoid-4",
    "topic_id": "g5-trapezoid",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "הגובה של טרפז הוא:",
    "options": [
      "המרחק המאונך בין שני הבסיסים",
      "אחת השוקיים תמיד",
      "אלכסון הטרפז",
      "היקף הטרפז"
    ],
    "correct_index": 0,
    "explanation": "הגובה הוא תמיד המרחק המאונך בין שני הבסיסים המקבילים."
  },
  {
    "id": "q-g5-trapezoid-5",
    "topic_id": "g5-trapezoid",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "טרפז שבסיסיו $8$ ו-$4$ ס\"מ וגובהו $3$ ס\"מ. מה שטחו?",
    "options": [
      "$18$ סמ\"ר",
      "$12$ סמ\"ר",
      "$36$ סמ\"ר",
      "$24$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח $=\\frac{(8+4)\\times3}{2}=\\frac{36}{2}=18$ סמ\"ר."
  },
  {
    "id": "q-g5-trapezoid-6",
    "topic_id": "g5-trapezoid",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "טרפז שבסיסיו $10$ ו-$6$ ס\"מ וגובהו $5$ ס\"מ. מה שטחו?",
    "options": [
      "$40$ סמ\"ר",
      "$30$ סמ\"ר",
      "$80$ סמ\"ר",
      "$16$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח $=\\frac{(10+6)\\times5}{2}=\\frac{80}{2}=40$ סמ\"ר."
  },
  {
    "id": "q-g5-trapezoid-7",
    "topic_id": "g5-trapezoid",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בטרפז ישר-זווית, איזו צלע יכולה לשמש גם כגובה?",
    "options": [
      "השוק המאונכת לבסיסים",
      "הבסיס הגדול",
      "הבסיס הקטן",
      "השוק המשופעת"
    ],
    "correct_index": 0,
    "explanation": "בטרפז ישר-זווית יש שוק אחת המאונכת לבסיסים, ולכן היא משמשת גם כגובה."
  },
  {
    "id": "q-g5-trapezoid-8",
    "topic_id": "g5-trapezoid",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו טרפז שווה-שוקיים?",
    "options": [
      "טרפז ששתי שוקיו שוות באורכן",
      "טרפז ששני בסיסיו שווים",
      "טרפז עם זווית ישרה אחת",
      "טרפז בלי אף צלע שווה"
    ],
    "correct_index": 0,
    "explanation": "בטרפז שווה-שוקיים שתי השוקיים (הצלעות הלא-מקבילות) שוות באורכן."
  },
  {
    "id": "q-g5-trapezoid-9",
    "topic_id": "g5-trapezoid",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שטח טרפז הוא $28$ סמ\"ר, בסיסיו $5$ ו-$9$ ס\"מ. מה גובהו?",
    "options": [
      "$4$ ס\"מ",
      "$2$ ס\"מ",
      "$8$ ס\"מ",
      "$14$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{(5+9)\\times h}{2}=28$, כלומר $7\\times h=28$, ולכן $h=4$."
  },
  {
    "id": "q-g5-trapezoid-10",
    "topic_id": "g5-trapezoid",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "טרפז שבסיסו הגדול $12$ ס\"מ, בסיסו הקטן $8$ ס\"מ, וגובהו $6$ ס\"מ. מה שטחו?",
    "options": [
      "$60$ סמ\"ר",
      "$40$ סמ\"ר",
      "$120$ סמ\"ר",
      "$20$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח $=\\frac{(12+8)\\times6}{2}=\\frac{120}{2}=60$ סמ\"ר."
  },
  {
    "id": "q-g5-trapezoid-11",
    "topic_id": "g5-trapezoid",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "טרפז שווה-שוקיים שהיקפו $26$ ס\"מ. הבסיסים שלו הם $10$ ו-$6$ ס\"מ. מה אורך כל שוק?",
    "options": [
      "$5$ ס\"מ",
      "$10$ ס\"מ",
      "$8$ ס\"מ",
      "$2.5$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "היקף $=$ בסיסים $+$ שתי שוקיים שוות: $10+6+2\\times\\text{שוק}=26$, ולכן שוק $=5$ ס\"מ."
  },
  {
    "id": "q-g5-trapezoid-12",
    "topic_id": "g5-trapezoid",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אם בטרפז הבסיס הגדול והבסיס הקטן שווים באורכם, איזו צורה מתקבלת בפועל?",
    "options": [
      "מקבילית",
      "דלתון",
      "טרפז ישר-זווית בלבד",
      "אף צורה מוכרת"
    ],
    "correct_index": 0,
    "explanation": "כאשר שני הבסיסים שווים, שני זוגות הצלעות מקבילים — וזו כבר מקבילית."
  },
  {
    "id": "q-g5-trapezoid-13",
    "topic_id": "g5-trapezoid",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שטח טרפז הוא $45$ סמ\"ר, גובהו $6$ ס\"מ, ובסיסו הגדול $11$ ס\"מ. מה אורך הבסיס הקטן?",
    "options": [
      "$4$ ס\"מ",
      "$7$ ס\"מ",
      "$15$ ס\"מ",
      "$26$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{(11+b)\\times6}{2}=45 \\Rightarrow 3\\times(11+b)=45 \\Rightarrow 11+b=15 \\Rightarrow b=4$."
  },
  {
    "id": "q-g5-trapezoid-14",
    "topic_id": "g5-trapezoid",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "טרפז שבסיסיו $2a$ ו-$a$ (כאשר $a=5$ ס\"מ), וגובהו $4$ ס\"מ. מה שטחו?",
    "options": [
      "$30$ סמ\"ר",
      "$15$ סמ\"ר",
      "$60$ סמ\"ר",
      "$20$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "הבסיסים הם $10$ ו-$5$ ס\"מ; שטח $=\\frac{(10+5)\\times4}{2}=30$ סמ\"ר."
  },
  {
    "id": "q-g5-trapezoid-15",
    "topic_id": "g5-trapezoid",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מחברים באמצע שתי השוקיים של טרפז בקטע (\"התיכון\"). אם הבסיסים הם $14$ ו-$8$ ס\"מ, מה אורך הקטע הזה (ממוצע הבסיסים)?",
    "options": [
      "$11$ ס\"מ",
      "$22$ ס\"מ",
      "$6$ ס\"מ",
      "$3$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "התיכון של טרפז שווה לממוצע הבסיסים: $\\frac{14+8}{2}=11$ ס\"מ."
  },
  {
    "id": "q-g5-trapezoid-16",
    "topic_id": "g5-trapezoid",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "טרפז שגובהו $7$ ס\"מ ושטחו $63$ סמ\"ר. אם הבסיס הקטן הוא $4$ ס\"מ, מה אורך הבסיס הגדול?",
    "options": [
      "$14$ ס\"מ",
      "$9$ ס\"מ",
      "$18$ ס\"מ",
      "$22$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{(B+4)\\times7}{2}=63 \\Rightarrow (B+4)\\times7=126 \\Rightarrow B+4=18 \\Rightarrow B=14$."
  },
  {
    "id": "q-g5-trapezoid-17",
    "topic_id": "g5-trapezoid",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "טרפז ישר-זווית שגובהו (השוק המאונכת) $5$ ס\"מ, ובסיסיו $9$ ו-$5$ ס\"מ. מה שטחו?",
    "options": [
      "$35$ סמ\"ר",
      "$45$ סמ\"ר",
      "$70$ סמ\"ר",
      "$14$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח $=\\frac{(9+5)\\times5}{2}=\\frac{70}{2}=35$ סמ\"ר."
  },
  {
    "id": "q-g5-trapezoid-18",
    "topic_id": "g5-trapezoid",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שטחו של טרפז שווה לשטח מקבילית שבסיסה $9$ ס\"מ וגובהה $4$ ס\"מ. אם גובה הטרפז הוא גם $4$ ס\"מ ובסיסו הגדול $12$ ס\"מ, מה אורך הבסיס הקטן שלו?",
    "options": [
      "$6$ ס\"מ",
      "$3$ ס\"מ",
      "$9$ ס\"מ",
      "$24$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "שטח המקבילית: $9\\times4=36$ סמ\"ר. עבור הטרפז: $\\frac{(12+b)\\times4}{2}=36 \\Rightarrow 2\\times(12+b)=36 \\Rightarrow b=6$."
  },
  {
    "id": "q-g5-trapezoid-19",
    "topic_id": "g5-trapezoid",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "טרפז שווה-שוקיים שהיקפו $40$ ס\"מ, בסיסיו $16$ ו-$10$ ס\"מ. מה אורך כל שוק?",
    "options": [
      "$7$ ס\"מ",
      "$14$ ס\"מ",
      "$26$ ס\"מ",
      "$3.5$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "שוקיים ביחד: $40-16-10=14$ ס\"מ; מכיוון ששתיהן שוות, כל שוק $=7$ ס\"מ."
  },
  {
    "id": "q-g5-trapezoid-20",
    "topic_id": "g5-trapezoid",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מקבילית היא מקרה פרטי של טרפז שבו שני הבסיסים שווים ($b_1=b_2=b$). מדוע נוסחת שטח הטרפז נותנת במקרה זה בדיוק את נוסחת שטח המקבילית?",
    "options": [
      "כי $\\frac{(b+b)\\times h}{2}=\\frac{2b\\times h}{2}=b\\times h$",
      "כי הגובה תמיד גדל פי $2$",
      "כי שני הבסיסים מתבטלים זה את זה",
      "זה לא נכון — הנוסחאות שונות לגמרי"
    ],
    "correct_index": 0,
    "explanation": "כשמציבים $b_1=b_2=b$ בנוסחת הטרפז: $\\frac{(b+b)\\times h}{2}=\\frac{2b\\times h}{2}=b\\times h$ — בדיוק נוסחת שטח מקבילית."
  },
  {
    "id": "q-g5-tess-1",
    "topic_id": "g5-tessellations",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המשמעות של צורות \"חופפות\"?",
    "options": [
      "אותו גודל ואותה צורה בדיוק",
      "צבע זהה בלבד",
      "מספר צלעות זהה בלבד",
      "גודל שונה אך צורה דומה"
    ],
    "correct_index": 0,
    "explanation": "צורות חופפות הן צורות שזהות לגמרי בגודל ובצורה."
  },
  {
    "id": "q-g5-tess-2",
    "topic_id": "g5-tessellations",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו מצולע משוכלל?",
    "options": [
      "מצולע שכל צלעותיו וכל זוויותיו שוות",
      "כל מצולע עם $4$ צלעות",
      "מצולע בלי זוויות ישרות",
      "מצולע גדול במיוחד"
    ],
    "correct_index": 0,
    "explanation": "במצולע משוכלל כל הצלעות שוות אורך וגם כל הזוויות שוות."
  },
  {
    "id": "q-g5-tess-3",
    "topic_id": "g5-tessellations",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם ריבוע הוא מצולע משוכלל?",
    "options": [
      "כן",
      "לא",
      "רק אם הוא קטן",
      "רק אם יש לו אלכסון"
    ],
    "correct_index": 0,
    "explanation": "בריבוע כל $4$ הצלעות שוות וכל $4$ הזוויות שוות ($90°$) — הוא מצולע משוכלל."
  },
  {
    "id": "q-g5-tess-4",
    "topic_id": "g5-tessellations",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהו ריצוף?",
    "options": [
      "כיסוי מישור בצורות בלי רווחים ובלי חפיפות",
      "צביעת צורה אחת בלבד",
      "ציור של צורה אחת גדולה",
      "חיתוך צורה לשני חצאים"
    ],
    "correct_index": 0,
    "explanation": "ריצוף הוא כיסוי שלם של המישור בצורות, כך שאין רווחים ואין חפיפות ביניהן."
  },
  {
    "id": "q-g5-tess-5",
    "topic_id": "g5-tessellations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "האם משולש שווה-צלעות הוא מצולע משוכלל?",
    "options": [
      "כן",
      "לא",
      "רק אם הזוויות שונות",
      "רק לפעמים"
    ],
    "correct_index": 0,
    "explanation": "במשולש שווה-צלעות כל $3$ הצלעות וכל $3$ הזוויות ($60°$) שוות — הוא משוכלל."
  },
  {
    "id": "q-g5-tess-6",
    "topic_id": "g5-tessellations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה מעלות יש בסך כל הזוויות שנפגשות בנקודה אחת בריצוף?",
    "options": [
      "$360°$",
      "$180°$",
      "$90°$",
      "$720°$"
    ],
    "correct_index": 0,
    "explanation": "סביב כל נקודת מפגש בריצוף, סכום הזוויות הוא תמיד סיבוב שלם: $360°$."
  },
  {
    "id": "q-g5-tess-7",
    "topic_id": "g5-tessellations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה משולשים שווי-צלעות (זווית $60°$) נפגשים בנקודה אחת בריצוף משולשים?",
    "options": [
      "$6$",
      "$4$",
      "$3$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$360°\\div60°=6$ משולשים נפגשים בכל נקודה."
  },
  {
    "id": "q-g5-tess-8",
    "topic_id": "g5-tessellations",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה ריבועים (זווית $90°$) נפגשים בנקודה אחת בריצוף ריבועים?",
    "options": [
      "$4$",
      "$6$",
      "$3$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "$360°\\div90°=4$ ריבועים נפגשים בכל נקודה."
  },
  {
    "id": "q-g5-tess-9",
    "topic_id": "g5-tessellations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה משושים משוכללים (זווית $120°$) נפגשים בנקודה אחת בריצוף משושים?",
    "options": [
      "$3$",
      "$4$",
      "$6$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "$360°\\div120°=3$ משושים נפגשים בכל נקודה."
  },
  {
    "id": "q-g5-tess-10",
    "topic_id": "g5-tessellations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מדוע מחומש משוכלל (זווית $108°$) אינו יכול לרצף לבד?",
    "options": [
      "כי $360°$ אינו מתחלק ב-$108°$ בשלמות",
      "כי יש לו יותר מדי צלעות",
      "כי הוא גדול מדי",
      "כי אין לו זוויות שוות"
    ],
    "correct_index": 0,
    "explanation": "$360\\div108=3.33...$ — לא מספר שלם, ולכן אי אפשר לסדר מחומשים משוכללים סביב נקודה בלי רווחים או חפיפות."
  },
  {
    "id": "q-g5-tess-11",
    "topic_id": "g5-tessellations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אילו שלושה מצולעים משוכללים יכולים לרצף את המישור לבד?",
    "options": [
      "משולש שווה-צלעות, ריבוע, ומשושה משוכלל",
      "משולש, מחומש, ומשושה",
      "ריבוע, מחומש, ומשובע",
      "רק ריבוע בלבד"
    ],
    "correct_index": 0,
    "explanation": "רק משולש שווה-צלעות ($60°$), ריבוע ($90°$) ומשושה משוכלל ($120°$) — כי הזווית שלהם מתחלקת ב-$360°$ בשלמות."
  },
  {
    "id": "q-g5-tess-12",
    "topic_id": "g5-tessellations",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "שתי צורות זהות לגמרי בגודל ובצורה, אך אחת מהן סובבה. האם הן עדיין חופפות?",
    "options": [
      "כן, סיבוב לא משנה את החפיפה",
      "לא, סיבוב הופך אותן לשונות",
      "רק אם הסיבוב הוא $90°$ בדיוק",
      "רק אם הצורה סימטרית"
    ],
    "correct_index": 0,
    "explanation": "חפיפה בודקת גודל וצורה בלבד; סיבוב (או היפוך) אינו משנה אותם."
  },
  {
    "id": "q-g5-tess-13",
    "topic_id": "g5-tessellations",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בריצוף מעורב סביב נקודה יש $2$ ריבועים (זווית $90°$ כל אחד) ומספר משולשים שווי-צלעות (זווית $60°$ כל אחד) שממלאים את שאר הסיבוב. כמה משולשים נדרשים?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "$2$ ריבועים תופסים $2\\times90°=180°$; נשארו $360°-180°=180°$, ו-$180°\\div60°=3$ משולשים."
  },
  {
    "id": "q-g5-tess-14",
    "topic_id": "g5-tessellations",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בריצוף סביב נקודה יש $1$ משושה משוכלל ($120°$), $2$ ריבועים ($90°$ כל אחד), ומשולש שווה-צלעות אחד ($60°$). מה סכום הזוויות סביב הנקודה?",
    "options": [
      "$360°$",
      "$350°$",
      "$300°$",
      "$400°$"
    ],
    "correct_index": 0,
    "explanation": "$120°+90°+90°+60°=360°$ — סיבוב שלם, כפי שצריך בריצוף תקין."
  },
  {
    "id": "q-g5-tess-15",
    "topic_id": "g5-tessellations",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מלבן שאינו ריבוע, ולכן אינו מצולע משוכלל, אך יש בו $4$ זוויות ישרות. האם מלבנים כאלה יכולים לרצף את המישור?",
    "options": [
      "כן — אפשר לסדר אותם בשורות וטורים בלי רווחים",
      "לא, רק ריבועים מרצפים",
      "רק אם שני הצלעות שוות",
      "רק בריצוף עם צורות נוספות"
    ],
    "correct_index": 0,
    "explanation": "מלבנים (גם לא ריבועיים) מרצפים בקלות את המישור, מסודרים בשורות וטורים — לא צריך להיות מצולע משוכלל כדי לרצף."
  },
  {
    "id": "q-g5-tess-16",
    "topic_id": "g5-tessellations",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "האם משולש כלשהו (לא בהכרח שווה-צלעות) יכול תמיד לרצף את המישור?",
    "options": [
      "כן — שני עותקים חופפים של כל משולש יוצרים מקבילית שמרצפת",
      "לא, רק משולש שווה-צלעות מרצף",
      "רק משולש ישר-זווית מרצף",
      "אף משולש לא מרצף לבד"
    ],
    "correct_index": 0,
    "explanation": "כל משולש, גם לא-משוכלל, מרצף את המישור: שני עותקים חופפים שלו (אחד מסובב) יוצרים מקבילית, ומקביליות מרצפות."
  },
  {
    "id": "q-g5-tess-17",
    "topic_id": "g5-tessellations",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בריצוף סביב נקודה יש $1$ משושה משוכלל ($120°$), $2$ משולשים שווי-צלעות ($60°$ כל אחד), ומצולע נוסף שממלא את שאר הסיבוב. כמה מעלות יש בזווית של המצולע הנוסף?",
    "options": [
      "$120°$",
      "$90°$",
      "$60°$",
      "$150°$"
    ],
    "correct_index": 0,
    "explanation": "עד כה: $120°+60°+60°=240°$; נשארו $360°-240°=120°$ למצולע הנוסף."
  },
  {
    "id": "q-g5-tess-18",
    "topic_id": "g5-tessellations",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה מעלות יש בזווית הפנימית של משושה משוכלל, ומדוע זה מאפשר לו לרצף לבד?",
    "options": [
      "$120°$, כי $360\\div120$ הוא מספר שלם",
      "$100°$, כי $360\\div100$ הוא מספר שלם",
      "$135°$, כי $360\\div135$ הוא מספר שלם",
      "$150°$, כי $360\\div150$ הוא מספר שלם"
    ],
    "correct_index": 0,
    "explanation": "זווית משושה משוכלל היא $120°$, ו-$360\\div120=3$ — מספר שלם, ולכן הוא מרצף לבד."
  },
  {
    "id": "q-g5-tess-19",
    "topic_id": "g5-tessellations",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בנקודה אחת בריצוף משולב נפגשים: משולש שווה-צלעות אחד ($60°$), ריבוע אחד ($90°$), ומצולע נוסף שזוויתו $150°$. האם שלוש הצורות האלה ממלאות סיבוב שלם בדיוק, בלי צורה רביעית?",
    "options": [
      "לא — סכום הזוויות הוא רק $300°$, חסרים עוד $60°$",
      "כן — הסכום הוא בדיוק $360°$",
      "כן — הסכום עולה על $360°$ אז זה תקין",
      "אי אפשר לדעת בלי לצייר"
    ],
    "correct_index": 0,
    "explanation": "$60°+90°+150°=300°$, וזה פחות מ-$360°$ — נדרשת עוד צורה (או צורות) שתשלים $60°$ נוספות."
  },
  {
    "id": "q-g5-tess-20",
    "topic_id": "g5-tessellations",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מדוע לא ניתן לרצף את המישור לבד באמצעות מצולעים משוכללים בעלי יותר מ-$6$ צלעות, כמו משובע משוכלל?",
    "options": [
      "הזווית הפנימית שלהם גדולה מ-$120°$, ואף כפולה שלמה שלה לא נותנת בדיוק $360°$",
      "כי יש להם יותר מדי קודקודים",
      "כי הם גדולים מדי פיזית",
      "כי אין להם זוויות שוות"
    ],
    "correct_index": 0,
    "explanation": "ככל שיש למצולע המשוכלל יותר צלעות, הזווית הפנימית שלו גדלה מעבר ל-$120°$ — ואף כפולה שלמה שלה (החל משלוש צורות) לא נותנת בדיוק $360°$, מלבד המקרים המיוחדים של $60°,90°,120°$."
  },
  {
    "id": "q-g6-signed-1",
    "topic_id": "g6-signed-numbers",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר גדול יותר: $3$ או $-5$?",
    "options": [
      "$3$",
      "$-5$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "כל מספר חיובי גדול מכל מספר שלילי."
  },
  {
    "id": "q-g6-signed-2",
    "topic_id": "g6-signed-numbers",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה הנגדי של $7$?",
    "options": [
      "$-7$",
      "$7$",
      "$0$",
      "$-1$"
    ],
    "correct_index": 0,
    "explanation": "הנגדי של מספר הוא אותו מרחק מ-$0$, בכיוון הפוך: הנגדי של $7$ הוא $-7$."
  },
  {
    "id": "q-g6-signed-3",
    "topic_id": "g6-signed-numbers",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "טמפרטורה של $-3°$ מתארת:",
    "options": [
      "$3$ מעלות מתחת לאפס",
      "$3$ מעלות מעל האפס",
      "בדיוק אפס מעלות",
      "אי אפשר לדעת בלי הקשר"
    ],
    "correct_index": 0,
    "explanation": "הסימן השלילי מתאר טמפרטורה מתחת לאפס."
  },
  {
    "id": "q-g6-signed-4",
    "topic_id": "g6-signed-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $|-8|$?",
    "options": [
      "$8$",
      "$-8$",
      "$0$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "ערך מוחלט הוא המרחק מ-$0$, תמיד אי-שלילי: $|-8|=8$."
  },
  {
    "id": "q-g6-signed-5",
    "topic_id": "g6-signed-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה מספר קטן יותר: $-2$ או $-9$?",
    "options": [
      "$-9$",
      "$-2$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "על ציר המספרים $-9$ נמצא משמאל ל-$-2$, ולכן הוא קטן יותר."
  },
  {
    "id": "q-g6-signed-6",
    "topic_id": "g6-signed-numbers",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בבניין יש קומת חניון מתחת לקרקע, המסומנת $-1$. איזו קומה גבוהה יותר: $-1$ או $2$?",
    "options": [
      "$2$",
      "$-1$",
      "שוות",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "קומה $2$ מעל הקרקע גבוהה יותר מקומה $-1$ מתחת לקרקע."
  },
  {
    "id": "q-g6-signed-7",
    "topic_id": "g6-signed-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "סדרו מהקטן לגדול: $-4,\\ 2,\\ -1$.",
    "options": [
      "$-4<-1<2$",
      "$2<-1<-4$",
      "$-1<-4<2$",
      "$-4<2<-1$"
    ],
    "correct_index": 0,
    "explanation": "על ציר המספרים, $-4$ הכי שמאלי, אחריו $-1$, ואז $2$."
  },
  {
    "id": "q-g6-signed-8",
    "topic_id": "g6-signed-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $|-6|+|-2|$?",
    "options": [
      "$8$",
      "$4$",
      "$-8$",
      "$-4$"
    ],
    "correct_index": 0,
    "explanation": "$|-6|=6$ ו-$|-2|=2$; $6+2=8$."
  },
  {
    "id": "q-g6-signed-9",
    "topic_id": "g6-signed-numbers",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו הנגדי של $|-9|$?",
    "options": [
      "$-9$",
      "$9$",
      "$0$",
      "$-18$"
    ],
    "correct_index": 0,
    "explanation": "$|-9|=9$, והנגדי של $9$ הוא $-9$."
  },
  {
    "id": "q-g6-signed-10",
    "topic_id": "g6-signed-numbers",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מהמספרים הבאים רחוק ביותר מ-$0$ על ציר המספרים: $-12,\\ 5,\\ -8$?",
    "options": [
      "$-12$",
      "$5$",
      "$-8$",
      "כולם באותו מרחק"
    ],
    "correct_index": 0,
    "explanation": "המרחק מ-$0$ הוא הערך המוחלט: $|-12|=12$, $|5|=5$, $|-8|=8$ — $12$ הגדול ביותר."
  },
  {
    "id": "q-g6-signed-11",
    "topic_id": "g6-signed-numbers",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בבנק, יתרה של $-350$ ש\"ח אומרת:",
    "options": [
      "חוב של $350$ ש\"ח",
      "זכות של $350$ ש\"ח",
      "אין בכלל כסף בחשבון",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "יתרה שלילית בבנק מתארת חוב."
  },
  {
    "id": "q-g6-signed-12",
    "topic_id": "g6-signed-numbers",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "איזה מספר נמצא בדיוק באמצע (מרחק שווה) בין $-6$ ל-$4$ על ציר המספרים?",
    "options": [
      "$-1$",
      "$1$",
      "$-2$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "האמצע בין $-6$ ל-$4$: $\\frac{-6+4}{2}=\\frac{-2}{2}=-1$."
  },
  {
    "id": "q-g6-signed-13",
    "topic_id": "g6-signed-numbers",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה מספרים שלמים יש בין $-4$ ל-$3$ (לא כולל את הקצוות)?",
    "options": [
      "$6$",
      "$7$",
      "$8$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "המספרים השלמים בין $-4$ ל-$3$ (לא כולל) הם $-3,-2,-1,0,1,2$ — סך הכול $6$."
  },
  {
    "id": "q-g6-signed-14",
    "topic_id": "g6-signed-numbers",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "טמפרטורה הייתה $-5°$ בבוקר ועלתה ל-$3°$ בצהריים. בכמה מעלות עלתה הטמפרטורה?",
    "options": [
      "$8°$",
      "$2°$",
      "$-2°$",
      "$-8°$"
    ],
    "correct_index": 0,
    "explanation": "המרחק בין $-5$ ל-$3$ על ציר המספרים הוא $3-(-5)=8$ מעלות."
  },
  {
    "id": "q-g6-signed-15",
    "topic_id": "g6-signed-numbers",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מי גדול יותר: $-15$ או $|-10|$?",
    "options": [
      "$|-10|$",
      "$-15$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$|-10|=10$, וכל מספר חיובי גדול מכל מספר שלילי, כך ש-$10>-15$."
  },
  {
    "id": "q-g6-numsys-1",
    "topic_id": "g6-number-systems",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה ספרות שונות יש בשיטה העשרונית (בסיס $10$)?",
    "options": [
      "$10$",
      "$9$",
      "$5$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "בבסיס $10$ יש $10$ ספרות שונות: $0$ עד $9$."
  },
  {
    "id": "q-g6-numsys-2",
    "topic_id": "g6-number-systems",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה ספרות שונות יש בשיטה הבינארית (בסיס $2$)?",
    "options": [
      "$2$",
      "$10$",
      "$1$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "בבסיס $2$ יש רק שתי ספרות: $0$ ו-$1$."
  },
  {
    "id": "q-g6-numsys-3",
    "topic_id": "g6-number-systems",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בבסיס $10$, איזה מקום שווה פי $10$ מהמקום שמימינו?",
    "options": [
      "כל מקום",
      "רק העשרות",
      "רק המאות",
      "אף מקום"
    ],
    "correct_index": 0,
    "explanation": "בשיטה העשרונית, כל מקום שווה פי $10$ מהמקום שמימינו — זו תכונת \"ערך-מקום\"."
  },
  {
    "id": "q-g6-numsys-4",
    "topic_id": "g6-number-systems",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בבסיס $2$, איזה ערך שווה המקום השני מימין (אחרי היחידות)?",
    "options": [
      "$2$",
      "$10$",
      "$1$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "בבינארי המקומות הם $1,2,4,8...$ (חזקות של $2$); המקום השני הוא $2$."
  },
  {
    "id": "q-g6-numsys-5",
    "topic_id": "g6-number-systems",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $10_2$ (בבסיס $2$) בעשרוני?",
    "options": [
      "$2$",
      "$10$",
      "$1$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$10_2=1\\times2+0\\times1=2$."
  },
  {
    "id": "q-g6-numsys-6",
    "topic_id": "g6-number-systems",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בבסיס $5$, אילו ספרות מותר להשתמש בהן?",
    "options": [
      "$0,1,2,3,4$",
      "$0,1,2,3,4,5$",
      "$1,2,3,4,5$",
      "$0$ עד $9$"
    ],
    "correct_index": 0,
    "explanation": "בבסיס $5$ יש $5$ ספרות אפשריות: $0$ עד $4$ (הספרה $5$ כבר לא קיימת — היא כבר \"מקום\" חדש)."
  },
  {
    "id": "q-g6-numsys-7",
    "topic_id": "g6-number-systems",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $101_2$ בעשרוני?",
    "options": [
      "$5$",
      "$101$",
      "$4$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$101_2=1\\times4+0\\times2+1\\times1=5$."
  },
  {
    "id": "q-g6-numsys-8",
    "topic_id": "g6-number-systems",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $23_5$ (בבסיס $5$) בעשרוני?",
    "options": [
      "$13$",
      "$23$",
      "$10$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "$23_5=2\\times5+3\\times1=13$."
  },
  {
    "id": "q-g6-numsys-9",
    "topic_id": "g6-number-systems",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו $1100_2$ בעשרוני?",
    "options": [
      "$12$",
      "$1100$",
      "$14$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "$1100_2=1\\times8+1\\times4+0\\times2+0\\times1=12$."
  },
  {
    "id": "q-g6-numsys-10",
    "topic_id": "g6-number-systems",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $11_2$?",
    "options": [
      "$3$",
      "$11$",
      "$2$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "$11_2=1\\times2+1\\times1=3$."
  },
  {
    "id": "q-g6-numsys-11",
    "topic_id": "g6-number-systems",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $32_5$ בעשרוני?",
    "options": [
      "$17$",
      "$32$",
      "$15$",
      "$19$"
    ],
    "correct_index": 0,
    "explanation": "$32_5=3\\times5+2\\times1=17$."
  },
  {
    "id": "q-g6-numsys-12",
    "topic_id": "g6-number-systems",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהו $10000_2$ בעשרוני?",
    "options": [
      "$16$",
      "$10000$",
      "$8$",
      "$32$"
    ],
    "correct_index": 0,
    "explanation": "$10000_2=1\\times16=16$ (המקום החמישי מימין בבינארי שווה $16$)."
  },
  {
    "id": "q-g6-numsys-13",
    "topic_id": "g6-number-systems",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו המספר $19$ (עשרוני) בבסיס $2$?",
    "options": [
      "$10011$",
      "$10001$",
      "$11001$",
      "$10111$"
    ],
    "correct_index": 0,
    "explanation": "$19=16+2+1=1\\times16+0\\times8+0\\times4+1\\times2+1\\times1=10011_2$."
  },
  {
    "id": "q-g6-numsys-14",
    "topic_id": "g6-number-systems",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו המספר $12$ (עשרוני) בבסיס $5$?",
    "options": [
      "$22$",
      "$12$",
      "$21$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "$12\\div5=2$ שארית $2$; לכן $12=2\\times5+2$, כלומר $22_5$."
  },
  {
    "id": "q-g6-numsys-15",
    "topic_id": "g6-number-systems",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מדוע בבסיס $2$ אין ספרה \"$2$\"?",
    "options": [
      "כי ברגע שמגיעים ל-$2$ יחידות, עוברים למקום חדש (בדיוק כמו שבבסיס $10$ אין ספרה \"$10$\")",
      "כי אף אחד לא צריך אותה",
      "כי המחשב לא מבין אותה",
      "כי זו טעות בשיטה"
    ],
    "correct_index": 0,
    "explanation": "בכל בסיס $b$, ברגע שמגיעים לערך $b$ באותו מקום, \"עוברים\" למקום הבא — בדיוק כמו שבעשרוני $10$ יחידות הופכות ל-$1$ עשרת."
  },
  {
    "id": "q-g6-numline-1",
    "topic_id": "g6-number-line-density",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כדי לסמן את $\\frac{1}{4}$ בדיוק על ציר המספרים בין $0$ ל-$1$, לכמה חלקים שווים מחלקים את הקטע?",
    "options": [
      "$4$",
      "$1$",
      "$2$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים את הקטע למספר חלקים שווה למכנה השבר — $4$."
  },
  {
    "id": "q-g6-numline-2",
    "topic_id": "g6-number-line-density",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "איזה מספר נמצא יותר ימינה על ציר המספרים: $0.7$ או $0.4$?",
    "options": [
      "$0.7$",
      "$0.4$",
      "שניהם באותו מקום",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$0.7>0.4$, ולכן הוא נמצא יותר ימינה על הציר."
  },
  {
    "id": "q-g6-numline-3",
    "topic_id": "g6-number-line-density",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בין $0$ ל-$1$ על ציר המספרים, איפה בערך נמצא $0.5$?",
    "options": [
      "בדיוק באמצע",
      "קרוב ל-$0$",
      "קרוב ל-$1$",
      "מחוץ לקטע"
    ],
    "correct_index": 0,
    "explanation": "$0.5$ הוא בדיוק חצי הדרך בין $0$ ל-$1$."
  },
  {
    "id": "q-g6-numline-4",
    "topic_id": "g6-number-line-density",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "איזה שבר גדול יותר: $\\frac{3}{4}$ או $0.7$?",
    "options": [
      "$\\frac{3}{4}$",
      "$0.7$",
      "שווים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{3}{4}=0.75$, וזה גדול מ-$0.7$."
  },
  {
    "id": "q-g6-numline-5",
    "topic_id": "g6-number-line-density",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כדי לסמן $\\frac{5}{6}$ על הציר, לכמה חלקים שווים מחלקים את הקטע בין $0$ ל-$1$?",
    "options": [
      "$6$",
      "$5$",
      "$1$",
      "$11$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים ל-$6$ חלקים שווים (המכנה) ולוקחים $5$ מהם."
  },
  {
    "id": "q-g6-numline-6",
    "topic_id": "g6-number-line-density",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו מספר רציונלי הנמצא בדיוק בין $0.4$ ל-$0.6$ על הציר?",
    "options": [
      "$0.5$",
      "$0.45$",
      "$0.55$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "$0.5$ נמצא באמצע בדיוק בין $0.4$ ל-$0.6$."
  },
  {
    "id": "q-g6-numline-7",
    "topic_id": "g6-number-line-density",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מהו מספר רציונלי הנמצא בין $0.2$ ל-$0.3$?",
    "options": [
      "$0.25$",
      "$0.15$",
      "$0.35$",
      "$0.1$"
    ],
    "correct_index": 0,
    "explanation": "$0.25$ נמצא בדיוק בין $0.2$ ל-$0.3$ (וזו רק דוגמה אחת מתוך אינסוף אפשרויות)."
  },
  {
    "id": "q-g6-numline-8",
    "topic_id": "g6-number-line-density",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כמה מספרים רציונליים יש בין $\\frac{1}{3}$ ל-$\\frac{1}{2}$?",
    "options": [
      "אינסוף",
      "אף אחד",
      "בדיוק אחד",
      "בדיוק שניים"
    ],
    "correct_index": 0,
    "explanation": "בין כל שני מספרים רציונליים שונים יש תמיד אינסוף מספרים רציונליים נוספים."
  },
  {
    "id": "q-g6-numline-9",
    "topic_id": "g6-number-line-density",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "האם יש מספר טבעי בין $3$ ל-$4$ (לא כולל)?",
    "options": [
      "לא, אין אף מספר טבעי ביניהם",
      "כן, יש בדיוק אחד",
      "כן, יש אינסוף",
      "רק $3.5$ נחשב טבעי"
    ],
    "correct_index": 0,
    "explanation": "למספרים הטבעיים יש \"עוקב\" ברור — אחרי $3$ בא מיד $4$, בלי מספרים טבעיים ביניהם."
  },
  {
    "id": "q-g6-numline-10",
    "topic_id": "g6-number-line-density",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מהי הדרך הקלה ביותר להשוות $\\frac{2}{5}$ ו-$0.42$?",
    "options": [
      "להפוך את $\\frac{2}{5}$ לשבר עשרוני ($0.4$) ולהשוות ל-$0.42$",
      "להשוות רק את המונים",
      "להשוות רק את המכנים",
      "אי אפשר להשוות שברים לעשרוניים"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{2}{5}=0.4$, שקטן מ-$0.42$ — הפיכת שניהם לאותה צורה (עשרונית) מאפשרת השוואה ישירה."
  },
  {
    "id": "q-g6-numline-11",
    "topic_id": "g6-number-line-density",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בין אילו שני מספרים עשרוניים \"עגולים\" (בעשיריות) נמצא $\\frac{7}{8}$?",
    "options": [
      "$0.8$ ל-$0.9$",
      "$0.6$ ל-$0.7$",
      "$0.9$ ל-$1$",
      "$0$ ל-$0.5$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{7}{8}=0.875$, שנמצא בין $0.8$ ל-$0.9$."
  },
  {
    "id": "q-g6-numline-12",
    "topic_id": "g6-number-line-density",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מצאו מספר רציונלי הנמצא בין $\\frac{1}{2}$ ל-$\\frac{2}{3}$.",
    "options": [
      "$0.6$",
      "$0.5$",
      "$0.7$",
      "$1$"
    ],
    "correct_index": 0,
    "explanation": "$\\frac{1}{2}=0.5$ ו-$\\frac{2}{3}\\approx0.667$; $0.6$ נמצא בדיוק ביניהם."
  },
  {
    "id": "q-g6-numline-13",
    "topic_id": "g6-number-line-density",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מה ההבדל המהותי בין המספרים הטבעיים למספרים הרציונליים מבחינת \"צפיפות\"?",
    "options": [
      "לרציונליים אין עוקב ברור — תמיד יש עוד מספר ביניהם; לטבעיים כן יש עוקב",
      "לטבעיים אין עוקב; לרציונליים כן",
      "שניהם צפופים באותה מידה",
      "אין הבדל כלל"
    ],
    "correct_index": 0,
    "explanation": "במספרים טבעיים לכל מספר יש עוקב מוגדר (למשל אחרי $5$ בא $6$); ברציונליים, בין כל שני מספרים תמיד יש עוד מספר, ולכן אין \"עוקב\" מוגדר."
  },
  {
    "id": "q-g6-numline-14",
    "topic_id": "g6-number-line-density",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מהו מספר רציונלי הנמצא בין $0.33$ ל-$0.34$?",
    "options": [
      "$0.335$",
      "$0.32$",
      "$0.35$",
      "$0.3$"
    ],
    "correct_index": 0,
    "explanation": "$0.335$ נמצא בדיוק בין $0.33$ ל-$0.34$."
  },
  {
    "id": "q-g6-numline-15",
    "topic_id": "g6-number-line-density",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "תהליך שבו מוצאים שוב ושוב מספר בין שני מספרים נתונים (ואז בין התוצאה לאחד הקצוות, וכן הלאה) יכול להימשך:",
    "options": [
      "לנצח — אינסוף פעמים, בלי להגיע לסוף",
      "רק $3$ פעמים לכל היותר",
      "עד שמגיעים למספר $0$",
      "רק פעם אחת"
    ],
    "correct_index": 0,
    "explanation": "בגלל צפיפות המספרים הרציונליים, תהליך כזה יכול להימשך לנצח, בלי שיגיע אי-פעם לקצה."
  },
  {
    "id": "q-g6-ratio-1",
    "topic_id": "g6-ratio",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בכיתה $10$ בנות ו-$15$ בנים. מה היחס בין בנות לבנים?",
    "options": [
      "$10:15$",
      "$15:10$",
      "$10:25$",
      "$25:10$"
    ],
    "correct_index": 0,
    "explanation": "היחס בין בנות לבנים הוא $10:15$ (מספר הבנות למספר הבנים)."
  },
  {
    "id": "q-g6-ratio-2",
    "topic_id": "g6-ratio",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "צמצמו את היחס $6:9$.",
    "options": [
      "$2:3$",
      "$3:2$",
      "$6:9$",
      "$1:3$"
    ],
    "correct_index": 0,
    "explanation": "מחלקים את שני האגפים ב-$3$: $6\\div3:9\\div3=2:3$."
  },
  {
    "id": "q-g6-ratio-3",
    "topic_id": "g6-ratio",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם היחס $4:6$ שווה ליחס $2:3$?",
    "options": [
      "כן",
      "לא",
      "רק אם המספרים שונים",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "$4:6$ מצומצם הוא $2:3$ — אותו יחס בדיוק."
  },
  {
    "id": "q-g6-ratio-4",
    "topic_id": "g6-ratio",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "צמצמו את היחס $15:20$.",
    "options": [
      "$3:4$",
      "$4:3$",
      "$5:4$",
      "$15:20$"
    ],
    "correct_index": 0,
    "explanation": "המחלק המשותף הגדול ביותר הוא $5$: $15\\div5:20\\div5=3:4$."
  },
  {
    "id": "q-g6-ratio-5",
    "topic_id": "g6-ratio",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם $3:4=9:x$, מהו $x$?",
    "options": [
      "$12$",
      "$9$",
      "$3$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "מ-$3$ ל-$9$ הכפילו פי $3$; לכן גם $4$ מוכפל פי $3$: $x=12$."
  },
  {
    "id": "q-g6-ratio-6",
    "topic_id": "g6-ratio",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "אם $2:5=6:x$, מהו $x$?",
    "options": [
      "$15$",
      "$10$",
      "$6$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "מ-$2$ ל-$6$ הכפילו פי $3$; לכן $x=5\\times3=15$."
  },
  {
    "id": "q-g6-ratio-7",
    "topic_id": "g6-ratio",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מחלקים $30$ סוכריות בין שני ילדים ביחס $2:3$. כמה סוכריות מקבל כל ילד?",
    "options": [
      "$12$ ו-$18$",
      "$15$ ו-$15$",
      "$10$ ו-$20$",
      "$6$ ו-$24$"
    ],
    "correct_index": 0,
    "explanation": "$2+3=5$ חלקים; כל חלק $=30\\div5=6$; לכן $2\\times6=12$ ו-$3\\times6=18$."
  },
  {
    "id": "q-g6-ratio-8",
    "topic_id": "g6-ratio",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מחלקים $40$ ש\"ח בין שני ילדים ביחס $3:5$. כמה מקבל הילד עם החלק הגדול?",
    "options": [
      "$25$",
      "$15$",
      "$20$",
      "$35$"
    ],
    "correct_index": 0,
    "explanation": "$3+5=8$ חלקים; כל חלק $=40\\div8=5$; החלק הגדול $=5\\times5=25$."
  },
  {
    "id": "q-g6-ratio-9",
    "topic_id": "g6-ratio",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "ביחס $5:7$, אם המספר הקטן הוא $20$, מהו המספר הגדול?",
    "options": [
      "$28$",
      "$25$",
      "$35$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "מ-$5$ ל-$20$ הכפילו פי $4$; לכן המספר הגדול $=7\\times4=28$."
  },
  {
    "id": "q-g6-ratio-10",
    "topic_id": "g6-ratio",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מחלקים כמות בין שלושה ילדים ביחס $1:2:3$. אם הכמות הכוללת היא $60$, כמה מקבל הילד עם החלק הגדול ביותר?",
    "options": [
      "$30$",
      "$20$",
      "$10$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "$1+2+3=6$ חלקים; כל חלק $=60\\div6=10$; החלק הגדול $=3\\times10=30$."
  },
  {
    "id": "q-g6-ratio-11",
    "topic_id": "g6-ratio",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "ביחס $4:9$, אם ההפרש בין שני המספרים הוא $25$, מהם שני המספרים?",
    "options": [
      "$20$ ו-$45$",
      "$25$ ו-$50$",
      "$16$ ו-$36$",
      "$10$ ו-$35$"
    ],
    "correct_index": 0,
    "explanation": "ההפרש ביחס הוא $9-4=5$ חלקים, שווה ל-$25$; כל חלק $=5$; המספרים הם $4\\times5=20$ ו-$9\\times5=45$."
  },
  {
    "id": "q-g6-ratio-12",
    "topic_id": "g6-ratio",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מתכון דורש קמח וסוכר ביחס $3:1$. אם משתמשים ב-$450$ גרם קמח, כמה גרם סוכר צריך?",
    "options": [
      "$150$ גרם",
      "$450$ גרם",
      "$300$ גרם",
      "$50$ גרם"
    ],
    "correct_index": 0,
    "explanation": "$450\\div3=150$ (ערך של \"חלק\" אחד); סוכר $=1\\times150=150$ גרם."
  },
  {
    "id": "q-g6-ratio-13",
    "topic_id": "g6-ratio",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שני מספרים ביחס $3:5$, וסכומם $96$. מהו המספר הקטן?",
    "options": [
      "$36$",
      "$60$",
      "$48$",
      "$24$"
    ],
    "correct_index": 0,
    "explanation": "$3+5=8$ חלקים; כל חלק $=96\\div8=12$; המספר הקטן $=3\\times12=36$."
  },
  {
    "id": "q-g6-ratio-14",
    "topic_id": "g6-ratio",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "ביחס $a:b=5:8$, אם $a=35$, מהו $b$?",
    "options": [
      "$56$",
      "$45$",
      "$63$",
      "$40$"
    ],
    "correct_index": 0,
    "explanation": "מ-$5$ ל-$35$ הכפילו פי $7$; לכן $b=8\\times7=56$."
  },
  {
    "id": "q-g6-ratio-15",
    "topic_id": "g6-ratio",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בכיתה היחס בין בנים לבנות הוא $4:5$, ויש בה $9$ תלמידות יותר מתלמידים. כמה תלמידים יש בכיתה בסך הכול?",
    "options": [
      "$81$",
      "$45$",
      "$36$",
      "$72$"
    ],
    "correct_index": 0,
    "explanation": "ההפרש ביחס הוא $5-4=1$ חלק, שווה ל-$9$ תלמידים; סך כל החלקים $4+5=9$; סך התלמידים $=9\\times9=81$."
  },
  {
    "id": "q-g6-scale-1",
    "topic_id": "g6-scale",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מה המשמעות של קנה מידה $1:100$?",
    "options": [
      "כל יחידה בשרטוט מייצגת $100$ יחידות במציאות",
      "המפה גדולה פי $100$ מהמציאות",
      "יש $100$ מפות",
      "המרחק תמיד $100$ ק\"מ"
    ],
    "correct_index": 0,
    "explanation": "קנה מידה $1:100$ אומר שכל יחידת אורך בשרטוט מייצגת $100$ יחידות במציאות."
  },
  {
    "id": "q-g6-scale-2",
    "topic_id": "g6-scale",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "בקנה מידה $1:1{,}000$, כמה ס\"מ במציאות מייצג $1$ ס\"מ בשרטוט?",
    "options": [
      "$1{,}000$ ס\"מ",
      "$100$ ס\"מ",
      "$10$ ס\"מ",
      "$1$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "בקנה מידה $1:1{,}000$, כל ס\"מ בשרטוט שווה ל-$1{,}000$ ס\"מ במציאות."
  },
  {
    "id": "q-g6-scale-3",
    "topic_id": "g6-scale",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "האם קנה מידה משפיע רק על אורכים, או גם על שטחים?",
    "options": [
      "משפיע גם על אורכים וגם על שטחים (אך באופן שונה)",
      "משפיע רק על אורכים",
      "משפיע רק על שטחים",
      "לא משפיע על כלום"
    ],
    "correct_index": 0,
    "explanation": "קנה מידה משפיע על אורכים בצורה ישירה, ועל שטחים באופן שונה (בריבוע היחס)."
  },
  {
    "id": "q-g6-scale-4",
    "topic_id": "g6-scale",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "במפה בקנה מידה $1:50{,}000$, המרחק בין שתי ערים הוא $3$ ס\"מ. מה המרחק האמיתי (בס\"מ)?",
    "options": [
      "$150{,}000$ ס\"מ",
      "$50{,}000$ ס\"מ",
      "$15{,}000$ ס\"מ",
      "$3$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "מרחק במציאות $=$ מרחק בשרטוט $\\times N$: $3\\times50{,}000=150{,}000$ ס\"מ."
  },
  {
    "id": "q-g6-scale-5",
    "topic_id": "g6-scale",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "המרחק האמיתי בין שתי נקודות הוא $2{,}000$ מטר. בקנה מידה $1:20{,}000$, מה המרחק במפה (בס\"מ)?",
    "options": [
      "$10$ ס\"מ",
      "$20$ ס\"מ",
      "$100$ ס\"מ",
      "$1$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$2{,}000$ מטר $=200{,}000$ ס\"מ; מרחק במפה $=200{,}000\\div20{,}000=10$ ס\"מ."
  },
  {
    "id": "q-g6-scale-6",
    "topic_id": "g6-scale",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "בשרטוט בקנה מידה $1:10$, אורך המצויר של שולחן הוא $8$ ס\"מ. מה האורך האמיתי?",
    "options": [
      "$80$ ס\"מ",
      "$18$ ס\"מ",
      "$8$ ס\"מ",
      "$800$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "אורך אמיתי $=8\\times10=80$ ס\"מ."
  },
  {
    "id": "q-g6-scale-7",
    "topic_id": "g6-scale",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "במפה בקנה מידה $1:100{,}000$, המרחק בין שני יישובים הוא $5$ ס\"מ. כמה ק\"מ זה במציאות?",
    "options": [
      "$5$ ק\"מ",
      "$50$ ק\"מ",
      "$0.5$ ק\"מ",
      "$500$ ק\"מ"
    ],
    "correct_index": 0,
    "explanation": "$5\\times100{,}000=500{,}000$ ס\"מ $=5{,}000$ מטר $=5$ ק\"מ."
  },
  {
    "id": "q-g6-scale-8",
    "topic_id": "g6-scale",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "המרחק האמיתי בין שתי נקודות הוא $6$ ק\"מ. בקנה מידה $1:200{,}000$, מה המרחק במפה (בס\"מ)?",
    "options": [
      "$3$ ס\"מ",
      "$30$ ס\"מ",
      "$6$ ס\"מ",
      "$0.3$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$6$ ק\"מ $=600{,}000$ ס\"מ; מרחק במפה $=600{,}000\\div200{,}000=3$ ס\"מ."
  },
  {
    "id": "q-g6-scale-9",
    "topic_id": "g6-scale",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חדר שאורכו במציאות $5$ מטר משורטט בתוכנית בקנה מידה $1:100$. מה אורכו בתוכנית (בס\"מ)?",
    "options": [
      "$5$ ס\"מ",
      "$50$ ס\"מ",
      "$500$ ס\"מ",
      "$1$ ס\"מ"
    ],
    "correct_index": 0,
    "explanation": "$5$ מטר $=500$ ס\"מ; אורך התוכנית $=500\\div100=5$ ס\"מ."
  },
  {
    "id": "q-g6-scale-10",
    "topic_id": "g6-scale",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בקנה מידה $1:5$, שטח בשרטוט הוא $4$ סמ\"ר. מה השטח האמיתי?",
    "options": [
      "$100$ סמ\"ר",
      "$20$ סמ\"ר",
      "$4$ סמ\"ר",
      "$25$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח משתנה פי $N^2=5^2=25$: $4\\times25=100$ סמ\"ר."
  },
  {
    "id": "q-g6-scale-11",
    "topic_id": "g6-scale",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "בקנה מידה $1:10$, מגרש בשרטוט תופס $6$ סמ\"ר. מה שטח המגרש האמיתי (בסמ\"ר)?",
    "options": [
      "$600$ סמ\"ר",
      "$60$ סמ\"ר",
      "$6$ סמ\"ר",
      "$100$ סמ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח משתנה פי $10^2=100$: $6\\times100=600$ סמ\"ר."
  },
  {
    "id": "q-g6-scale-12",
    "topic_id": "g6-scale",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "אם מציירים אורך בגודל כפול מהמציאות (קנה מידה $2:1$), פי כמה גדל השטח בשרטוט לעומת המציאות?",
    "options": [
      "פי $4$",
      "פי $2$",
      "פי $8$",
      "לא משתנה"
    ],
    "correct_index": 0,
    "explanation": "כשאורך גדל פי $2$, שטח גדל פי $2^2=4$."
  },
  {
    "id": "q-g6-scale-13",
    "topic_id": "g6-scale",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "בשרטוט בקנה מידה $1:10{,}000$, שטח יער הוא $5$ סמ\"ר. מה שטח היער האמיתי, במ\"ר?",
    "options": [
      "$50{,}000$ מ\"ר",
      "$5{,}000$ מ\"ר",
      "$500{,}000$ מ\"ר",
      "$500$ מ\"ר"
    ],
    "correct_index": 0,
    "explanation": "שטח משתנה פי $N^2=10{,}000^2=100{,}000{,}000$: $5\\times100{,}000{,}000=500{,}000{,}000$ סמ\"ר, שזה $500{,}000{,}000\\div10{,}000=50{,}000$ מ\"ר (כי $1$ מ\"ר $=10{,}000$ סמ\"ר)."
  },
  {
    "id": "q-g6-scale-14",
    "topic_id": "g6-scale",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שני שרטוטים של אותו חדר נעשו בקני מידה $1:50$ ו-$1:100$. איזה שרטוט גדול יותר?",
    "options": [
      "השרטוט בקנה מידה $1:50$",
      "השרטוט בקנה מידה $1:100$",
      "שניהם באותו גודל",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "ככל ש-$N$ קטן יותר, ההקטנה פחות דרסטית, והשרטוט גדול יותר: $1:50$ גדול מ-$1:100$."
  },
  {
    "id": "q-g6-scale-15",
    "topic_id": "g6-scale",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מרחק אמיתי של $3$ ק\"מ מיוצג במפה כ-$6$ ס\"מ. מה קנה המידה של המפה?",
    "options": [
      "$1:50{,}000$",
      "$1:5{,}000$",
      "$1:500{,}000$",
      "$1:6{,}000$"
    ],
    "correct_index": 0,
    "explanation": "$3$ ק\"מ $=300{,}000$ ס\"מ; קנה המידה הוא $6:300{,}000=1:50{,}000$."
  },
  {
    "id": "q-g6-motion-1",
    "topic_id": "g6-motion-rate",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "רכב עבר $120$ ק\"מ ב-$2$ שעות. מה מהירותו הממוצעת?",
    "options": [
      "$60$ קמ\"ש",
      "$120$ קמ\"ש",
      "$240$ קמ\"ש",
      "$2$ קמ\"ש"
    ],
    "correct_index": 0,
    "explanation": "מהירות $=$ מרחק $\\div$ זמן $=120\\div2=60$ קמ\"ש."
  },
  {
    "id": "q-g6-motion-2",
    "topic_id": "g6-motion-rate",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי הנוסחה למרחק, לפי מהירות וזמן?",
    "options": [
      "מרחק $=$ מהירות $\\times$ זמן",
      "מרחק $=$ מהירות $\\div$ זמן",
      "מרחק $=$ זמן $\\div$ מהירות",
      "מרחק $=$ מהירות $-$ זמן"
    ],
    "correct_index": 0,
    "explanation": "מרחק $=$ מהירות $\\times$ זמן."
  },
  {
    "id": "q-g6-motion-3",
    "topic_id": "g6-motion-rate",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מכונה מייצרת $20$ צעצועים בשעה אחת. מה ההספק שלה?",
    "options": [
      "$20$ צעצועים לשעה",
      "$1$ צעצוע לשעה",
      "$20$ שעות לצעצוע",
      "אי אפשר לדעת"
    ],
    "correct_index": 0,
    "explanation": "הספק הוא כמות עבודה ליחידת זמן: $20$ צעצועים לשעה."
  },
  {
    "id": "q-g6-motion-4",
    "topic_id": "g6-motion-rate",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "הולך רגל צועד במהירות $5$ קמ\"ש במשך $3$ שעות. איזה מרחק עבר?",
    "options": [
      "$15$ ק\"מ",
      "$8$ ק\"מ",
      "$1.67$ ק\"מ",
      "$5$ ק\"מ"
    ],
    "correct_index": 0,
    "explanation": "מרחק $=$ מהירות $\\times$ זמן $=5\\times3=15$ ק\"מ."
  },
  {
    "id": "q-g6-motion-5",
    "topic_id": "g6-motion-rate",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מכונית עברה $200$ ק\"מ במהירות $50$ קמ\"ש. כמה זמן נסעה?",
    "options": [
      "$4$ שעות",
      "$150$ שעות",
      "$250$ שעות",
      "$10{,}000$ שעות"
    ],
    "correct_index": 0,
    "explanation": "זמן $=$ מרחק $\\div$ מהירות $=200\\div50=4$ שעות."
  },
  {
    "id": "q-g6-motion-6",
    "topic_id": "g6-motion-rate",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מכונה מייצרת $80$ בקבוקים ב-$4$ שעות. מה ההספק שלה (בקבוקים לשעה)?",
    "options": [
      "$20$",
      "$84$",
      "$320$",
      "$4$"
    ],
    "correct_index": 0,
    "explanation": "הספק $=80\\div4=20$ בקבוקים לשעה."
  },
  {
    "id": "q-g6-motion-7",
    "topic_id": "g6-motion-rate",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "אופנוען נסע $2.5$ שעות במהירות $80$ קמ\"ש. איזה מרחק עבר?",
    "options": [
      "$200$ ק\"מ",
      "$82.5$ ק\"מ",
      "$160$ ק\"מ",
      "$32$ ק\"מ"
    ],
    "correct_index": 0,
    "explanation": "מרחק $=80\\times2.5=200$ ק\"מ."
  },
  {
    "id": "q-g6-motion-8",
    "topic_id": "g6-motion-rate",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "רץ עבר $10$ ק\"מ ב-$50$ דקות. מה מהירותו בק\"מ לשעה?",
    "options": [
      "$12$ קמ\"ש",
      "$5$ קמ\"ש",
      "$500$ קמ\"ש",
      "$0.2$ קמ\"ש"
    ],
    "correct_index": 0,
    "explanation": "$50$ דקות $=\\frac{5}{6}$ שעה; מהירות $=10\\div\\frac{5}{6}=10\\times\\frac{6}{5}=12$ קמ\"ש."
  },
  {
    "id": "q-g6-motion-9",
    "topic_id": "g6-motion-rate",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מפעל מייצר $450$ מוצרים ב-$3$ שעות. כמה זמן ייקח לייצר $900$ מוצרים באותו הספק?",
    "options": [
      "$6$ שעות",
      "$3$ שעות",
      "$1{,}350$ שעות",
      "$150$ שעות"
    ],
    "correct_index": 0,
    "explanation": "הספק $=450\\div3=150$ מוצרים לשעה; זמן ל-$900$ מוצרים $=900\\div150=6$ שעות."
  },
  {
    "id": "q-g6-motion-10",
    "topic_id": "g6-motion-rate",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני רוכבים יוצאים זה לקראת זה משתי נקודות המרוחקות $90$ ק\"מ, במהירויות $20$ ו-$25$ קמ\"ש. כעבור כמה זמן ייפגשו?",
    "options": [
      "$2$ שעות",
      "$3.6$ שעות",
      "$4.5$ שעות",
      "$1.8$ שעות"
    ],
    "correct_index": 0,
    "explanation": "כשהם נעים זה לקראת זה, המרחק ביניהם מצטמצם במהירות המשולבת: $20+25=45$ קמ\"ש; זמן $=90\\div45=2$ שעות."
  },
  {
    "id": "q-g6-motion-11",
    "topic_id": "g6-motion-rate",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מכונית A נוסעת $60$ קמ\"ש, ומכונית B יוצאת שעה אחריה ונוסעת $80$ קמ\"ש באותו כביש. כעבור כמה זמן (מיציאת B) תשיג B את A?",
    "options": [
      "$3$ שעות",
      "$1$ שעה",
      "$4$ שעות",
      "$0.75$ שעה"
    ],
    "correct_index": 0,
    "explanation": "כש-B יוצאת, ל-A כבר יש פער של $60$ ק\"מ; המהירות היחסית היא $80-60=20$ קמ\"ש; זמן ההשגה $=60\\div20=3$ שעות."
  },
  {
    "id": "q-g6-motion-12",
    "topic_id": "g6-motion-rate",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שתי מכונות עובדות יחד: אחת מייצרת $30$ יחידות לשעה, והשנייה $20$ יחידות לשעה. כמה זמן ייקח לשתיהן יחד לייצר $200$ יחידות?",
    "options": [
      "$4$ שעות",
      "$10$ שעות",
      "$6.67$ שעות",
      "$2$ שעות"
    ],
    "correct_index": 0,
    "explanation": "הספק משולב $=30+20=50$ יחידות לשעה; זמן $=200\\div50=4$ שעות."
  },
  {
    "id": "q-g6-motion-13",
    "topic_id": "g6-motion-rate",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שיט נוסע במעלה הנהר (נגד הזרם) במהירות $12$ קמ\"ש, ובמורד הנהר (עם הזרם) במהירות $18$ קמ\"ש. מה מהירות הזרם?",
    "options": [
      "$3$ קמ\"ש",
      "$15$ קמ\"ש",
      "$6$ קמ\"ש",
      "$30$ קמ\"ש"
    ],
    "correct_index": 0,
    "explanation": "מהירות הזרם $=\\frac{18-12}{2}=3$ קמ\"ש (ההפרש בין שתי המהירויות, מחולק ב-$2$)."
  },
  {
    "id": "q-g6-motion-14",
    "topic_id": "g6-motion-rate",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "רכב נוסע $150$ ק\"מ במהירות $50$ קמ\"ש, ואז עוד $150$ ק\"מ במהירות $75$ קמ\"ש. מה המהירות הממוצעת לכל המסע?",
    "options": [
      "$60$ קמ\"ש",
      "$62.5$ קמ\"ש",
      "$65$ קמ\"ש",
      "$50$ קמ\"ש"
    ],
    "correct_index": 0,
    "explanation": "זמן ראשון $=150\\div50=3$ שעות; זמן שני $=150\\div75=2$ שעות; מהירות ממוצעת $=\\frac{300}{5}=60$ קמ\"ש (לא ממוצע פשוט של $50$ ו-$75$!)."
  },
  {
    "id": "q-g6-motion-15",
    "topic_id": "g6-motion-rate",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "צנרת A ממלאת בריכה ב-$4$ שעות לבד, וצנרת B ממלאת אותה ב-$6$ שעות לבד. כמה זמן ייקח למלא את הבריכה כששתי הצנרות פועלות יחד?",
    "options": [
      "$2.4$ שעות",
      "$5$ שעות",
      "$10$ שעות",
      "$1.2$ שעות"
    ],
    "correct_index": 0,
    "explanation": "קצב A $=\\frac{1}{4}$ בריכה לשעה, קצב B $=\\frac{1}{6}$; ביחד $=\\frac{1}{4}+\\frac{1}{6}=\\frac{5}{12}$ בריכה לשעה; זמן $=\\frac{12}{5}=2.4$ שעות."
  },
  {
    "id": "q-g6-pyramid-1",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי נוסחת נפח הפירמידה?",
    "options": [
      "$\\frac{1}{3}\\times$ שטח הבסיס $\\times$ גובה",
      "שטח הבסיס $\\times$ גובה",
      "$\\frac{1}{2}\\times$ שטח הבסיס $\\times$ גובה",
      "היקף הבסיס $\\times$ גובה"
    ],
    "correct_index": 0,
    "explanation": "נפח פירמידה $=\\frac{1}{3}\\times$ שטח הבסיס $\\times$ גובה."
  },
  {
    "id": "q-g6-pyramid-2",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה פירמידות זהות (אותו בסיס וגובה) ממלאות מנסרה אחת?",
    "options": [
      "$3$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "שלוש פירמידות זהות ממלאות בדיוק מנסרה אחת בעלת אותו בסיס וגובה."
  },
  {
    "id": "q-g6-pyramid-3",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "פירמידה ומנסרה בעלות אותו בסיס וגובה — נפח הפירמידה הוא:",
    "options": [
      "שליש מנפח המנסרה",
      "חצי מנפח המנסרה",
      "כפול מנפח המנסרה",
      "שווה לנפח המנסרה"
    ],
    "correct_index": 0,
    "explanation": "נפח הפירמידה הוא תמיד שליש מנפח המנסרה המתאימה לה."
  },
  {
    "id": "q-g6-pyramid-4",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס ששטחו $12$ סמ\"ר וגובה $9$ ס\"מ. מה נפחה?",
    "options": [
      "$36$",
      "$108$",
      "$54$",
      "$27$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{1}{3}\\times12\\times9=36$ סמ\"ק."
  },
  {
    "id": "q-g6-pyramid-5",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס ששטחו $15$ סמ\"ר וגובה $6$ ס\"מ. מה נפחה?",
    "options": [
      "$30$",
      "$90$",
      "$45$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{1}{3}\\times15\\times6=30$ סמ\"ק."
  },
  {
    "id": "q-g6-pyramid-6",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס ריבועי שצלעו $4$ ס\"מ, וגובה $6$ ס\"מ. מה נפחה?",
    "options": [
      "$32$",
      "$96$",
      "$48$",
      "$16$"
    ],
    "correct_index": 0,
    "explanation": "שטח הבסיס $=4\\times4=16$; נפח $=\\frac{1}{3}\\times16\\times6=32$ סמ\"ק."
  },
  {
    "id": "q-g6-pyramid-7",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס מלבני $6\\times4$ ס\"מ וגובה $9$ ס\"מ. מה נפחה?",
    "options": [
      "$72$",
      "$216$",
      "$108$",
      "$36$"
    ],
    "correct_index": 0,
    "explanation": "שטח הבסיס $=6\\times4=24$; נפח $=\\frac{1}{3}\\times24\\times9=72$ סמ\"ק."
  },
  {
    "id": "q-g6-pyramid-8",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "נפח פירמידה הוא $40$ סמ\"ק, וגובהה $10$ ס\"מ. מה שטח הבסיס שלה?",
    "options": [
      "$12$",
      "$4$",
      "$400$",
      "$120$"
    ],
    "correct_index": 0,
    "explanation": "$40=\\frac{1}{3}\\times\\text{בסיס}\\times10 \\Rightarrow \\text{בסיס}=\\frac{40\\times3}{10}=12$ סמ\"ר."
  },
  {
    "id": "q-g6-pyramid-9",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס משולש ששטחו $18$ סמ\"ר, וגובה $5$ ס\"מ. מה נפחה?",
    "options": [
      "$30$",
      "$90$",
      "$45$",
      "$15$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{1}{3}\\times18\\times5=30$ סמ\"ק."
  },
  {
    "id": "q-g6-pyramid-10",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "נפח פירמידה הוא $60$ סמ\"ק, ושטח בסיסה $20$ סמ\"ר. מה גובהה?",
    "options": [
      "$9$",
      "$3$",
      "$1{,}200$",
      "$400$"
    ],
    "correct_index": 0,
    "explanation": "$60=\\frac{1}{3}\\times20\\times h \\Rightarrow h=\\frac{60\\times3}{20}=9$ ס\"מ."
  },
  {
    "id": "q-g6-pyramid-11",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס ריבועי שצלעו $5$ ס\"מ ונפחה $50$ סמ\"ק. מה גובהה?",
    "options": [
      "$6$",
      "$2$",
      "$150$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "שטח הבסיס $=25$; $50=\\frac{1}{3}\\times25\\times h \\Rightarrow h=\\frac{50\\times3}{25}=6$ ס\"מ."
  },
  {
    "id": "q-g6-pyramid-12",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מנסרה ופירמידה בעלות אותו בסיס וגובה. אם נפח המנסרה הוא $99$ סמ\"ק, מה נפח הפירמידה?",
    "options": [
      "$33$",
      "$66$",
      "$297$",
      "$49.5$"
    ],
    "correct_index": 0,
    "explanation": "נפח הפירמידה הוא תמיד שליש מנפח המנסרה: $99\\div3=33$ סמ\"ק."
  },
  {
    "id": "q-g6-pyramid-13",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס מלבני $8\\times5$ ס\"מ ונפחה $100$ סמ\"ק. מה גובהה?",
    "options": [
      "$7.5$",
      "$2.5$",
      "$0.75$",
      "$5$"
    ],
    "correct_index": 0,
    "explanation": "שטח הבסיס $=40$; $h=\\frac{100\\times3}{40}=7.5$ ס\"מ."
  },
  {
    "id": "q-g6-pyramid-14",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שתי פירמידות עם אותו גובה. שטח הבסיס של הראשונה כפול משטח הבסיס של השנייה. מה היחס בין נפחיהן?",
    "options": [
      "$2:1$",
      "$1:2$",
      "$4:1$",
      "$1:1$"
    ],
    "correct_index": 0,
    "explanation": "מכיוון שהגובה זהה והמקדם $\\frac{1}{3}$ זהה, יחס הנפחים שווה בדיוק ליחס שטחי הבסיסים: $2:1$."
  },
  {
    "id": "q-g6-pyramid-15",
    "topic_id": "g6-pyramid-volume",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "פירמידה עם בסיס ריבועי, שנפחה $81$ סמ\"ק וגובהה $3$ ס\"מ. מה אורך צלע הבסיס?",
    "options": [
      "$9$",
      "$27$",
      "$81$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "$81=\\frac{1}{3}\\times\\text{בסיס}\\times3 \\Rightarrow \\text{בסיס}=81$ סמ\"ר; צלע הריבוע $=\\sqrt{81}=9$ ס\"מ."
  },
  {
    "id": "q-g6-cylinder-1",
    "topic_id": "g6-cylinder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה בסיסים עגולים יש לגליל?",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
    ],
    "correct_index": 0,
    "explanation": "לגליל יש שני בסיסים עגולים זהים ומקבילים."
  },
  {
    "id": "q-g6-cylinder-2",
    "topic_id": "g6-cylinder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כשפורסים את המעטפת של גליל, איזו צורה מתקבלת?",
    "options": [
      "מלבן",
      "עיגול",
      "משולש",
      "מחומש"
    ],
    "correct_index": 0,
    "explanation": "המעטפת הפרושה של גליל היא מלבן."
  },
  {
    "id": "q-g6-cylinder-3",
    "topic_id": "g6-cylinder",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי נוסחת נפח הגליל?",
    "options": [
      "$\\pi r^2\\times h$",
      "$2\\pi r\\times h$",
      "$\\pi r\\times h$",
      "$\\pi r^2$"
    ],
    "correct_index": 0,
    "explanation": "נפח גליל $=\\pi r^2\\times h$ (שטח הבסיס כפול הגובה)."
  },
  {
    "id": "q-g6-cylinder-4",
    "topic_id": "g6-cylinder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "גליל שרדיוס בסיסו $2$ ס\"מ וגובהו $5$ ס\"מ ($\\pi\\approx3.14$). מה נפחו?",
    "options": [
      "$62.8$",
      "$31.4$",
      "$125.6$",
      "$20$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=3.14\\times2^2\\times5=3.14\\times4\\times5=62.8$ סמ\"ק."
  },
  {
    "id": "q-g6-cylinder-5",
    "topic_id": "g6-cylinder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "גליל שרדיוסו $1$ ס\"מ וגובהו $10$ ס\"מ. מה נפחו ($\\pi\\approx3.14$)?",
    "options": [
      "$31.4$",
      "$3.14$",
      "$314$",
      "$10$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=3.14\\times1^2\\times10=31.4$ סמ\"ק."
  },
  {
    "id": "q-g6-cylinder-6",
    "topic_id": "g6-cylinder",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו היקף בסיס של גליל שרדיוסו $3$ ס\"מ ($\\pi\\approx3.14$)?",
    "options": [
      "$18.84$",
      "$9.42$",
      "$28.26$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "היקף $=2\\pi r=2\\times3.14\\times3=18.84$ ס\"מ."
  },
  {
    "id": "q-g6-cylinder-7",
    "topic_id": "g6-cylinder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "גליל שרדיוס בסיסו $4$ ס\"מ וגובהו $7$ ס\"מ. מה נפחו ($\\pi\\approx3.14$)?",
    "options": [
      "$351.68$",
      "$175.84$",
      "$87.92$",
      "$28$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=3.14\\times4^2\\times7=3.14\\times16\\times7=351.68$ סמ\"ק."
  },
  {
    "id": "q-g6-cylinder-8",
    "topic_id": "g6-cylinder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה שטח הפנים של גליל שרדיוסו $2$ ס\"מ וגובהו $5$ ס\"מ ($\\pi\\approx3.14$)?",
    "options": [
      "$87.92$",
      "$62.8$",
      "$25.12$",
      "$100$"
    ],
    "correct_index": 0,
    "explanation": "שטח פנים $=2\\pi r^2+2\\pi rh=2\\times3.14\\times4+2\\times3.14\\times2\\times5=25.12+62.8=87.92$ סמ\"ר."
  },
  {
    "id": "q-g6-cylinder-9",
    "topic_id": "g6-cylinder",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "נפח גליל הוא $157$ סמ\"ק, ורדיוס בסיסו $5$ ס\"מ ($\\pi\\approx3.14$). מה גובהו?",
    "options": [
      "$2$",
      "$10$",
      "$31.4$",
      "$0.5$"
    ],
    "correct_index": 0,
    "explanation": "$157=3.14\\times25\\times h=78.5\\times h \\Rightarrow h=157\\div78.5=2$ ס\"מ."
  },
  {
    "id": "q-g6-cylinder-10",
    "topic_id": "g6-cylinder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "רדיוס בסיס גליל הוא $6$ ס\"מ וגובהו $10$ ס\"מ. מה שטח הפנים ($\\pi\\approx3.14$)?",
    "options": [
      "$602.88$",
      "$376.8$",
      "$226.08$",
      "$500$"
    ],
    "correct_index": 0,
    "explanation": "שטח פנים $=2\\times3.14\\times36+2\\times3.14\\times6\\times10=226.08+376.8=602.88$ סמ\"ר."
  },
  {
    "id": "q-g6-cylinder-11",
    "topic_id": "g6-cylinder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "נפח גליל הוא $282.6$ סמ\"ק, וגובהו $10$ ס\"מ ($\\pi\\approx3.14$). מה רדיוס בסיסו?",
    "options": [
      "$3$",
      "$9$",
      "$28.26$",
      "$1.5$"
    ],
    "correct_index": 0,
    "explanation": "$282.6=31.4\\times r^2 \\Rightarrow r^2=9 \\Rightarrow r=3$ ס\"מ."
  },
  {
    "id": "q-g6-cylinder-12",
    "topic_id": "g6-cylinder",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני גלילים עם אותו רדיוס, אך גובה גליל $A$ כפול מגובה גליל $B$. מה היחס בין נפחיהם?",
    "options": [
      "$2:1$",
      "$1:2$",
      "$4:1$",
      "$1:1$"
    ],
    "correct_index": 0,
    "explanation": "כשהרדיוס זהה, הנפח פרופורציוני לגובה בלבד: אם הגובה כפול, גם הנפח כפול — $2:1$."
  },
  {
    "id": "q-g6-cylinder-13",
    "topic_id": "g6-cylinder",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "גליל שרדיוסו $5$ ס\"מ, ונפחו $785$ סמ\"ק ($\\pi\\approx3.14$). מה גובהו?",
    "options": [
      "$10$",
      "$5$",
      "$31.4$",
      "$2$"
    ],
    "correct_index": 0,
    "explanation": "$785=78.5\\times h \\Rightarrow h=785\\div78.5=10$ ס\"מ."
  },
  {
    "id": "q-g6-cylinder-14",
    "topic_id": "g6-cylinder",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "שני גלילים: לגליל $A$ רדיוס כפול מזה של גליל $B$, אך אותו גובה. מה היחס בין נפחיהם?",
    "options": [
      "$4:1$",
      "$2:1$",
      "$8:1$",
      "$1:1$"
    ],
    "correct_index": 0,
    "explanation": "נפח פרופורציוני ל-$r^2$; אם הרדיוס כפול, הנפח גדל פי $2^2=4$."
  },
  {
    "id": "q-g6-cylinder-15",
    "topic_id": "g6-cylinder",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "גליל שגובהו שווה לקוטר בסיסו ($h=2r$), ורדיוסו $3$ ס\"מ. מה נפחו ($\\pi\\approx3.14$)?",
    "options": [
      "$169.56$",
      "$84.78$",
      "$56.52$",
      "$339.12$"
    ],
    "correct_index": 0,
    "explanation": "$h=2\\times3=6$ ס\"מ; נפח $=3.14\\times9\\times6=169.56$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-1",
    "topic_id": "g6-cone-sphere",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי נוסחת נפח החרוט?",
    "options": [
      "$\\frac{1}{3}\\pi r^2h$",
      "$\\pi r^2h$",
      "$\\frac{4}{3}\\pi r^3$",
      "$2\\pi rh$"
    ],
    "correct_index": 0,
    "explanation": "נפח חרוט $=\\frac{1}{3}\\pi r^2h$."
  },
  {
    "id": "q-g6-conesphere-2",
    "topic_id": "g6-cone-sphere",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "מהי נוסחת נפח הכדור?",
    "options": [
      "$\\frac{4}{3}\\pi r^3$",
      "$\\pi r^3$",
      "$\\frac{1}{3}\\pi r^3$",
      "$4\\pi r^2$"
    ],
    "correct_index": 0,
    "explanation": "נפח כדור $=\\frac{4}{3}\\pi r^3$."
  },
  {
    "id": "q-g6-conesphere-3",
    "topic_id": "g6-cone-sphere",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "חרוט קשור לגליל בעל אותו בסיס וגובה. נפח החרוט הוא:",
    "options": [
      "שליש מנפח הגליל",
      "חצי מנפח הגליל",
      "כפול מנפח הגליל",
      "שווה לנפח הגליל"
    ],
    "correct_index": 0,
    "explanation": "בדיוק כמו פירמידה ומנסרה — נפח החרוט הוא שליש מנפח הגליל המתאים."
  },
  {
    "id": "q-g6-conesphere-4",
    "topic_id": "g6-cone-sphere",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "חרוט שרדיוס בסיסו $3$ ס\"מ וגובהו $4$ ס\"מ ($\\pi\\approx3.14$). מה נפחו?",
    "options": [
      "$37.68$",
      "$113.04$",
      "$28.26$",
      "$12.56$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{1}{3}\\times3.14\\times9\\times4=37.68$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-5",
    "topic_id": "g6-cone-sphere",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כדור שרדיוסו $3$ ס\"מ ($\\pi\\approx3.14$). מה נפחו?",
    "options": [
      "$113.04$",
      "$28.26$",
      "$84.78$",
      "$339.12$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{4}{3}\\times3.14\\times27=113.04$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-6",
    "topic_id": "g6-cone-sphere",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מהו $r^3$ עבור $r=2$?",
    "options": [
      "$8$",
      "$6$",
      "$4$",
      "$9$"
    ],
    "correct_index": 0,
    "explanation": "$r^3=r\\times r\\times r=2\\times2\\times2=8$."
  },
  {
    "id": "q-g6-conesphere-7",
    "topic_id": "g6-cone-sphere",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "חרוט שרדיוס בסיסו $6$ ס\"מ וגובהו $5$ ס\"מ ($\\pi\\approx3.14$). מה נפחו?",
    "options": [
      "$188.4$",
      "$565.2$",
      "$94.2$",
      "$56.52$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{1}{3}\\times3.14\\times36\\times5=188.4$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-8",
    "topic_id": "g6-cone-sphere",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "כדור שרדיוסו $6$ ס\"מ ($\\pi\\approx3.14$). מה נפחו?",
    "options": [
      "$904.32$",
      "$452.16$",
      "$113.04$",
      "$1{,}356.48$"
    ],
    "correct_index": 0,
    "explanation": "נפח $=\\frac{4}{3}\\times3.14\\times216=904.32$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-9",
    "topic_id": "g6-cone-sphere",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "נפח חרוט הוא $75.36$ סמ\"ק, ורדיוסו $3$ ס\"מ ($\\pi\\approx3.14$). מה גובהו?",
    "options": [
      "$8$",
      "$4$",
      "$24$",
      "$2.67$"
    ],
    "correct_index": 0,
    "explanation": "$75.36=\\frac{1}{3}\\times3.14\\times9\\times h=9.42\\times h \\Rightarrow h=75.36\\div9.42=8$ ס\"מ."
  },
  {
    "id": "q-g6-conesphere-10",
    "topic_id": "g6-cone-sphere",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "חרוט וגליל בעלי אותו בסיס וגובה. נפח הגליל הוא $150$ סמ\"ק. מה נפח החרוט?",
    "options": [
      "$50$",
      "$100$",
      "$450$",
      "$75$"
    ],
    "correct_index": 0,
    "explanation": "נפח החרוט הוא תמיד שליש מנפח הגליל המתאים: $150\\div3=50$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-11",
    "topic_id": "g6-cone-sphere",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כדור שקוטרו $10$ ס\"מ ($\\pi\\approx3.14$). מה נפחו (בקירוב)?",
    "options": [
      "$523.33$",
      "$1{,}046.67$",
      "$261.67$",
      "$130.83$"
    ],
    "correct_index": 0,
    "explanation": "קוטר $10$ ס\"מ אומר רדיוס $5$ ס\"מ; נפח $=\\frac{4}{3}\\times3.14\\times125=523.33$ סמ\"ק (בקירוב)."
  },
  {
    "id": "q-g6-conesphere-12",
    "topic_id": "g6-cone-sphere",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "שני כדורים: לכדור $A$ רדיוס כפול מזה של כדור $B$. מה היחס בין נפחיהם?",
    "options": [
      "$8:1$",
      "$2:1$",
      "$4:1$",
      "$6:1$"
    ],
    "correct_index": 0,
    "explanation": "נפח כדור פרופורציוני ל-$r^3$; אם הרדיוס כפול, הנפח גדל פי $2^3=8$."
  },
  {
    "id": "q-g6-conesphere-13",
    "topic_id": "g6-cone-sphere",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "נפח כדור הוא כ-$33.49$ סמ\"ק ($\\pi\\approx3.14$). מה בערך רדיוסו? (רמז: $r^3\\approx8$)",
    "options": [
      "$2$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$r^3=\\frac{33.49\\times3}{4\\times3.14}\\approx8$, ולכן $r\\approx2$ ס\"מ (כי $2^3=8$)."
  },
  {
    "id": "q-g6-conesphere-14",
    "topic_id": "g6-cone-sphere",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "חרוט שגובהו שווה לרדיוס בסיסו ($h=r$), ורדיוסו $6$ ס\"מ ($\\pi\\approx3.14$). מה נפחו?",
    "options": [
      "$226.08$",
      "$678.24$",
      "$113.04$",
      "$75.36$"
    ],
    "correct_index": 0,
    "explanation": "$h=r=6$ ס\"מ; נפח $=\\frac{1}{3}\\times3.14\\times36\\times6=226.08$ סמ\"ק."
  },
  {
    "id": "q-g6-conesphere-15",
    "topic_id": "g6-cone-sphere",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "משווים נפח כדור לנפח גליל שרדיוסו וגובהו שווים לרדיוס הכדור (כלומר $h=r$). איזה גוף גדול יותר בנפחו?",
    "options": [
      "הכדור גדול יותר",
      "הגליל גדול יותר",
      "הם שווים",
      "תלוי ברדיוס"
    ],
    "correct_index": 0,
    "explanation": "נפח הכדור $=\\frac{4}{3}\\pi r^3$, ונפח הגליל (כש-$h=r$) הוא $\\pi r^3$; מכיוון ש-$\\frac{4}{3}>1$, הכדור גדול יותר."
  },
  {
    "id": "q-g6-platonic-1",
    "topic_id": "g6-platonic-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה גופים משוכללים (אפלטוניים) קיימים בסך הכול?",
    "options": [
      "$5$",
      "$4$",
      "$6$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "יש בדיוק $5$ גופים משוכללים."
  },
  {
    "id": "q-g6-platonic-2",
    "topic_id": "g6-platonic-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה פאות יש לטטרהדרון?",
    "options": [
      "$4$",
      "$6$",
      "$8$",
      "$3$"
    ],
    "correct_index": 0,
    "explanation": "לטטרהדרון יש $4$ פאות משולשות."
  },
  {
    "id": "q-g6-platonic-3",
    "topic_id": "g6-platonic-solids",
    "difficulty": 1,
    "type": "mcq",
    "question_text": "כמה פאות יש לקובייה?",
    "options": [
      "$6$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "לקובייה יש $6$ פאות מרובעות."
  },
  {
    "id": "q-g6-platonic-4",
    "topic_id": "g6-platonic-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה פאות יש לאוקטהדרון?",
    "options": [
      "$8$",
      "$6$",
      "$4$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "לאוקטהדרון יש $8$ פאות משולשות."
  },
  {
    "id": "q-g6-platonic-5",
    "topic_id": "g6-platonic-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "מאילו מצולעים בנויות הפאות של דודקהדרון?",
    "options": [
      "מחומשים משוכללים",
      "משולשים שווי-צלעות",
      "ריבועים",
      "משושים"
    ],
    "correct_index": 0,
    "explanation": "פאות הדודקהדרון הן $12$ מחומשים משוכללים."
  },
  {
    "id": "q-g6-platonic-6",
    "topic_id": "g6-platonic-solids",
    "difficulty": 2,
    "type": "mcq",
    "question_text": "כמה פאות יש לאיקוסהדרון?",
    "options": [
      "$20$",
      "$12$",
      "$8$",
      "$6$"
    ],
    "correct_index": 0,
    "explanation": "לאיקוסהדרון יש $20$ פאות משולשות."
  },
  {
    "id": "q-g6-platonic-7",
    "topic_id": "g6-platonic-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "מה משותף לכל הפאות בגוף משוכלל?",
    "options": [
      "כולן מצולעים משוכללים זהים",
      "כולן מרובעות",
      "כולן משולשות",
      "כולן בגדלים שונים"
    ],
    "correct_index": 0,
    "explanation": "בגוף משוכלל כל הפאות הן מצולעים משוכללים זהים לגמרי."
  },
  {
    "id": "q-g6-platonic-8",
    "topic_id": "g6-platonic-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לקובייה יש $8$ קודקודים ו-$12$ מקצועות. לפי נוסחת אוילר ($V-E+F=2$), כמה פאות יש לה?",
    "options": [
      "$6$",
      "$8$",
      "$4$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "$8-12+F=2 \\Rightarrow F=2-8+12=6$."
  },
  {
    "id": "q-g6-platonic-9",
    "topic_id": "g6-platonic-solids",
    "difficulty": 3,
    "type": "mcq",
    "question_text": "לטטרהדרון יש $4$ קודקודים ו-$4$ פאות. כמה מקצועות יש לו, לפי נוסחת אוילר?",
    "options": [
      "$6$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "correct_index": 0,
    "explanation": "$4-E+4=2 \\Rightarrow E=4+4-2=6$."
  },
  {
    "id": "q-g6-platonic-10",
    "topic_id": "g6-platonic-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "לאוקטהדרון יש $6$ קודקודים ו-$8$ פאות. כמה מקצועות יש לו, לפי נוסחת אוילר?",
    "options": [
      "$12$",
      "$8$",
      "$6$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "$6-E+8=2 \\Rightarrow E=6+8-2=12$."
  },
  {
    "id": "q-g6-platonic-11",
    "topic_id": "g6-platonic-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "מדוע לא ניתן לבנות גוף משוכלל עם פאות משושות ($6$ צלעות)?",
    "options": [
      "כי הזווית הפנימית שלהן ($120°$) גדולה מדי — כבר $3$ פאות סביב קודקוד יוצרות משטח שטוח ($360°$), בלי אפשרות ל\"קפל\" תלת-ממדי",
      "כי משושים אסורים בגאומטריה",
      "כי אין להם זוויות שוות",
      "אין שום סיבה — אפשר לבנות כזה"
    ],
    "correct_index": 0,
    "explanation": "כדי ליצור קודקוד תלת-ממדי צריך שסכום הזוויות סביבו יהיה פחות מ-$360°$; ב-$3$ משושים ($120°$ כל אחד) הסכום הוא כבר בדיוק $360°$ — משטח שטוח, לא גוף."
  },
  {
    "id": "q-g6-platonic-12",
    "topic_id": "g6-platonic-solids",
    "difficulty": 4,
    "type": "mcq",
    "question_text": "כמה קודקודים יש לדודקהדרון (עם $12$ פאות מחומשות ו-$30$ מקצועות), לפי נוסחת אוילר?",
    "options": [
      "$20$",
      "$12$",
      "$30$",
      "$14$"
    ],
    "correct_index": 0,
    "explanation": "$V-30+12=2 \\Rightarrow V=2+30-12=20$."
  },
  {
    "id": "q-g6-platonic-13",
    "topic_id": "g6-platonic-solids",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "כמה קודקודים יש לאיקוסהדרון (עם $20$ פאות משולשות ו-$30$ מקצועות), לפי נוסחת אוילר?",
    "options": [
      "$12$",
      "$20$",
      "$30$",
      "$8$"
    ],
    "correct_index": 0,
    "explanation": "$V-30+20=2 \\Rightarrow V=2+30-20=12$."
  },
  {
    "id": "q-g6-platonic-14",
    "topic_id": "g6-platonic-solids",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "לקובייה יש $8$ קודקודים ו-$6$ פאות; לאוקטהדרון יש $6$ קודקודים ו-$8$ פאות. איך אפשר לתאר את הקשר בין שני הגופים האלה?",
    "options": [
      "הקודקודים והפאות \"מתחלפים\" ביניהם (הם גופים כפולים זה לזה)",
      "הם אותו גוף בדיוק",
      "אין שום קשר ביניהם",
      "אחד מהם אינו גוף משוכלל"
    ],
    "correct_index": 0,
    "explanation": "קובייה ואוקטהדרון הם \"גופים כפולים\" (דואליים) — מספר הקודקודים של האחד שווה למספר הפאות של השני, ולהפך."
  },
  {
    "id": "q-g6-platonic-15",
    "topic_id": "g6-platonic-solids",
    "difficulty": 5,
    "type": "mcq",
    "question_text": "מדוע יש בדיוק $5$ גופים משוכללים ולא יותר?",
    "options": [
      "כי רק שילובים מסוימים של מספר צלעות בפאה ומספר פאות בקודקוד נותנים סכום זוויות קטן מ-$360°$ סביב כל קודקוד",
      "כי אף אחד לא גילה יותר מ-$5$",
      "כי המספר $5$ הוא קסום במתמטיקה",
      "יש למעשה אינסוף גופים משוכללים"
    ],
    "correct_index": 0,
    "explanation": "כדי ליצור קודקוד תלת-ממדי, סכום הזוויות סביבו (לפחות $3$ פאות) חייב להיות קטן מ-$360°$ — ורק חמישה שילובים של מצולע משוכלל ומספר פאות בקודקוד מקיימים את התנאי הזה."
  }
]
export const ELEMENTARY_QUESTIONS = [...BASE_QUESTIONS, ...G5_ADDITIONS, ...G5_JOURNEY_QUESTIONS];

export function getElementaryQuestionsForTopic(topicId) {
  return ELEMENTARY_QUESTIONS.filter((q) => q.topic_id === topicId);
}
