/** ההנפשות של מסלול כיתה ה'. */
import { C, clamp, Dot, lerp, Ln, rad, stagger, T, useAnim, useEntry, useP, Wedge } from './anim';
import { Center, Frequency } from './scenes';

const m = String.raw;
const seq = (n) => Array.from({ length: n }, (_, i) => i);
/** שבר עומד. */
function Fr({ x, y, n, d, c = C.ink, size = 17, o = 1 }) {
  if (o <= 0.01) return null;
  return <g opacity={o}><T x={x} y={y - 5} size={size} c={c} math>{n}</T><line x1={x - size * 0.62} x2={x + size * 0.62} y1={y} y2={y} stroke={c} strokeWidth="2" /><T x={x} y={y + size - 1} size={size} c={c} math>{d}</T></g>;
}
/** רצועת שבר ברוחב w: d חלקים, n צבועים. */
function Bar({ x, y, w = 240, h = 34, n, d, c = C.teal, o = 1, cuts = 0, cutO = 0 }) {
  if (o <= 0.01) return null;
  return <g opacity={o}>{seq(d).map((i) => <rect key={i} x={x + (i * w) / d} y={y} width={w / d} height={h} fill={i < n ? c : '#fff'} stroke={C.ink} strokeWidth="1.8" />)}{cuts > 0 && cutO > 0.01 && seq(cuts - 1).map((i) => <line key={`c${i}`} x1={x + ((i + 1) * w) / cuts} x2={x + ((i + 1) * w) / cuts} y1={y} y2={lerp(y, y + h, cutO)} stroke={C.ink} strokeWidth="1.2" strokeDasharray="4 3" />)}</g>;
}

function Numbers({ s }) {
  const val = useAnim(s === 1 ? 1 : 0), sh = useP(s, 2, 1700), zero = useP(s, 3);
  const cols = ['מאות אלפים', 'עשרות אלפים', 'אלפים', 'מאות', 'עשרות', 'יחידות'], X = (i) => 38 + i * 57;
  const dg = [[2, 4, '4,000', C.teal], [3, 5, '500', C.sky], [4, 2, '20', C.violet], [5, 7, '7', C.coral]];
  return (
    <g>
      {cols.map((t, i) => <g key={t}><rect x={X(i) - 27} y={40} width={54} height={92} rx={6} fill={i % 2 ? '#fff' : '#eef3f6'} stroke={C.grid} />{t.split(' ').map((w, k) => <T key={w} x={X(i)} y={(t.includes(' ') ? 18 : 28) + k * 13} size={11}>{w}</T>)}</g>)}
      {dg.map(([i, d, v, c]) => <g key={i}><T x={lerp(X(i), X(i - 1), sh)} y={100} size={38} c={c} math>{d}</T><T x={X(i)} y={154} size={14} c={c} o={val} math>{v}</T></g>)}
      <T x={X(5)} y={100} size={38} c={C.ink} o={zero} math>0</T>
      <T x={180} y={188} size={20} math o={1 - sh}>4,527</T><T x={180} y={188} size={20} math o={zero}>4,527 × 10 = 45,270</T>
    </g>
  );
}

function Order({ s }) {
  const L = [['20 + 3 × (8 − 2)', C.coral, 'סוגריים'], ['20 + 3 × 6', C.sun, 'כפל'], ['20 + 18', C.grass, 'חיבור'], ['38', C.teal, '']];
  return (
    <g>
      <rect x={24} y={26} width={44} height={128} rx={14} fill={C.ink} />
      {[C.coral, C.sun, C.grass].map((c, i) => <circle key={c} cx={46} cy={50 + i * 40} r={15} fill={c} opacity={s === i + 1 ? 1 : 0.25} />)}
      {L.map(([t], i) => <Row key={t} t={t} i={i} s={s} />)}
      <T x={46} y={180} size={14} o={s > 0 && s < 4 ? 1 : 0}>{s > 0 && s < 4 ? L[s - 1][2] : ''}</T>
    </g>
  );
}
function Row({ t, i, s }) {
  const o = useP(s, i, 700);
  return <T x={214} y={54 + i * 42} size={i === 3 ? 30 : 24} math o={o * (i < s ? 0.45 : 1)} c={i === 3 ? C.teal : C.ink}>{`${i ? '= ' : ''}${t}`}</T>;
}

function Models({ s }) {
  const bar = useP(s, 1, 1400), line = useP(s, 2), over = useP(s, 3), N = 5;
  const X = (q) => 40 + q * 56;
  return (
    <g>
      {seq(4).map((i) => <Wedge key={i} x={62} y={62} r={42} a0={i * 90} a1={i * 90 + 89.9} c={i < 3 ? C.teal : C.slate} o={i < 3 ? 0.85 : 0.12} />)}
      <Fr x={132} y={62} n={3} d={4} size={20} />
      {seq(4).map((i) => <rect key={i} x={172 + i * 42} y={44} width={42} height={36} fill={i < 3 ? C.teal : '#fff'} stroke={C.ink} strokeWidth="1.8" opacity={clamp(bar * 4 - i)} />)}
      <Ln x1={30} y1={150} x2={336} y2={150} p={line} />
      {seq(N + 1).map((q) => <g key={q} opacity={clamp(line * 6 - q)}><line x1={X(q)} x2={X(q)} y1={q % 4 ? 143 : 138} y2={q % 4 ? 157 : 162} stroke={C.ink} strokeWidth={q % 4 ? 1.5 : 3} />{q % 4 === 0 && <T x={X(q)} y={182} math>{q / 4}</T>}</g>)}
      <Dot x={X(3)} y={150} r={8} c={C.teal} o={line} /><Fr x={X(3)} y={112} n={3} d={4} c={C.teal} o={line} />
      <Dot x={X(5)} y={150} r={8} o={over} /><Fr x={X(5)} y={112} n={5} d={4} c={C.coral} o={over} />
    </g>
  );
}

function PartOf({ s }) {
  const g = useP(s, 1, 1500), take = useP(s, 2), end = useP(s, 3);
  return (
    <g>
      {seq(12).map((i) => { const b = Math.floor(i / 3), k = i % 3; return <circle key={i} cx={lerp(48 + (i % 6) * 53, 52 + b * 85 + (k - 1) * 22, g)} cy={lerp(60 + Math.floor(i / 6) * 50, 92, g)} r={10} fill={b < 3 && take > 0.4 ? C.coral : C.sun} opacity={b === 3 ? 1 - take * 0.6 : 1} />; })}
      {seq(4).map((b) => <rect key={b} x={14 + b * 85} y={66} width={76} height={52} rx={12} fill="none" stroke={C.slate} strokeWidth="2" strokeDasharray="5 4" opacity={g} />)}
      <T x={180} y={30} size={17} o={1 - end} math>12</T>
      <T x={180} y={152} size={15} o={g * (1 - end)} math>12 ÷ 4 = 3</T>
      <T x={180} y={172} size={21} o={end} c={C.coral} math>3 × 3 = 9</T>
    </g>
  );
}

function Angles({ s }) {
  const d = useAnim([40, 90, 130, 180][s], 1800), a = rad(d);
  const names = ['חדה', 'ישרה', 'קהה', 'שטוחה'];
  return (
    <g>
      <Wedge x={180} y={160} r={46} a0={0} a1={Math.max(1, d)} c={[C.sky, C.grass, C.coral, C.violet][s]} />
      <Ln x1={180} y1={160} x2={320} y2={160} c={C.teal} w={5} /><Ln x1={180} y1={160} x2={180 + 130 * Math.cos(a)} y2={160 - 130 * Math.sin(a)} c={C.teal} w={5} />
      <rect x={180} y={144} width={16} height={16} fill="none" stroke={C.ink} strokeWidth="2" opacity={s === 1 && d > 89 && d < 91 ? 1 : 0} />
      <T x={60} y={46} size={26} math>{Math.round(d)}°</T><T x={60} y={76} size={18}>{names[s]}</T>
    </g>
  );
}

function Primes({ s }) {
  const w = useAnim(s === 0 ? 12 : s === 1 ? 6 : s === 2 ? 4 : 4, 100), k = Math.round(w), seven = useP(s, 3), fail = useP(s, 4);
  return (
    <g>
      <g opacity={1 - seven}>
        {seq(12).map((i) => <Mover key={i} x={180 + ((i % k) - (k - 1) / 2) * 27} y={100 + (Math.floor(i / k) - (12 / k - 1) / 2) * 27} />)}
        <T x={180} y={186} size={20} math>{`${12 / k} × ${k} = 12`}</T>
      </g>
      <g opacity={seven}>
        {seq(7).map((i) => <circle key={i} cx={lerp(180 + (i - 3) * 27, 180 + ((i % 4) - 1.5) * 27, fail)} cy={lerp(90, 76 + Math.floor(i / 4) * 27, fail)} r={10} fill={C.coral} />)}
        <circle cx={180 + 1.5 * 27} cy={103} r={10} fill="none" stroke={C.coral} strokeWidth="2" strokeDasharray="3 3" opacity={fail} />
        <T x={180} y={160} size={20} math o={1 - fail}>1 × 7 = 7</T><T x={180} y={160} size={17} o={fail}>תמיד חסר! 7 הוא ראשוני</T>
      </g>
    </g>
  );
}
function Mover({ x, y }) {
  return <circle cx={useAnim(x, 1300)} cy={useAnim(y, 1300)} r={10} fill={C.teal} />;
}

function Compare({ s }) {
  const cut = useP(s, 1), cnt = useP(s, 2);
  return (
    <g>
      <Bar x={84} y={42} n={2} d={3} c={C.sky} cuts={12} cutO={cut} /><Bar x={84} y={118} n={3} d={4} c={C.coral} cuts={12} cutO={cut} />
      <Fr x={46} y={59} n={2} d={3} c={C.sky} o={1 - cut} /><Fr x={46} y={135} n={3} d={4} c={C.coral} o={1 - cut} />
      <Fr x={46} y={59} n={8} d={12} c={C.sky} o={cut} /><Fr x={46} y={135} n={9} d={12} c={C.coral} o={cut} />
      <rect x={84 + 160} y={118} width={20} height={34} fill="none" stroke={C.ink} strokeWidth="4" opacity={cnt} />
      <T x={204} y={186} size={16} o={cnt}>שלושת הרבעים גדולים בחלק אחד</T>
    </g>
  );
}

function WordBars({ s }) {
  const a = useP(s, 1), tot = useP(s, 2), one = useP(s, 3), end = useP(s, 4);
  const B = ({ x, y, c, o }) => <g opacity={o}><rect x={x} y={y} width={62} height={34} rx={6} fill={c} /><T x={x + 31} y={y + 23} c="#fff" size={16} math o={one}>12</T></g>;
  return (
    <g>
      <T x={318} y={62} size={16}>יואב</T><T x={318} y={118} size={16}>נועה</T>
      <B x={220} y={40} c={C.sky} o={1} />{seq(3).map((i) => <B key={i} x={220 - i * 66} y={96} c={C.coral} o={clamp(a * 3 - i)} />)}
      <T x={56} y={66} size={15} o={tot}>ביחד 48</T><T x={56} y={88} size={13} o={tot}>4 חלקים שווים</T>
      <T x={180} y={164} size={17} math o={one}>48 ÷ 4 = 12</T><T x={180} y={196} size={18} math c={C.coral} o={end}>3 × 12 = 36</T>
    </g>
  );
}

function Expand({ s }) {
  const a = useP(s, 1), b = useP(s, 2), end = useP(s, 3);
  return (
    <g>
      <Bar x={60} y={60} n={1} d={3} h={50} cuts={6} cutO={a} /><Bar x={60} y={60} n={1} d={3} h={50} o={b > 0.01 ? 1 : 0} cuts={12} cutO={b} />
      <Fr x={90} y={150} n={1} d={3} /><T x={128} y={157} size={18} o={a} math>=</T><Fr x={164} y={150} n={2} d={6} o={a} c={C.sky} /><T x={202} y={157} size={18} o={b} math>=</T><Fr x={240} y={150} n={4} d={12} o={b} c={C.coral} />
      <T x={180} y={36} size={15} o={end}>האורך הצבוע לא השתנה</T>
      <T x={180} y={204} size={14} o={end}>כופלים את המונה והמכנה באותו מספר</T>
    </g>
  );
}

function AddFr({ s }) {
  const cut = useP(s, 1), join = useP(s, 2, 1700), end = useP(s, 3);
  return (
    <g>
      <Bar x={84} y={26} n={1} d={2} h={30} c={C.sky} cuts={6} cutO={cut} /><Bar x={84} y={76} n={1} d={3} h={30} c={C.coral} cuts={6} cutO={cut} />
      <Fr x={46} y={41} n={1} d={2} size={15} c={C.sky} o={1 - cut} /><Fr x={46} y={91} n={1} d={3} size={15} c={C.coral} o={1 - cut} />
      <Fr x={46} y={41} n={3} d={6} size={15} c={C.sky} o={cut} /><Fr x={46} y={91} n={2} d={6} size={15} c={C.coral} o={cut} />
      <Bar x={84} y={140} n={0} d={6} h={34} o={join} />
      {seq(5).map((i) => { const blue = i < 3, t = stagger(join, i, 5, 0.5); return <rect key={i} x={lerp(84 + (blue ? i : i - 3) * 40, 84 + i * 40, t)} y={lerp(blue ? 26 : 76, 140, t)} width={40} height={lerp(30, 34, t)} fill={blue ? C.sky : C.coral} stroke={C.ink} strokeWidth="1.8" opacity={join > 0.01 ? 1 : 0} />; })}
      <Fr x={46} y={157} n={5} d={6} size={18} o={end} c={C.teal} />
      <T x={204} y={202} size={16} math o={end}>3 + 2 = 5</T>
    </g>
  );
}

function Quads({ s }) {
  // מקבילית → מלבן → ריבוע → מעוין
  const sh = useAnim([50, 0, 0, 34][s], 1700), w = useAnim([150, 150, 100, 100][s], 1700), h = useAnim([94, 94, 100, 94][s], 1700);
  const x = 180 - w / 2 - sh / 2, y = 150, P = [[x, y], [x + w, y], [x + w + sh, y - h], [x + sh, y - h]];
  const eq = s >= 2, ra = s === 1 || s === 2;
  return (
    <g>
      <polygon points={P.map((p) => p.join(',')).join(' ')} fill={C.teal} opacity="0.2" /><polygon points={P.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.teal} strokeWidth="4" />
      {ra && Math.abs(sh) < 1 && <path d={`M${x + 14},${y} v-14 h-14 M${x + w - 14},${y} v-14 h14 M${x + 14},${y - h} v14 h-14 M${x + w - 14},${y - h} v14 h14`} fill="none" stroke={C.coral} strokeWidth="2" />}
      {eq && P.map((p, i) => { const q = P[(i + 1) % 4], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / l, ny = (p[0] - q[0]) / l; return <line key={i} x1={mx - nx * 7} y1={my - ny * 7} x2={mx + nx * 7} y2={my + ny * 7} stroke={C.violet} strokeWidth="3.5" />; })}
      <T x={180} y={190} size={22}>{['מקבילית', 'מלבן', 'ריבוע', 'מעוין'][s]}</T>
    </g>
  );
}

function MulWhole({ s }) {
  const show = useP(s, 1, 1600), join = useP(s, 2, 2200), end = useP(s, 3);
  return (
    <g>
      {seq(4).map((i) => <Bar key={i} x={20 + i * 84} y={24} w={70} h={24} n={join > 0.02 ? 0 : 2} d={5} c={C.coral} o={i === 0 ? 1 : clamp(show * 3 - i + 1)} />)}
      <Bar x={60} y={92} w={240} h={28} n={0} d={5} o={join} /><Bar x={60} y={126} w={240} h={28} n={0} d={5} o={join} />
      {join > 0.02 && seq(8).map((i) => { const t = stagger(join, i, 8, 0.6), b = Math.floor(i / 2); return <rect key={i} x={lerp(20 + b * 84 + (i % 2) * 14, 60 + (i % 5) * 48, t)} y={lerp(24, i < 5 ? 92 : 126, t)} width={lerp(14, 48, t)} height={lerp(24, 28, t)} fill={C.coral} stroke={C.ink} strokeWidth="1.5" />; })}
      <T x={92} y={194} size={18} math>{s === 0 ? '' : '4 ×'}</T><Fr x={s === 0 ? 180 : 128} y={188} n={2} d={5} /><T x={164} y={194} size={18} math o={end}>=</T><Fr x={196} y={188} n={8} d={5} c={C.coral} o={end} /><T x={230} y={194} size={18} math o={end}>= 1</T><Fr x={264} y={188} n={3} d={5} c={C.coral} o={end} />
    </g>
  );
}

function LongDiv({ s }) {
  const o = [useP(s, 1), useP(s, 2), useP(s, 3), useP(s, 4)], M = ({ x, y, t, op, c }) => <T x={x} y={y} size={24} math o={op} c={c}>{t}</T>;
  return (
    <g>
      <M x={66} y={76} t="12" op={1} /><path d="M92,50 V84 M92,50 H196" stroke={C.ink} strokeWidth="2.5" fill="none" />
      <M x={114} y={76} t="2" op={1} /><M x={140} y={76} t="7" op={1} /><M x={166} y={76} t="6" op={1} />
      <rect x={102} y={54} width={50} height={28} rx={6} fill={C.sun} opacity={0.35 * o[0] * (1 - o[2])} />
      <M x={140} y={40} t="2" op={o[0]} c={C.coral} /><M x={114} y={104} t="2" op={o[1]} c={C.sky} /><M x={140} y={104} t="4" op={o[1]} c={C.sky} /><Ln x1={104} y1={112} x2={154} y2={112} p={o[1]} w={2} /><M x={140} y={134} t="3" op={o[1]} />
      <M x={166} y={lerp(76, 134, o[2])} t="6" op={o[2]} c={C.violet} /><M x={166} y={40} t="3" op={o[3]} c={C.coral} /><M x={140} y={162} t="3" op={o[3]} c={C.sky} /><M x={166} y={162} t="6" op={o[3]} c={C.sky} /><Ln x1={134} y1={170} x2={180} y2={170} p={o[3]} w={2} /><M x={166} y={194} t="0" op={o[3]} />
      <T x={276} y={60} size={15} o={o[0] * (1 - o[1])} math>27 ÷ 12 → 2</T><T x={276} y={60} size={15} o={o[1] * (1 - o[2])} math>2 × 12 = 24</T><T x={276} y={60} size={15} o={o[2] * (1 - o[3])}>מורידים את ה-6</T><T x={276} y={60} size={15} o={o[3]} math>3 × 12 = 36</T><T x={276} y={104} size={20} o={o[3]} c={C.coral} math>= 23</T>
    </g>
  );
}

function Decimals({ s }) {
  const t = useP(s, 1), h = useP(s, 2), a = useP(s, 3), z = 15, x0 = 26, y0 = 30;
  return (
    <g>
      <rect x={x0} y={y0} width={150} height={150} fill={s === 0 ? C.teal : '#fff'} opacity={s === 0 ? 0.8 : 1} stroke={C.ink} strokeWidth="2.5" />
      <rect x={x0} y={y0} width={45 * t} height={150} fill={C.sky} opacity="0.75" />{seq(7).map((i) => <rect key={i} x={x0 + 45} y={y0 + i * z} width={z} height={z} fill={C.coral} opacity={clamp(h * 7 - i) * 0.85} />)}
      {seq(9).map((i) => <Ln key={i} x1={x0 + (i + 1) * z} y1={y0} x2={x0 + (i + 1) * z} y2={y0 + 150} p={t} w={1} />)}{seq(9).map((i) => <Ln key={i} x1={x0} y1={y0 + (i + 1) * z} x2={x0 + 150} y2={y0 + (i + 1) * z} p={h} w={1} />)}
      <T x={266} y={50} size={18} o={1 - t}>שלם אחד = 1</T><T x={266} y={50} size={16} c={C.sky} o={t}>3 עשיריות = 0.3</T><T x={266} y={86} size={16} c={C.coral} o={h}>7 מאיות = 0.07</T><T x={266} y={136} size={30} math o={a}>0.37</T>
    </g>
  );
}

function TriHeight({ s }) {
  const ax = useAnim(s >= 3 ? 292 : 150, 1900), dr = useP(s, 1, 1400), ra = useP(s, 2), ext = useP(s, 3);
  return (
    <g>
      <polygon points={`${ax},36 60,160 240,160`} fill={C.teal} opacity="0.15" /><polygon points={`${ax},36 60,160 240,160`} fill="none" stroke={C.teal} strokeWidth="3.5" />
      <Ln x1={240} y1={160} x2={320} y2={160} p={ext} dash="6 5" /><Ln x1={ax} y1={36} x2={ax} y2={160} p={dr} c={C.coral} w={4} />
      <path d={`M${ax},148 h${ax > 240 ? -12 : 12} v12`} fill="none" stroke={C.coral} strokeWidth="2" opacity={ra} /><Dot x={ax} y={36} c={C.coral} />
      <T x={150} y={186} size={15}>הבסיס</T><T x={ax + 34} y={lerp(138, 106, ext)} size={16} c={C.coral} o={dr}>גובה</T>
    </g>
  );
}

function ParHeight({ s }) {
  const slide = useAnim(s === 2 ? 1 : 0, 2200), dr = useP(s, 1), sec = useP(s, 3), x = lerp(120, 215, slide);
  // כיוון הצלע הצדדית (40,170)→(100,60); הגובה השני הוא ניצב אליה מ-(240,170)
  const u = [60 / 125.3, -110 / 125.3];
  return (
    <g>
      <polygon points="40,170 240,170 300,60 100,60" fill={C.teal} opacity="0.15" /><polygon points="40,170 240,170 300,60 100,60" fill="none" stroke={C.teal} strokeWidth="3.5" />
      <Ln x1={240} y1={170} x2={40} y2={170} c={C.sky} w={5} o={1 - sec} /><Ln x1={x} y1={60} x2={x} y2={170} p={dr} c={C.coral} w={4} o={1 - sec} /><path d={`M${x},158 h12 v12`} fill="none" stroke={C.coral} strokeWidth="2" opacity={dr * (1 - sec)} />
      <g opacity={sec}><Ln x1={40} y1={170} x2={100} y2={60} c={C.sky} w={5} /><Ln x1={240} y1={170} x2={40 + 200 * u[0] * u[0]} y2={170 + 200 * u[0] * u[1]} p={sec} c={C.violet} w={4} /><path d="M80.1,96.5 L90.7,102.2 L96.4,91.7" fill="none" stroke={C.violet} strokeWidth="2" /></g>
      <T x={150} y={196} size={14} o={1 - sec}>בסיס</T><T x={x + 26} y={118} size={15} c={C.coral} o={dr * (1 - sec)}>גובה</T><T x={214} y={104} size={15} c={C.violet} o={sec}>הגובה השני</T><T x={46} y={104} size={14} o={sec}>בסיס</T>
    </g>
  );
}

function RectArea({ s }) {
  const walk = useAnim(s >= 1 ? 1 : 0, 2600), fill = useP(s, 2, 2400), L = useP(s, 3, 1500), u = 26, x0 = 56, y0 = 38, W = 6, H = 4;
  const seg = [[0, 0, W, 0], [W, 0, W, H], [W, H, 0, H], [0, H, 0, 0]], len = [6, 4, 6, 4]; let left = walk * 20;
  return (
    <g>
      {seq(24).map((i) => { const c = i % W, r = Math.floor(i / W), gone = c >= 4 && r < 2; return <rect key={i} x={x0 + c * u + (gone ? 60 * L : 0)} y={y0 + r * u - (gone ? 14 * L : 0)} width={u - 1.5} height={u - 1.5} fill={gone && L > 0.3 ? C.coral : C.teal} opacity={clamp(fill * 24 - i) * (gone ? 0.7 - 0.25 * L : 0.7)} />; })}
      <rect x={x0} y={y0} width={W * u} height={H * u} fill="none" stroke={C.ink} strokeWidth="1.5" opacity={1 - L} />
      {seg.map(([a, b, c, d], i) => { const p = clamp(left / len[i]); left -= len[i]; return <Ln key={i} x1={x0 + a * u} y1={y0 + b * u} x2={x0 + c * u} y2={y0 + d * u} p={p} c={C.sun} w={6} o={1 - fill} />; })}
      <T x={x0 + (W * u) / 2} y={28} math>6</T><T x={42} y={96} math>4</T>
      <T x={294} y={70} size={15} o={clamp(walk * 3 - 2) * (1 - fill)}>היקף: מסביב</T><T x={294} y={94} size={17} math o={clamp(walk * 3 - 2) * (1 - fill)}>6+4+6+4 = 20</T>
      <T x={130} y={176} size={17} math o={fill * (1 - L)}>6 × 4 = 24</T><T x={180} y={196} size={17} math o={L}>24 − 4 = 20</T>
    </g>
  );
}

function ParArea({ s }) {
  const cut = useP(s, 1), mv = useP(s, 2, 2200), end = useP(s, 3);
  return (
    <g>
      <polygon points="110,50 260,50 200,150 110,150" fill={C.teal} opacity="0.35" /><polygon points="110,50 50,150 110,150" transform={`translate(${150 * mv} 0)`} fill={C.coral} opacity={0.55 * cut} /><polygon points="110,50 50,150 110,150" fill={C.teal} opacity={0.35 * (1 - cut)} />
      <polygon points="110,50 50,150 200,150 260,50" fill="none" stroke={C.ink} strokeWidth="2.5" opacity={1 - mv} /><rect x={110} y={50} width={150} height={100} fill="none" stroke={C.ink} strokeWidth="2.5" opacity={mv} />
      <Ln x1={110} y1={50} x2={110} y2={150} p={cut} c={C.ink} dash="6 4" />
      <T x={lerp(125, 185, mv)} y={174} math size={16}>6</T><T x={lerp(96, 274, mv)} y={106} math size={16} o={cut}>4</T><T x={180} y={204} size={19} math o={end}>6 × 4 = 24</T>
    </g>
  );
}

function TriArea({ s }) {
  const cp = useP(s, 1), rot = useP(s, 1, 2200), split = useP(s, 2), end = useP(s, 3), tri = '100,60 50,150 210,150';
  return (
    <g>
      <g opacity={cp} transform={`rotate(${180 * rot} 155 105)`}><polygon points={tri} fill={C.coral} opacity="0.45" stroke={C.coral} strokeWidth="2.5" /></g>
      <polygon points={tri} fill={C.teal} opacity="0.35" /><polygon points={tri} fill="none" stroke={C.teal} strokeWidth="3" /><Ln x1={100} y1={60} x2={100} y2={150} c={C.ink} dash="5 4" />
      <T x={130} y={172} math>8</T><T x={112} y={118} math>5</T>
      <T x={300} y={176} size={14} o={split}>שניים = מקבילית</T><T x={130} y={204} size={18} math o={split * (1 - end)}>8 × 5 = 40</T><T x={150} y={204} size={19} math c={C.teal} o={end}>8 × 5 ÷ 2 = 20</T>
    </g>
  );
}

function DecAdd({ s }) {
  const al = useP(s, 1, 1500), z = useP(s, 2), sum = useP(s, 3), u = 28, D = ({ x, y, t, c = C.ink, o = 1 }) => <T x={x} y={y} size={32} math c={c} o={o}>{t}</T>, x0 = 130;
  const sh = lerp(u, 0, al);
  return (
    <g>
      <rect x={x0 + u * 0.55} y={28} width={u * 0.9} height={152} rx={8} fill={C.sun} opacity={0.28 * al} />
      {[['3', 0], ['.', 1], ['4', 2]].map(([t, i]) => <D key={i} x={x0 + i * u + sh} y={66} t={t} c={C.sky} />)}<D x={x0 + 3 * u} y={66} t="0" o={z} c={C.slate} />
      {[['1', 0], ['.', 1], ['2', 2], ['5', 3]].map(([t, i]) => <D key={i} x={x0 + i * u} y={108} t={t} c={C.coral} />)}<D x={x0 - 38} y={108} t="+" />
      <Ln x1={x0 - 50} y1={120} x2={x0 + 3.6 * u} y2={120} />
      {[['5', 3], ['6', 2], ['.', 1], ['4', 0]].map(([t, i], k) => <D key={i} x={x0 + i * u} y={156} t={t} c={C.teal} o={clamp(sum * 4 - k)} />)}
      <T x={300} y={70} size={14} o={1 - al} c={C.coral}>לא מיושר!</T><T x={172} y={208} size={15} o={al * (1 - z)}>נקודה מתחת לנקודה</T><T x={300} y={70} size={14} o={z}>3.4 = 3.40</T>
    </g>
  );
}

function Patterns({ s }) {
  const n = useAnim(s >= 3 ? 5 : s + 1, 1400), k = Math.round(n * 100) / 100;
  return (
    <g>
      {seq(5).map((i) => { const o = clamp(k - i); return <g key={i} opacity={o}><path d={`M${55 + i * 48},60 H${103 + i * 48} V108 H${55 + i * 48}`} fill="none" stroke={C.coral} strokeWidth="6" strokeLinecap="round" /><T x={79 + i * 48} y={134} size={14} math c={i ? C.coral : C.sky}>{i ? '+3' : '4'}</T></g>; })}
      <line x1={55} x2={55} y1={60} y2={108} stroke={C.sky} strokeWidth="6" strokeLinecap="round" /><path d="M55,60 H103 V108 H55" fill="none" stroke={C.sky} strokeWidth="6" strokeLinecap="round" />
      <T x={180} y={176} size={20} math>{['4', '4 + 3 = 7', '4 + 3 + 3 = 10', '4 + 4 × 3 = 16', '1 + 5 × 3 = 16'][s]}</T>
    </g>
  );
}

function Tiles({ s }) {
  const kinds = [[4, 90, 4], [3, 60, 6], [5, 108, 3], [6, 120, 3]], [n, a, cnt] = kinds[s], P = ([180, 104]), L = [58, 62, 46, 42][s];
  return <g>{seq(cnt).map((i) => <Tile key={`${s}-${i}`} n={n} a={a} L={L} P={P} rot={i * a} i={i} />)}<Dot x={P[0]} y={P[1]} r={6} c={C.ink} />{s === 2 && <Wedge x={P[0]} y={P[1]} r={40} a0={324} a1={360} c={C.coral} o={0.9} />}<T x={308} y={40} size={17} math>{cnt} × {a}°</T><T x={308} y={66} size={17} math c={cnt * a === 360 ? C.grass : C.coral}>= {cnt * a}°</T></g>;
}
function Tile({ n, a, L, P, rot, i }) {
  const o = useEntry(500 + i * 350);
  const pts = [[0, 0]]; let d = rot;
  for (let k = 0; k < n - 1; k += 1) { const [x, y] = pts[pts.length - 1]; pts.push([x + L * Math.cos(rad(d)), y - L * Math.sin(rad(d))]); d += 180 - a; }
  return <polygon points={pts.map(([x, y]) => `${P[0] + x},${P[1] + y}`).join(' ')} fill={[C.teal, C.sun, C.sky, C.violet, C.coral, C.grass][i]} opacity={0.6 * o} stroke="#fff" strokeWidth="2" />;
}
function PercentBar({ s }) {
  const half = useAnim(s === 1 ? 1 : 0), q = useAnim(s === 2 ? 1 : 0), ten = useP(s, 3), three = useP(s, 4), w = 280, x0 = 40;
  return (
    <g>
      <rect x={x0} y={70} width={w} height={50} rx={6} fill="#fff" stroke={C.ink} strokeWidth="2.5" />
      <rect x={x0} y={70} width={w * clamp(half * 0.5 + q * 0.25 + ten * 0.1 + three * 0.2)} height={50} fill={C.coral} opacity="0.8" />
      {seq(9).map((i) => <Ln key={i} x1={x0 + ((i + 1) * w) / 10} y1={70} x2={x0 + ((i + 1) * w) / 10} y2={120} p={ten} w={1.5} />)}
      <T x={x0} y={56} size={13} math>0%</T><T x={x0 + w} y={56} size={13} math>100%</T><T x={x0} y={142} size={13} math>0</T><T x={x0 + w} y={142} size={13} math>80</T>
      <T x={180} y={186} size={20} math o={half}>50% → 80 ÷ 2 = 40</T><T x={180} y={186} size={20} math o={q}>25% → 80 ÷ 4 = 20</T><T x={180} y={186} size={20} math o={ten * (1 - three)}>10% → 80 ÷ 10 = 8</T><T x={180} y={186} size={20} math o={three}>30% → 3 × 8 = 24</T><T x={180} y={186} size={17} o={s === 0 ? 1 : 0}>השלם הוא 80</T>
    </g>
  );
}

function Solids({ s }) {
  const f = useAnim(s === 1 ? 1 : 0), e = useAnim(s === 2 ? 1 : 0), v = useAnim(s === 3 ? 1 : 0), pyr = useP(s, 4);
  const A = [[95, 150], [215, 150], [265, 115], [145, 115]], U = A.map(([x, y]) => [x, y - 84]), top = [180, 40], j = (l) => l.map((p) => p.join(',')).join(' ');
  const ed = [...seq(4).map((i) => [A[i], A[(i + 1) % 4]]), ...seq(4).map((i) => [U[i], U[(i + 1) % 4]]), ...seq(4).map((i) => [A[i], U[i]])];
  return (
    <g>
      <g opacity={1 - pyr}>
        <polygon points={j([A[0], A[1], U[1], U[0]])} fill={C.sky} opacity={0.12 + 0.5 * f} /><polygon points={j([A[1], A[2], U[2], U[1]])} fill={C.coral} opacity={0.12 + 0.5 * f} /><polygon points={j(U)} fill={C.sun} opacity={0.12 + 0.5 * f} />
        {ed.map(([p, q], i) => <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={e > 0.5 ? C.coral : C.teal} strokeWidth={2 + 3 * e} strokeDasharray={[2, 3, 11].includes(i) ? '5 4' : undefined} />)}
        {[...A, ...U].map((p, i) => <Dot key={i} x={p[0]} y={p[1]} r={3 + 6 * v} o={v} c={C.violet} />)}
      </g>
      <g opacity={pyr}><polygon points={j([A[0], A[1], top])} fill={C.sky} opacity="0.4" /><polygon points={j([A[1], A[2], top])} fill={C.coral} opacity="0.4" />{[...ed.slice(0, 4), ...A.map((p) => [p, top])].map(([p, q], i) => <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.teal} strokeWidth="2.5" strokeDasharray={[2, 3, 7].includes(i) ? '5 4' : undefined} />)}</g>
      <T x={180} y={192} size={19}>{['מנסרה (תיבה)', '6 פאות', '12 מקצועות', '8 קודקודים', 'פירמידה: 5 פאות, 8 מקצועות, 5 קודקודים'][s]}</T>
    </g>
  );
}

function Trapezoid({ s }) {
  const r = useP(s, 1, 2300), cp = useP(s, 1), two = useP(s, 2), end = useP(s, 3), t = '70,60 130,60 170,140 40,140';
  return (
    <g>
      <g opacity={cp} transform={`rotate(${180 * r} 150 100)`}><polygon points={t} fill={C.coral} opacity="0.45" stroke={C.coral} strokeWidth="2.5" /></g>
      <polygon points={t} fill={C.teal} opacity="0.35" stroke={C.teal} strokeWidth="2.5" />
      <T x={100} y={52} math>4</T><T x={104} y={158} math>9</T><Ln x1={80} y1={60} x2={80} y2={140} dash="5 4" /><T x={92} y={106} math>5</T>
      <T x={200} y={158} math c={C.coral} o={two}>4</T><T x={196} y={52} math c={C.coral} o={two}>9</T>
      <T x={180} y={190} size={18} math o={two * (1 - end)}>(9 + 4) × 5 = 65</T><T x={180} y={190} size={18} math c={C.teal} o={end}>65 ÷ 2 = 32.5</T>
    </g>
  );
}

function Roman({ s }) {
  const x = useAnim([70, 262, 98][s === 0 ? 0 : s === 1 ? 1 : 2], 1700), S = ({ x: a, t, c = C.ink, o = 1, y = 110 }) => <T x={a} y={y} size={62} c={c} math o={o}>{t}</T>, last = useP(s, 3);
  return (
    <g>
      <g opacity={1 - last}><S x={180} t="V" />{s > 0 && <S x={x} t="I" c={C.coral} />}<T x={180} y={170} size={24} math>{['5', '5 + 1 = 6', '5 − 1 = 4', ''][s]}</T></g>
      <g opacity={last}><S x={96} t="X" /><S x={150} t="X" /><S x={214} t="I" c={C.coral} /><S x={256} t="X" c={C.coral} /><T x={122} y={160} size={20} math>20</T><T x={236} y={160} size={20} c={C.coral} math>9</T><T x={180} y={198} size={24} math>29</T></g>
    </g>
  );
}

export const SCENES5 = {
  'g5-numbers-million': { Draw: Numbers, steps: [m`לכל ספרה יש **מקום**, והמקום קובע כמה היא שווה.`, m`ה-$4$ שווה $4{,}000$, ה-$5$ שווה $500$, ה-$2$ שווה $20$ וה-$7$ שווה $7$.`, m`כופלים ב-$10$: כל ספרה עוברת **מקום אחד שמאלה**, ונעשית גדולה פי $10$.`, m`במקום היחידות שהתפנה כותבים $0$. לכן $4{,}527\times10=45{,}270$.`] },
  'g5-mul-div-adv': { Draw: Order, steps: [m`בתרגיל ארוך לא מחשבים סתם משמאל לימין. יש **סדר**, כמו ברמזור.`, m`🔴 קודם **סוגריים**: $8-2=6$.`, m`🟡 אחר כך **כפל וחילוק**: $3\times6=18$.`, m`🟢 ובסוף **חיבור וחיסור**: $20+18=38$.`] },
  'g5-fractions-models': { Draw: Models, steps: [m`עוגה שחתוכה ל-$4$ חלקים שווים, ו-$3$ מהם צבועים: $\frac34$.`, m`אותו שבר בדיוק ברצועה: $4$ חלקים שווים, $3$ צבועים.`, m`ועל ישר המספרים: מחלקים את הקטע מ-$0$ עד $1$ ל-$4$, והולכים $3$ צעדים.`, m`ממשיכים ללכת! $5$ צעדים הם $\frac54$. שבר יכול להיות **גדול מ-$1$**.`] },
  'g5-fractions-meaning': { Draw: PartOf, steps: [m`יש $12$ עוגיות. כמה הן $\frac34$ מהן?`, m`המכנה $4$ אומר: מחלקים ל-**$4$ קבוצות שוות**. בכל קבוצה $3$.`, m`המונה $3$ אומר: לוקחים **$3$ קבוצות**.`, m`$3$ קבוצות של $3$ הן $9$. לכן $\frac34$ מתוך $12$ הם $9$.`] },
  'g5-angles-polygons': { Draw: Angles, steps: [m`זווית היא מידת הפתיחה בין שתי קרניים. פתיחה קטנה: זווית **חדה**.`, m`כשהפתיחה כמו פינה של דף, זו זווית **ישרה**: בדיוק $90°$.`, m`פותחים עוד: זווית **קהה**, בין $90°$ ל-$180°$.`, m`פתחנו עד הסוף והתקבל קו ישר: זווית **שטוחה**, $180°$.`] },
  'g5-primes': { Draw: Primes, steps: [m`$12$ נקודות בשורה אחת. אפשר לסדר אותן גם במלבנים אחרים?`, m`כן! $2$ שורות של $6$.`, m`וגם $3$ שורות של $4$. יש ל-$12$ הרבה מחלקים, ולכן הוא **פריק**.`, m`עכשיו $7$ נקודות. בשורה אחת זה מסתדר.`, m`אבל בכמה שורות תמיד חסר או נשאר. ל-$7$ יש רק שני מחלקים, $1$ ו-$7$: הוא **ראשוני**.`] },
  'g5-fractions-compare': { Draw: Compare, steps: [m`מי גדול יותר, $\frac23$ או $\frac34$? החלקים בגדלים שונים, וקשה להשוות.`, m`חותכים את שתי הרצועות ל-$12$ חלקים שווים. עכשיו יש לשתיהן **אותו מכנה**.`, m`$8$ חלקים מול $9$ חלקים. לכן $\frac34$ גדול יותר.`] },
  'g5-word-problems': { Draw: WordBars, steps: [m`"לנועה פי $3$ גולות מיואב, וביחד יש להם $48$." מציירים את יואב כ**מלבן אחד**.`, m`לנועה יש פי $3$: מציירים לה **שלושה** מלבנים כאלה.`, m`ביחד $4$ מלבנים שווים, והם $48$ גולות.`, m`מלבן אחד הוא $48\div4=12$. אלה הגולות של יואב.`, m`לנועה $3\times12=36$. בדיקה: $12+36=48$.`] },
  'g5-fractions-reduce-expand': { Draw: Expand, steps: [m`צבענו $\frac13$ מהרצועה.`, m`חותכים כל חלק ל-$2$. עכשיו יש $6$ חלקים ו-$2$ צבועים: $\frac26$.`, m`חותכים שוב, ל-$12$ חלקים: $\frac4{12}$.`, m`הצבע לא זז בכלל! לכן $\frac13=\frac26=\frac4{12}$. לכיוון השני זה **צמצום**.`] },
  'g5-fractions-add-sub': { Draw: AddFr, steps: [m`רוצים לחבר $\frac12+\frac13$. אבל חצי ושליש הם חתיכות **בגודל שונה**, ואי אפשר סתם לספור אותן.`, m`חותכים את שתי הרצועות ל-**שישיות**. $\frac12=\frac36$ ו-$\frac13=\frac26$.`, m`עכשיו כל החתיכות שוות, ואפשר לשים אותן יחד.`, m`$3$ שישיות ועוד $2$ שישיות הן $5$ שישיות: $\frac56$. המכנה לא מתחבר!`] },
  'g5-quadrilaterals': { Draw: Quads, steps: [m`**מקבילית:** שני זוגות של צלעות מקבילות.`, m`מיישרים את הזוויות ל-$90°$ ומקבלים **מלבן**. הוא עדיין מקבילית!`, m`משווים את כל הצלעות ומקבלים **ריבוע**. הוא גם מלבן וגם מקבילית.`, m`מטים את הריבוע: הצלעות נשארו שוות, אבל הזוויות כבר לא ישרות. זה **מעוין**.`] },
  'g5-fractions-mul-whole': { Draw: MulWhole, steps: [m`זה $\frac25$ של רצועה.`, m`$4\times\frac25$ פירושו **ארבע פעמים** $\frac25$.`, m`אוספים את כל החלקים הצבועים לרצועות שלמות.`, m`יש $8$ חמישיות: רצועה שלמה ועוד $3$ חמישיות. $4\times\frac25=\frac85=1\frac35$.`] },
  'g5-long-division': { Draw: LongDiv, steps: [m`מחלקים $276\div12$. עובדים **משמאל לימין**.`, m`$12$ לא נכנס ב-$2$, אז מסתכלים על $27$. הוא נכנס **פעמיים**.`, m`$2\times12=24$. מחסרים: $27-24=3$.`, m`**מורידים** את הספרה הבאה, $6$, ומקבלים $36$.`, m`$12$ נכנס ב-$36$ בדיוק $3$ פעמים. התשובה: $23$. בדיקה: $23\times12=276$.`] },
  'g5-decimals-intro': { Draw: Decimals, steps: [m`הריבוע הזה הוא **שלם אחד**.`, m`חותכים ל-$10$ רצועות. כל רצועה היא **עשירית**: $0.1$. צבענו $3$ עשיריות.`, m`חותכים כל רצועה ל-$10$. כל משבצת היא **מאית**: $0.01$. צבענו עוד $7$ מאיות.`, m`$3$ עשיריות ו-$7$ מאיות: $0.37$. אלה $37$ משבצות מתוך $100$.`] },
  'g5-triangle-height': { Draw: TriHeight, steps: [m`משולש, והצלע התחתונה היא **הבסיס**.`, m`**הגובה** יורד מהקודקוד שמול הבסיס, הכי ישר שאפשר.`, m`הוא פוגש את הבסיס ב**זווית ישרה**. זה הסימן שזה באמת גובה.`, m`ומה אם הקודקוד זז הצידה? הגובה יכול ליפול **מחוץ** למשולש, על ההמשך של הבסיס.`] },
  'g5-parallelogram-height': { Draw: ParHeight, steps: [m`מקבילית. בחרנו בצלע התחתונה כ**בסיס**.`, m`**הגובה** הוא המרחק הישר בין שתי הצלעות המקבילות. זו לא הצלע הנטויה!`, m`אפשר לצייר אותו בכל מקום לאורך הבסיס, והאורך לא משתנה.`, m`ואם בוחרים בצלע השנייה כבסיס? יש **גובה אחר**, שמאונך אליה.`] },
  'g5-data-frequency': { Draw: Frequency, steps: [m`$20$ ילדים בחרו ספורט. כל נקודה היא ילד. קשה לראות מה קורה.`, m`מסדרים כל בחירה בעמודה, וכבר רואים מי מוביל.`, m`סופרים: המספר הוא ה**שכיחות**. הכדורגל הופיע הכי הרבה, ולכן הוא ה**שכיח**.`, m`$8$ מתוך $20$ בחרו בכדורגל. זה $\frac{8}{20}=\frac25$, כלומר $40\%$ מהילדים.`] },
  'g5-median-average': { Draw: Center, steps: [m`לחמישה ילדים יש $6,2,9,3,5$ קלפים.`, m`**ממוצע:** מי שיש לו הרבה נותן למי שיש לו מעט, עד שלכולם יש אותו דבר.`, m`יש ביחד $25$ קלפים, ו-$25\div5=5$. הממוצע הוא $5$.`, m`**חציון:** חוזרים לנתונים, ומסדרים מהקטן לגדול.`, m`מי שעומד בדיוק באמצע הוא החציון: $5$.`] },
  'g5-geometry': { Draw: RectArea, steps: [m`מלבן באורך $6$ וברוחב $4$.`, m`**היקף:** הולכים מסביב. $6+4+6+4=20$.`, m`**שטח:** ממלאים במשבצות. $4$ שורות של $6$ הן $24$.`, m`חסרה פינה? מחשבים את המלבן השלם ומורידים את מה שחסר: $24-4=20$.`] },
  'g5-parallelogram-area': { Draw: ParArea, steps: [m`איך מודדים שטח של מקבילית? נהפוך אותה לצורה שאנחנו מכירים.`, m`חותכים לאורך **הגובה**. נוצר משולש בצד.`, m`מזיזים את המשולש לצד השני… והתקבל **מלבן**!`, m`לא הוספנו ולא הורדנו כלום. לכן השטח הוא **בסיס כפול גובה**: $6\times4=24$.`] },
  'g5-triangle-area': { Draw: TriArea, steps: [m`משולש עם בסיס $8$ וגובה $5$.`, m`לוקחים עוד משולש **זהה** ומסובבים אותו.`, m`ביחד הם מקבילית, והשטח שלה $8\times5=40$.`, m`המשולש שלנו הוא **חצי** ממנה: $40\div2=20$.`] },
  'g5-decimals-ops': { Draw: DecAdd, steps: [m`מחברים $3.4+1.25$. אם מיישרים לפי הסוף, מחברים עשיריות עם מאיות. **טעות!**`, m`מיישרים **נקודה מתחת לנקודה**. עכשיו כל ספרה במקום הנכון.`, m`במקום הריק כותבים $0$: $3.4$ ו-$3.40$ הם אותו מספר.`, m`מחברים מימין לשמאל: $4.65$.`] },
  'g5-patterns': { Draw: Patterns, steps: [m`בונים ריבוע מגפרורים. צריך $4$.`, m`מוסיפים ריבוע לידו. צלע אחת כבר קיימת, אז צריך רק עוד $3$.`, m`ועוד אחד: שוב $3$. מצאנו **חוקיות**.`, m`ל-$5$ ריבועים: $4$ ועוד $4$ פעמים $3$, כלומר $16$.`, m`אפשר גם לומר: גפרור אחד בהתחלה, ו-$3$ לכל ריבוע. ל-$100$ ריבועים: $1+100\times3=301$, בלי לצייר!`] },
  'g5-tessellations': { Draw: Tiles, steps: [m`**ריצוף** הוא כיסוי בלי רווחים ובלי חפיפות. סביב נקודה צריך להשלים $360°$. ארבעה ריבועים: $4\times90°$. מתאים!`, m`משולשים שווי-צלעות: $6\times60°=360°$. מתאים!`, m`מחומשים משוכללים: $3\times108°=324°$. נשאר **רווח**, ואי אפשר לרצף.`, m`משושים, כמו בכוורת: $3\times120°=360°$. מתאים!`] },
  'g5-percent-intro': { Draw: PercentBar, steps: [m`הרצועה כולה היא $100\%$. כאן היא שווה $80$.`, m`$50\%$ הם **חצי**: $40$.`, m`$25\%$ הם **רבע**: $20$.`, m`$10\%$ הם **עשירית**: $8$.`, m`ומ-$10\%$ מגיעים לכל השאר: $30\%$ הם $3$ פעמים $8$, כלומר $24$.`] },
  'g5-solids': { Draw: Solids, steps: [m`זו **תיבה**. היא סוג של מנסרה: שני בסיסים זהים, למעלה ולמטה.`, m`**פאות** הן המשטחים. יש $6$ (שלוש מהן מוסתרות).`, m`**מקצועות** הם הקווים שבהם נפגשות פאות. יש $12$.`, m`**קודקודים** הם הפינות. יש $8$.`, m`ב**פירמידה** יש רק בסיס אחד, וכל שאר הפאות נפגשות בקודקוד למעלה.`] },
  'g5-trapezoid': { Draw: Trapezoid, steps: [m`טרפז: בסיסים $4$ ו-$9$, וגובה $5$.`, m`לוקחים עוד טרפז **זהה** ומסובבים אותו.`, m`ביחד הם מקבילית שהבסיס שלה $9+4=13$. השטח שלה $13\times5=65$.`, m`הטרפז שלנו הוא חצי: $65\div2=32.5$.`] },
  'g5-roman-numerals': { Draw: Roman, steps: [m`$\text{V}$ הוא $5$.`, m`שמים $\text{I}$ **אחריו**: מוסיפים. $\text{VI}$ הוא $6$.`, m`שמים $\text{I}$ **לפניו**: מחסרים. $\text{IV}$ הוא $4$.`, m`מספר ארוך קוראים חלק אחרי חלק: $\text{XX}$ הם $20$, ו-$\text{IX}$ הם $9$. ביחד $29$.`] },
};
