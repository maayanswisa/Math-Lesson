/**
 * הוכחות צעד אחר צעד. כל שורה: טענה (s), נימוק (r), ואילו שורות חייבות לבוא לפניה (after).
 */
const m = String.raw;
const C = { line: '#0d6e6e', ink: '#1a2b3c', hot: '#c45c48' };

/** ציור: p — נקודות; seg — קטעים ("AB"); hot — קטעים מודגשים; txt — [x, y, טקסט]. */
function fig(p, seg, { hot = [], txt = [], right = [] } = {}) {
  const v = Object.values(p);
  const cx = v.reduce((a, q) => a + q[0], 0) / v.length;
  const cy = v.reduce((a, q) => a + q[1], 0) / v.length;
  const ln = (s, c, w) => { const [a, b] = [p[s[0]], p[s[1]]]; return `<line x1='${a[0]}' y1='${a[1]}' x2='${b[0]}' y2='${b[1]}' stroke='${c}' stroke-width='${w}' stroke-linecap='round'/>`; };
  const lab = Object.entries(p).map(([k, [x, y, dx, dy]]) => {
    const d = Math.hypot(x - cx, y - cy) || 1;
    return `<text x='${x + (dx ?? ((x - cx) / d) * 15)}' y='${y + (dy ?? ((y - cy) / d) * 15) + 5}' font-size='15' font-weight='700' text-anchor='middle' fill='${C.ink}'>${k}</text>`;
  });
  return `<div class='diagram-box'><svg viewBox='0 0 300 190' width='300' xmlns='http://www.w3.org/2000/svg' style='direction:ltr'>${seg.map((s) => ln(s, C.line, 2.5)).join('')}${hot.map((s) => ln(s, C.hot, 3)).join('')}${right.map(([x, y, a, b]) => `<path d='M${x},${y} h${a} v${b}' fill='none' stroke='${C.hot}' stroke-width='2'/>`).join('')}${lab.join('')}${txt.map(([x, y, t]) => `<text x='${x}' y='${y}' font-size='14' font-weight='700' text-anchor='middle' fill='${C.hot}'>${t}</text>`).join('')}</svg></div>`;
}

const GIVEN = 'נתון';
const SHARED = 'צלע משותפת';
const PARTS = 'חלקים מתאימים במשולשים חופפים';
const SSS = 'משפט חפיפה צ.צ.צ';
const SAS = 'משפט חפיפה צ.ז.צ';
const ASA = 'משפט חפיפה ז.צ.ז';
const VERT = 'זוויות קודקודיות שוות';
const ADJ = m`זוויות צמודות: סכומן $180°$`;
const ALT = 'זוויות מתחלפות בין ישרים מקבילים שוות';
const CORR = 'זוויות מתאימות בין ישרים מקבילים שוות';
const BASE = 'במשולש שווה-שוקיים זוויות הבסיס שוות';
const SUM = m`סכום הזוויות במשולש הוא $180°$`;
const AA = 'משפט דמיון ז.ז';
const RATIO = 'במשולשים דומים היחס בין צלעות מתאימות שווה';
export const REASONS = [GIVEN, SHARED, PARTS, SSS, SAS, ASA, VERT, ADJ, ALT, CORR, BASE, SUM, AA, RATIO];

const P = (topicId, title, given, prove, svg, lines, idea) => ({ topicId, title, given, prove, svg, idea, lines: lines.map(([s, r, after = []]) => ({ s, r, after })) });

const LIST = [
  P('g8-congruence', 'שני משולשים עם צלע משותפת', [m`$AB=CB$`, m`$AD=CD$`], m`$\angle A=\angle C$`,
    fig({ A: [55, 95], B: [150, 25], C: [245, 95], D: [150, 170] }, ['AB', 'BC', 'CD', 'DA'], { hot: ['BD'] }),
    [[m`$AB=CB$`, GIVEN], [m`$AD=CD$`, GIVEN], [m`$BD=BD$`, SHARED], [m`$\triangle ABD\cong\triangle CBD$`, SSS, [0, 1, 2]], [m`$\angle A=\angle C$`, PARTS, [3]]],
    'מחפשים שלושה שוויונות. שניים נתונים, והשלישי מסתתר בציור.'),
  P('g8-congruence', 'קטעים שחוצים זה את זה', [m`$AO=CO$`, m`$BO=DO$`], m`$AB=CD$`,
    fig({ A: [55, 40], B: [90, 165], C: [245, 150], D: [210, 25], O: [150, 95, 0, -16] }, ['AB', 'CD', 'AC', 'BD'], { hot: ['AB', 'CD'] }),
    [[m`$AO=CO$`, GIVEN], [m`$BO=DO$`, GIVEN], [m`$\angle AOB=\angle COD$`, VERT], [m`$\triangle AOB\cong\triangle COD$`, SAS, [0, 1, 2]], [m`$AB=CD$`, PARTS, [3]]],
    'שתי צלעות נתונות. איזו זווית נמצאת ביניהן?'),
  P('g8-congruence', 'חוצה זווית שהוא גם גובה', [m`$AD$ חוצה את $\angle A$`, m`$AD\perp BC$`], m`$BD=CD$`,
    fig({ A: [150, 25], B: [60, 160], C: [240, 160], D: [150, 160, 0, 16] }, ['AB', 'AC', 'BC'], { hot: ['AD'], right: [[150, 148, 12, 12]] }),
    [[m`$\angle BAD=\angle CAD$`, m`$AD$ חוצה זווית`], [m`$AD=AD$`, SHARED], [m`$\angle ADB=\angle ADC=90°$`, m`$AD$ מאונך ל-$BC$`], [m`$\triangle ABD\cong\triangle ACD$`, ASA, [0, 1, 2]], [m`$BD=CD$`, PARTS, [3]]],
    'הצלע המשותפת נמצאת בדיוק בין שתי זוויות שוות.'),
  P('g8-congruence', 'אמצע צלע במלבן', [m`$ABCD$ מלבן`, m`$E$ אמצע $AB$`], m`$DE=CE$`,
    fig({ A: [55, 35], B: [245, 35], C: [245, 155], D: [55, 155], E: [150, 35, 0, -14] }, ['AB', 'BC', 'CD', 'DA'], { hot: ['DE', 'CE'] }),
    [[m`$AE=BE$`, m`$E$ אמצע $AB$`], [m`$\angle A=\angle B=90°$`, 'כל זוויות המלבן ישרות'], [m`$AD=BC$`, 'צלעות נגדיות במלבן שוות'], [m`$\triangle ADE\cong\triangle BCE$`, SAS, [0, 1, 2]], [m`$DE=CE$`, PARTS, [3]]],
    'מה אנחנו יודעים על מלבן, גם אם לא כתבו את זה?'),
  P('g8-triangle-median-isosceles', 'זוויות הבסיס שוות', [m`$AB=AC$`, m`$AD$ חוצה את $\angle A$`], m`$\angle B=\angle C$`,
    fig({ A: [150, 25], B: [75, 160], C: [225, 160], D: [150, 160, 0, 16] }, ['AB', 'AC', 'BC'], { hot: ['AD'] }),
    [[m`$AB=AC$`, GIVEN], [m`$\angle BAD=\angle CAD$`, m`$AD$ חוצה זווית`], [m`$AD=AD$`, SHARED], [m`$\triangle ABD\cong\triangle ACD$`, SAS, [0, 1, 2]], [m`$\angle B=\angle C$`, PARTS, [3]]],
    'כך מוכיחים את המשפט עצמו, ולכן אסור להשתמש בו כנימוק.'),
  P('g8-triangle-median-isosceles', 'התיכון לבסיס הוא גם גובה', [m`$AB=AC$`, m`$AM$ תיכון ל-$BC$`], m`$\angle AMB=90°$`,
    fig({ A: [150, 25], B: [75, 160], C: [225, 160], M: [150, 160, 0, 16] }, ['AB', 'AC', 'BC'], { hot: ['AM'] }),
    [[m`$AB=AC$`, GIVEN], [m`$BM=CM$`, m`$AM$ תיכון`], [m`$AM=AM$`, SHARED], [m`$\triangle ABM\cong\triangle ACM$`, SSS, [0, 1, 2]], [m`$\angle AMB=\angle AMC$`, PARTS, [3]], [m`$\angle AMB+\angle AMC=180°$`, ADJ], [m`$\angle AMB=90°$`, m`שתי זוויות שוות שסכומן $180°$`, [4, 5]]],
    m`קודם מראים ששתי הזוויות ליד $M$ שוות. אחר כך נזכרים מה הסכום שלהן.`),
  P('g8-triangle-median-isosceles', 'התיכונים לשוקיים שווים', [m`$AB=AC$`, m`$E$ אמצע $AB$, ו-$D$ אמצע $AC$`], m`$CE=BD$`,
    fig({ A: [150, 22], B: [60, 165], C: [240, 165], E: [105, 93.5, -14, -4], D: [195, 93.5, 14, -4] }, ['AB', 'AC', 'BC'], { hot: ['CE', 'BD'] }),
    [[m`$BE=CD$`, 'חצאים של צלעות שוות'], [m`$\angle EBC=\angle DCB$`, BASE], [m`$BC=BC$`, SHARED], [m`$\triangle EBC\cong\triangle DCB$`, SAS, [0, 1, 2]], [m`$CE=BD$`, PARTS, [3]]],
    m`המשולשים $EBC$ ו-$DCB$ עולים זה על זה. ציירו אותם בנפרד.`),
  P('g8-similarity', 'קטע מקביל לצלע', [m`$DE\parallel BC$`], m`$\frac{AD}{AB}=\frac{DE}{BC}$`,
    fig({ A: [130, 22], B: [45, 165], C: [250, 165], D: [87.5, 93.5, -14, -2], E: [190, 93.5, 14, -2] }, ['AB', 'AC', 'BC'], { hot: ['DE'] }),
    [[m`$\angle DAE=\angle BAC$`, 'זווית משותפת'], [m`$\angle ADE=\angle ABC$`, CORR], [m`$\triangle ADE\sim\triangle ABC$`, AA, [0, 1]], [m`$\frac{AD}{AB}=\frac{DE}{BC}$`, RATIO, [2]]],
    'לדמיון מספיקות שתי זוויות. אחת משותפת, ואחת נובעת מההקבלה.'),
  P('g8-similarity', 'הגובה ליתר', [m`$\angle ACB=90°$`, m`$CD\perp AB$`], m`$\triangle ACD\sim\triangle ABC$`,
    fig({ A: [35, 155], B: [260, 155], C: [116, 47], D: [116, 155, 0, 16] }, ['AB', 'BC', 'CA'], { hot: ['CD'], right: [[116, 143, 12, 12]] }),
    [[m`$\angle CAD=\angle BAC$`, 'זווית משותפת'], [m`$\angle ACB=90°$`, GIVEN], [m`$\angle ADC=90°$`, m`$CD$ מאונך ל-$AB$`], [m`$\angle ADC=\angle ACB$`, m`שתיהן $90°$`, [1, 2]], [m`$\triangle ACD\sim\triangle ABC$`, AA, [0, 3]]],
    'בכל אחד מהמשולשים יש זווית ישרה. ומה עוד משותף להם?'),
  P('g8-parallel-angles', m`למה במשולש יש $180°$?`, [m`הישר דרך $A$ מקביל ל-$BC$`], m`$\angle A+\angle B+\angle C=180°$`,
    fig({ A: [140, 45, 0, -16], B: [55, 160], C: [250, 160], P: [35, 45, 0, -14], Q: [270, 45, 0, -14] }, ['AB', 'AC', 'BC'], { hot: ['PQ'], txt: [[112, 62, '1'], [172, 62, '2']] }),
    [[m`$\angle1=\angle B$`, ALT], [m`$\angle2=\angle C$`, ALT], [m`$\angle1+\angle A+\angle2=180°$`, 'יחד הן זווית שטוחה'], [m`$\angle A+\angle B+\angle C=180°$`, 'מציבים את הזוויות השוות', [0, 1, 2]]],
    m`שלוש הזוויות ליד $A$ יוצרות יחד קו ישר.`),
  P('g8-exterior-angle', 'משפט הזווית החיצונית', [m`$\angle ACD$ חיצונית למשולש $ABC$`], m`$\angle ACD=\angle A+\angle B$`,
    fig({ A: [105, 30], B: [35, 155], C: [190, 155, 0, 16], D: [275, 155, 0, 16] }, ['AB', 'AC', 'BC'], { hot: ['CD'] }),
    [[m`$\angle A+\angle B+\angle ACB=180°$`, SUM], [m`$\angle ACD+\angle ACB=180°$`, ADJ], [m`$\angle ACD=\angle A+\angle B$`, m`לשניהם חסרה $\angle ACB$ כדי להשלים ל-$180°$`, [0, 1]]],
    m`$\angle ACB$ מופיעה בשני סכומים של $180°$.`),
];

export const PROOFS = LIST.map((p, i) => ({ ...p, id: `proof-${i + 1}` }));
export const proofsFor = (topicId) => PROOFS.filter((p) => p.topicId === topicId);
