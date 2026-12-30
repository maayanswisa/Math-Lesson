/** ההנפשות של מסלול כיתה ח'. לכל נושא: steps — הטקסט של כל שלב, Draw — הציור לפי מספר השלב. */
import { Axes, C, clamp, Dot, grid, lerp, Line, Ln, rad, stagger, T, useAnim, useEntry, useP, Wedge } from './anim';

const m = String.raw;
const seq = (n) => Array.from({ length: n }, (_, i) => i);

/* ---------- ספטמבר ---------- */
function Ratio({ s }) {
  const cut = useP(s, 1), col = useP(s, 2), part = useP(s, 3);
  return (
    <g>
      <T x={180} y={40} size={16} o={1 - part}>100 ש"ח</T>
      {seq(5).map((i) => {
        const x = 30 + i * 60 + (i < 2 ? -14 * part : 14 * part) + cut * (i - 2) * 3;
        return (
          <g key={i}>
            <rect x={x} y={70} width={60 - cut * 2} height={60} rx={cut * 6} fill={C.teal} opacity={1 - col} />
            <rect x={x} y={70} width={60 - cut * 2} height={60} rx={6} fill={i < 2 ? C.sky : C.coral} opacity={col} />
            <T x={x + 29} y={106} c="#fff" o={cut} math>20</T>
          </g>
        );
      })}
      <T x={76} y={160} c={C.sky} size={18} o={part} math>2 · 20 = 40</T>
      <T x={256} y={160} c={C.coral} size={18} o={part} math>3 · 20 = 60</T>
      <T x={180} y={200} size={13} o={part} math>40 + 60 = 100 ✓</T>
    </g>
  );
}

function Parallel({ s }) {
  const P = [205, 60], Q = [135, 160], al = 55;
  const draw = useP(s, 0), one = useP(s, 1), slide = useP(s, 2), turn = useP(s, 3), co = useP(s, 4);
  return (
    <g>
      <Ln x1={30} y1={60} x2={330} y2={60} c={C.teal} p={draw} />
      <Ln x1={30} y1={160} x2={330} y2={160} c={C.teal} p={draw} />
      <Ln x1={100} y1={210} x2={240} y2={10} c={C.ink} />
      <Wedge x={P[0]} y={P[1]} a0={0} a1={al} o={0.45 * one * (1 - turn * 0.7)} />
      <Wedge x={lerp(P[0], Q[0], slide)} y={lerp(P[1], Q[1], slide)} a0={0} a1={al} o={0.5 * slide} c={C.violet} />
      <Wedge x={P[0]} y={P[1]} a0={180 * turn} a1={180 * turn + al} o={0.5 * turn * (1 - co)} />
      <Wedge x={P[0]} y={P[1]} a0={180 + al} a1={360} o={0.4 * co} c={C.sun} />
      <T x={248} y={46} c={C.coral} o={one * (1 - turn)} math>55°</T>
      <T x={180} y={146} c={C.violet} o={slide} math>55°</T>
      <T x={164} y={84} c={C.coral} o={turn * (1 - co)} math>55°</T>
      <T x={246} y={90} c="#8a5f00" o={co} math>125°</T>
      <T x={290} y={200} size={16} c={C.ink} o={co} math>125° + 55° = 180°</T>
    </g>
  );
}

/* ---------- אוקטובר ---------- */
function Percent({ s }) {
  const g = useP(s, 0), fill = useP(s, 1, 1600), val = useP(s, 2), sum = useP(s, 3);
  return (
    <g>
      {seq(100).map((i) => {
        const r = Math.floor(i / 10), c = i % 10;
        return <rect key={i} x={24 + c * 17} y={24 + r * 17} width={15} height={15} rx={2.5} fill={i / 30 < fill && i < 30 ? C.coral : C.teal} opacity={i < 30 && i / 30 < fill ? 1 : 0.25 + 0 * g} />;
      })}
      <T x={278} y={44} size={15}>השלם: 200 ש"ח</T>
      <T x={278} y={68} size={13} w={500}>100 משבצות = 100%</T>
      <T x={278} y={104} size={15} c={C.coral} o={fill}>30 משבצות = 30%</T>
      <T x={278} y={140} size={15} c={C.violet} o={val}>משבצת אחת = 2 ש"ח</T>
      <T x={278} y={180} size={20} c={C.coral} o={sum} math>30 · 2 = 60</T>
    </g>
  );
}

function Pythagoras({ s }) {
  const u = 17, O = [140, 135], top = [140, 135 - 3 * u], right = [140 + 4 * u, 135];
  const a = useP(s, 1), b = useP(s, 2), fly = useP(s, 3, 2600), end = useP(s, 4);
  const d = [0.8, 0.6], n = [0.6, -0.8];
  return (
    <g>
      {seq(25).map((i) => {
        const inA = i < 9, k = inA ? i : i - 9, side = inA ? 3 : 4;
        const sx = inA ? O[0] - 3 * u + ((k % side) + 0.5) * u : O[0] + ((k % side) + 0.5) * u;
        const sy = inA ? top[1] + (Math.floor(k / side) + 0.5) * u : O[1] + (Math.floor(k / side) + 0.5) * u;
        const cc = (i % 5) + 0.5, rr = Math.floor(i / 5) + 0.5;
        const tx = top[0] + (d[0] * cc + n[0] * rr) * u, ty = top[1] + (d[1] * cc + n[1] * rr) * u;
        const t = stagger(fly, i, 25, 0.8), show = inA ? a : b;
        return <rect key={i} x={-u / 2 + 0.7} y={-u / 2 + 0.7} width={u - 1.4} height={u - 1.4} rx={2} fill={inA ? C.sky : C.coral} opacity={0.85 * show} transform={`translate(${lerp(sx, tx, t)} ${lerp(sy, ty, t)}) rotate(${36.87 * t})`} />;
      })}
      <polygon points={`${O} ${top} ${right}`} fill="rgba(13,110,110,0.12)" stroke={C.teal} strokeWidth="3" />
      <rect x={O[0]} y={O[1] - 10} width={10} height={10} fill="none" stroke={C.teal} strokeWidth="1.5" />
      <T x={148} y={115} math size={12}>3</T><T x={172} y={131} math size={12}>4</T><T x={182} y={104} math size={12} o={1 - fly}>5</T>
      <T x={68} y={114} c={C.sky} math o={a}>9</T>
      <T x={228} y={175} c={C.coral} math o={b}>16</T>
      <T x={292} y={78} c={C.violet} size={16} math o={end}>5² = 25</T>
      <T x={290} y={204} size={19} math o={end}>9 + 16 = 25</T>
    </g>
  );
}

function Circle({ s }) {
  const r = 32, cx = 70, cy = 62;
  const rr = useP(s, 0), dia = useP(s, 1), roll = useP(s, 2, 2200), sec = useP(s, 3, 2200), end = useP(s, 4);
  const L = 2 * Math.PI * r, N = 16;
  const arc = (from) => {
    const p = (d) => `${cx + r * Math.cos(rad(d))},${cy + r * Math.sin(rad(d))}`;
    return `M${p(from)} A${r},${r} 0 ${360 - from > 180 ? 1 : 0} 1 ${p(359.9)}`;
  };
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.teal} opacity={0.12 * (1 - sec)} />
      {roll < 0.995 && <path d={arc(360 * roll)} fill="none" stroke={C.coral} strokeWidth="4" />}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.coral} strokeWidth="1" opacity={0.4} />
      <Ln x1={cx} y1={cy} x2={cx + r} y2={cy} c={C.violet} p={rr} o={1 - sec * 0.6} />
      <Ln x1={cx - r} y1={cy} x2={cx + r} y2={cy} c={C.sky} p={dia} o={1 - sec * 0.6} />
      <T x={232} y={56} size={13} c={C.violet}>רדיוס: מהמרכז אל המעגל</T>
      <T x={232} y={80} size={13} c={C.sky} o={dia}>קוטר: פעמיים הרדיוס</T>
      <Ln x1={30} y1={118} x2={30 + L} y2={118} c={C.coral} w={4} p={roll} />
      {seq(3).map((i) => <g key={i} opacity={clamp(roll * 3 - i)}><Ln x1={30 + i * 64} y1={128} x2={30 + (i + 1) * 64 - 3} y2={128} c={C.sky} w={3} /><T x={30 + i * 64 + 31} y={142} size={11} c={C.sky}>קוטר</T></g>)}
      <T x={292} y={123} size={14} c={C.coral} o={roll} math>2 · π · r</T>
      {seq(N).map((i) => {
        const t = sec, up = i % 2 === 0, w = Math.PI * r / (N / 2);
        const a0 = (i * 360) / N + 180 / N, a1 = up ? -90 : 90;
        const x = lerp(cx, 70 + (i + 0.5) * (w / 2), t), y = lerp(cy, up ? 205 : 205 - r, t);
        const rot = lerp(a0 > 180 ? a0 - 360 : a0, a1, t), h = 180 / N;
        const p = (d) => `${r * Math.cos(rad(d))},${r * Math.sin(rad(d))}`;
        return <path key={i} d={`M0,0 L${p(-h)} A${r},${r} 0 0 1 ${p(h)} Z`} transform={`translate(${x} ${y}) rotate(${rot})`} fill={up ? C.teal : C.sun} opacity={t > 0 ? 0.8 * clamp(t * 3) : 0} />;
      })}
      <T x={122} y={219} size={12} c={C.coral} o={end} math>π · r</T><T x={58} y={193} size={12} c={C.violet} o={end} math>r</T>
      <T x={280} y={184} size={14} o={end} math>π · r · r</T>
      <T x={280} y={206} size={16} c={C.teal} o={end} math>= π · r²</T>
    </g>
  );
}

function Cylinder({ s }) {
  const caps = useP(s, 1), open = useP(s, 2, 1800), lab = useP(s, 2), cone = useP(s, 3), pour = useP(s, 4, 3000);
  const r = 28, h = 70, W = lerp(2 * r, 2 * Math.PI * r, open), x0 = lerp(152, 92, open), y0 = 70;
  const o = 1 - cone;
  return (
    <g>
      <g opacity={o}>
        <ellipse cx={180} cy={y0 + h + 34 * caps} rx={r} ry={lerp(9, r, open)} transform={`translate(0 ${open * 14})`} fill={C.coral} opacity={0.6} />
        <rect x={x0} y={y0} width={W} height={h} fill={C.teal} opacity={0.35} stroke={C.teal} strokeWidth="2" />
        <ellipse cx={180} cy={y0 - 34 * caps} rx={r} ry={lerp(9, r, open)} fill={C.coral} opacity={0.75} />
        <T x={180} y={y0 + h / 2 + 5} o={lab} size={13}>המעטפת היא מלבן</T>
        <T x={300} y={y0 + h / 2 + 5} o={lab} math c={C.teal}>h</T>
        <T x={68} y={y0 + 14} o={lab} math c={C.coral} size={13}>2πr</T>
        <Ln x1={x0} y1={y0} x2={x0 + W} y2={y0} c={C.coral} w={4} o={lab} />
      </g>
      <g opacity={cone}>
        <polygon points="80,60 40,160 120,160" fill={C.sun} opacity="0.5" stroke={C.sun} strokeWidth="2" /><ellipse cx={80} cy={160} rx={40} ry={9} fill={C.sun} opacity="0.7" />
        <rect x={230} y={lerp(160, 60, pour)} width={80} height={100 * pour} fill={C.sun} opacity="0.55" />
        <path d="M230,60 V160 M310,60 V160" stroke={C.teal} strokeWidth="2.5" /><ellipse cx={270} cy={160} rx={40} ry={9} fill="none" stroke={C.teal} strokeWidth="2.5" /><ellipse cx={270} cy={60} rx={40} ry={9} fill="none" stroke={C.teal} strokeWidth="2.5" />
        {[1, 2].map((i) => <Ln key={i} x1={230} y1={160 - i * 33.3} x2={310} y2={160 - i * 33.3} c={C.teal} w={1} dash="4 3" />)}
        <T x={175} y={115} size={16} c={C.coral} o={clamp(pour * 9)}>{`חרוט ${Math.min(3, Math.floor(pour * 2.999) + 1)}`}</T>
        <T x={180} y={205} size={15} o={clamp(pour * 4 - 3)}>שלושה חרוטים ממלאים גליל אחד</T>
      </g>
    </g>
  );
}

/* ---------- נובמבר ---------- */
const PICKS = [0, 1, 0, 2, 0, 3, 1, 0, 1, 0, 2, 0, 3, 1, 0, 3, 0, 1, 2, 3];
export function Frequency({ s }) {
  const go = useP(s, 1, 2600), cnt = useP(s, 2), pct = useP(s, 3);
  const cols = [C.sky, C.coral, C.violet, C.sun], names = ['כדורגל', 'כדורסל', 'שחייה', 'ריקוד'], seen = [0, 0, 0, 0];
  return (
    <g>
      <line x1={40} x2={320} y1={170} y2={170} stroke={C.ink} strokeWidth="1.5" opacity={go} />
      {PICKS.map((k, i) => {
        const row = seen[k]++, t = stagger(go, i, 20, 0.85);
        return <circle key={i} cx={lerp(40 + ((i * 73) % 280), 75 + k * 70, t)} cy={lerp(34 + ((i * 47) % 130), 160 - row * 17, t)} r={7.5} fill={cols[k]} />;
      })}
      {names.map((n, k) => <g key={n}><T x={75 + k * 70} y={187} size={12} o={go}>{n}</T><T x={75 + k * 70} y={164 - seen[k] * 17} size={15} c={cols[k] === C.sun ? '#8a5f00' : cols[k]} o={cnt} math>{seen[k]}</T><T x={75 + k * 70} y={207} size={14} c={C.teal} o={pct} math>{seen[k] * 5}%</T></g>)}
      <T x={270} y={28} size={13} o={cnt}>סך הכול 20</T>
    </g>
  );
}

function Transform({ s }) {
  const g = grid({ x0: 180, y0: 112, u: 17, nx: 9, ny: 5 });
  const tri = [[2, 1], [5, 1], [2, 4]];
  const mv = useAnim(s === 1 ? 1 : 0), rf = useAnim(s === 2 ? 1 : 0, 1600), rt = useAnim(s === 3 ? 1 : 0, 1900);
  const f = ([x, y]) => {
    let p = [x + 3 * mv, y - 4.5 * mv];
    p = [p[0] * (1 - 2 * rf), p[1]];
    const a = Math.PI * rt;
    return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  };
  const pts = (list) => list.map(([x, y]) => `${g.X(x)},${g.Y(y)}`).join(' ');
  const q = tri.map(f), on = clamp(mv + rf + rt);
  return (
    <g>
      <Axes g={g} minX={-9} minY={-5} labels={false} />
      {rf > 0.01 && <Ln x1={g.X(0)} y1={g.Y(-5)} x2={g.X(0)} y2={g.Y(5)} c={C.sun} w={4} o={rf} />}
      <polygon points={pts(tri)} fill="none" stroke={C.slate} strokeWidth="2" strokeDasharray="5 4" opacity={on} />
      {on > 0.01 && tri.map((p, i) => <Ln key={i} x1={g.X(p[0])} y1={g.Y(p[1])} x2={g.X(q[i][0])} y2={g.Y(q[i][1])} c={C.sun} w={1.2} dash="3 3" o={on * (1 - rt)} />)}
      <polygon points={pts(q)} fill={C.violet} opacity="0.35" stroke={C.violet} strokeWidth="2.5" />
      {q.map((p, i) => <Dot key={i} x={g.X(p[0])} y={g.Y(p[1])} r={4} c={[C.coral, C.sky, C.teal][i]} />)}
      {rt > 0.01 && <Dot x={g.X(0)} y={g.Y(0)} c={C.sun} o={rt} />}
    </g>
  );
}

function FunctionScene({ s }) {
  const g = grid({ x0: 205, y0: 195, u: 21, nx: 6, ny: 8 });
  const tab = useP(s, 1, 2000), pts = useP(s, 2, 2000), line = useP(s, 3);
  const run = useEntry(2600);
  return (
    <g>
      <rect x={52} y={20} width={86} height={44} rx={10} fill={C.violet} /><T x={95} y={48} c="#fff" size={15} math>2x + 1</T>
      <Dot x={lerp(10, 32, clamp(run * 2))} y={42} r={12} c={C.teal} /><T x={lerp(10, 32, clamp(run * 2))} y={47} c="#fff" size={13} math>3</T>
      <Dot x={lerp(130, 160, clamp(run * 2 - 1))} y={42} r={12} c={C.sun} o={clamp(run * 4 - 2)} /><T x={lerp(130, 160, clamp(run * 2 - 1))} y={47} size={13} o={clamp(run * 4 - 2)} math>7</T>
      {[0, 1, 2, 3].map((x) => {
        const o = clamp(tab * 4 - x), d = clamp(pts * 4 - x), y = 2 * x + 1;
        return (
          <g key={x}>
            <rect x={45} y={96 + x * 27} width={50} height={27} fill="#fff" stroke={C.grid} opacity={o} /><rect x={95} y={96 + x * 27} width={50} height={27} fill="#fff" stroke={C.grid} opacity={o} />
            <T x={70} y={115 + x * 27} o={o} math c={C.teal}>{x}</T><T x={120} y={115 + x * 27} o={o} math c="#8a5f00">{y}</T>
            <Dot x={lerp(120, g.X(x), d)} y={lerp(110 + x * 27, g.Y(y), d)} o={d > 0 ? 1 : 0} />
          </g>
        );
      })}
      <T x={70} y={90} math o={tab}>x</T><T x={120} y={90} math o={tab}>y</T>
      <g opacity={clamp(pts * 5)}><Axes g={g} /></g>
      <Line g={g} m={2} b={1} p={line} />
      {[0, 1, 2, 3].map((x) => <Dot key={x} x={g.X(x)} y={g.Y(2 * x + 1)} o={pts > 0.99 ? 1 : 0} />)}
    </g>
  );
}

/* ---------- דצמבר ---------- */
function Slope({ s }) {
  const g = grid({ x0: 50, y0: 195, u: 24, nx: 7, ny: 7 });
  const run = useP(s, 1), rise = useP(s, 2), all = useP(s, 3, 2200), end = useP(s, 4);
  return (
    <g>
      <Axes g={g} /><Line g={g} m={2} b={1} />
      <Ln x1={g.X(0)} y1={g.Y(1)} x2={g.X(1)} y2={g.Y(1)} p={run} c={C.sky} w={4} /><Ln x1={g.X(1)} y1={g.Y(1)} x2={g.X(1)} y2={g.Y(3)} p={rise} c={C.coral} w={4} />
      {[1, 2].map((i) => { const t = clamp(all * 2 - (i - 1)); return <g key={i}><Ln x1={g.X(i)} y1={g.Y(2 * i + 1)} x2={g.X(i + 1)} y2={g.Y(2 * i + 1)} p={clamp(t * 2)} c={C.sky} w={4} /><Ln x1={g.X(i + 1)} y1={g.Y(2 * i + 1)} x2={g.X(i + 1)} y2={g.Y(2 * i + 3)} p={clamp(t * 2 - 1)} c={C.coral} w={4} /></g>; })}
      <Dot x={g.X(0)} y={g.Y(1)} /><Dot x={g.X(1)} y={g.Y(3)} o={rise} /><Dot x={g.X(2)} y={g.Y(5)} o={clamp(all * 2)} /><Dot x={g.X(3)} y={g.Y(7)} o={clamp(all * 2 - 1)} />
      <T x={290} y={60} c={C.sky} o={run}>צעד 1 ימינה</T><T x={290} y={86} c={C.coral} o={rise}>עלייה של 2</T>
      <T x={290} y={122} size={13} o={all}>בכל צעד אותו דבר!</T>
      <g opacity={end}><T x={262} y={170} size={17} math>m =</T><T x={300} y={158} size={17} c={C.coral} math>2</T><line x1={290} x2={310} y1={164} y2={164} stroke={C.ink} strokeWidth="2" /><T x={300} y={182} size={17} c={C.sky} math>1</T><T x={334} y={170} size={17} math>= 2</T></g>
    </g>
  );
}

function LinearFn({ s }) {
  const g = grid({ x0: 150, y0: 130, u: 18, nx: 6, ny: 6 });
  const mm = useAnim([1, 2.5, -1, 1, 1][s], 1700), b = useAnim([1, 1, 1, 4, -2][s], 1700);
  const f = (v) => (Math.round(v * 10) / 10).toString().replace('-', '−');
  return (
    <g>
      <Axes g={g} minX={-6} minY={-4} /><Line g={g} m={mm} b={b} minX={-6} minY={-4} />
      <Dot x={g.X(0)} y={g.Y(b)} />
      <T x={308} y={70} size={14} c={C.teal}>השיפוע</T><T x={308} y={92} size={20} c={C.teal} math>{`m = ${f(mm)}`}</T>
      <T x={308} y={134} size={14} c={C.coral}>חיתוך עם y</T><T x={308} y={156} size={20} c={C.coral} math>{`b = ${f(b)}`}</T>
    </g>
  );
}

function EqOfLine({ s }) {
  const g = grid({ x0: 50, y0: 195, u: 24, nx: 7, ny: 7 });
  const a = useP(s, 1), b = useP(s, 1, 2200), ln = useP(s, 2, 1500), end = useP(s, 3);
  return (
    <g>
      <Axes g={g} />
      <Ln x1={g.X(2)} y1={g.Y(3)} x2={g.X(4)} y2={g.Y(3)} p={a} c={C.sky} w={3.5} /><Ln x1={g.X(4)} y1={g.Y(3)} x2={g.X(4)} y2={g.Y(5)} p={clamp(b * 2 - 1)} c={C.coral} w={3.5} />
      <Line g={g} m={1} b={1} p={ln} />
      <Dot x={g.X(2)} y={g.Y(3)} /><Dot x={g.X(4)} y={g.Y(5)} /><Dot x={g.X(0)} y={g.Y(1)} c={C.violet} r={7} o={end} />
      <T x={g.X(2) - 4} y={g.Y(3) - 10} size={12} math>(2,3)</T><T x={g.X(4) - 8} y={g.Y(5) - 10} size={12} math>(4,5)</T>
      <T x={292} y={70} size={15} o={b} math>m = 2/2 = 1</T><T x={292} y={104} size={15} c={C.violet} o={end} math>b = 1</T><T x={292} y={144} size={19} c={C.teal} o={end} math>y = x + 1</T>
    </g>
  );
}

function Balance({ s }) {
  const off = useP(s, 1, 1600), half = useP(s, 2, 1600), end = useP(s, 3);
  const box = (x, y, o = 1) => <g opacity={o}><rect x={x} y={y} width={30} height={30} rx={5} fill={C.violet} /><T x={x + 15} y={y + 20} c="#fff" math>x</T></g>;
  const ball = (x, y, o, k) => <circle key={k} cx={x} cy={y} r={7} fill={C.sun} opacity={o} />;
  return (
    <g>
      <polygon points="180,140 160,200 200,200" fill={C.slate} /><rect x={40} y={134} width={280} height={7} rx={3} fill={C.ink} />
      {box(58, 104)}{box(94, 104 - 60 * half, 1 - half)}
      {seq(3).map((i) => ball(136 + i * 14 - (i === 2 ? 22 : 0), 126 - (i === 2 ? 15 : 0) - 80 * off, 1 - off, `l${i}`))}
      {seq(11).map((i) => {
        const gone1 = i >= 8, gone2 = i >= 4 && i < 8;
        const x = 216 + (i % 4) * 20, y = 126 - Math.floor(i / 4) * 16;
        return ball(x, y - (gone1 ? 80 * off : gone2 ? 60 * half : 0), gone1 ? 1 - off : gone2 ? 1 - half : 1, `r${i}`);
      })}
      <T x={180} y={34} size={20} math o={1 - off}>2x + 3 = 11</T><T x={180} y={34} size={20} math o={off * (1 - half)}>2x = 8</T><T x={180} y={34} size={24} c={C.violet} math o={half}>x = 4</T>
      <T x={180} y={62} size={14} math c={C.grass} o={end}>2 · 4 + 3 = 11 ✓</T>
    </g>
  );
}

export function Center({ s }) {
  const v = [6, 2, 9, 3, 5], sorted = [3, 0, 4, 1, 2];
  const lev = useAnim(s === 1 || s === 2 ? 1 : 0, 1800), sort = useP(s, 3, 1600), pick = useP(s, 4), range = useP(s, 5);
  return (
    <g>
      <line x1={40} x2={320} y1={180} y2={180} stroke={C.ink} strokeWidth="1.5" />
      {v.map((h, i) => {
        const x = lerp(64 + i * 50, 64 + sorted[i] * 50, sort), H = lerp(h, 5, lev), rank = sorted[i], dim = pick * (rank === 2 ? 0 : 0.7);
        return <g key={i}><rect x={x} y={180 - H * 14} width={34} height={H * 14} rx={4} fill={rank === 2 && pick > 0.5 ? C.violet : C.teal} opacity={0.85 - dim + (range > 0.3 && (rank === 0 || rank === 4) ? 0.6 * range : 0)} /><T x={x + 17} y={196} math o={1}>{lev > 0.6 ? 5 : h}</T></g>;
      })}
      {lev > 0.02 && <Ln x1={44} y1={110} x2={318} y2={110} c={C.coral} dash="6 4" o={lev} />}
      <T x={180} y={28} size={16} c={C.coral} o={s === 2 ? lev : 0}>הממוצע: 5</T>
      <T x={180} y={28} size={16} c={C.violet} o={pick * (1 - range)}>החציון: 5</T>
      <T x={180} y={28} size={16} c={C.teal} o={range} >הטווח: 7</T>
      <T x={180} y={214} size={13} o={range} math>9 − 2 = 7</T>
    </g>
  );
}

/* ---------- ינואר ---------- */
function Cars({ s }) {
  const t = useAnim(s >= 2 ? 2 : s === 1 ? 1 : 0, 2400), eq = useP(s, 3);
  const X = (km) => 30 + km; // 300 ק"מ = 300 יחידות
  return (
    <g>
      <rect x={20} y={104} width={320} height={26} rx={6} fill={C.slate} /><line x1={26} x2={334} y1={117} y2={117} stroke="#fff" strokeDasharray="10 8" strokeWidth="2" />
      <Ln x1={X(0)} y1={150} x2={X(60 * t)} y2={150} c={C.sky} w={6} /><Ln x1={X(300)} y1={150} x2={X(300 - 90 * t)} y2={150} c={C.coral} w={6} />
      <g transform={`translate(${X(60 * t) - 14} 112) scale(-1 1)`}><text fontSize="28" textAnchor="middle" y="6">🚗</text></g>
      <text x={X(300 - 90 * t) + 14} y={118} fontSize="28" textAnchor="middle">🚙</text>
      <T x={60} y={76} size={13} c={C.sky}>60 קמ"ש</T><T x={300} y={76} size={13} c={C.coral}>90 קמ"ש</T>
      <T x={180} y={36} size={17}>{`עברו ${(Math.round(t * 10) / 10).toFixed(1)} שעות`}</T>
      <T x={X(30 * t)} y={170} size={13} c={C.sky} o={clamp(t)} math>{Math.round(60 * t)}</T><T x={X(300 - 45 * t)} y={170} size={13} c={C.coral} o={clamp(t)} math>{Math.round(90 * t)}</T>
      <T x={180} y={204} size={18} math o={eq}>60t + 90t = 300 , t = 2</T>
    </g>
  );
}

function Models({ s }) {
  const g = grid({ x0: 50, y0: 190, u: 24, nx: 11, ny: 7 });
  const f = (x) => 0.5 * x + 1, ln = useP(s, 1), inn = useP(s, 2), out = useP(s, 3, 1500), w = useP(s, 4);
  return (
    <g>
      <rect x={g.X(2)} y={g.Y(7)} width={g.X(6) - g.X(2)} height={g.Y(0) - g.Y(7)} fill={C.teal} opacity={0.1 * ln} />
      <Axes g={g} />
      <Ln x1={g.X(2)} y1={g.Y(f(2))} x2={g.X(6)} y2={g.Y(f(6))} p={ln} c={C.teal} w={3} /><Ln x1={g.X(6)} y1={g.Y(f(6))} x2={g.X(10)} y2={g.Y(f(10))} p={out} c={C.coral} w={3} dash="7 6" />
      {[2, 6].map((x) => <Dot key={x} x={g.X(x)} y={g.Y(f(x))} c={C.ink} r={6} />)}
      <Ln x1={g.X(4)} y1={g.Y(0)} x2={g.X(4)} y2={g.Y(3)} p={inn} c={C.violet} dash="4 3" /><Dot x={g.X(4)} y={g.Y(3)} c={C.violet} r={6} o={inn} />
      <Dot x={g.X(10)} y={g.Y(6)} r={6} o={out > 0.95 ? 1 : 0} />
      {w > 0.01 && <path d={`M${g.X(6)},${g.Y(4)} Q${g.X(8)},${g.Y(5.2)} ${g.X(10.5)},${g.Y(3)}`} fill="none" stroke={C.sun} strokeWidth="3" strokeDasharray="4 4" opacity={w} />}
      <T x={g.X(4)} y={36} size={12} c={C.violet} o={inn}>אינטרפולציה</T><T x={g.X(8.6)} y={g.Y(1)} size={12} c={C.coral} o={out}>אקסטרפולציה</T>
    </g>
  );
}

function Congruence({ s }) {
  const mk = useP(s, 1), go = useP(s, 2, 2400), ok = useP(s, 3);
  const A = [[0, 0], [90, 0], [28, -75]];
  const tf = (t) => `translate(${lerp(235, 45, t)} ${lerp(80, 170, t)}) rotate(${lerp(65, 0, t)})`;
  const marks = (
    <g opacity={mk} strokeWidth="3" fill="none">
      <path d="M45,-6 V6" stroke={C.coral} /><path d="M9,-40 L20,-35 M11,-46 L22,-41" stroke={C.coral} /><path d="M22,0 A22,22 0 0 0 8,-21" stroke={C.sun} />
    </g>
  );
  return (
    <g>
      <g transform="translate(45 170)"><polygon points={A.join(' ')} fill={C.teal} opacity="0.3" stroke={C.teal} strokeWidth="2.5" />{marks}</g>
      <g transform={tf(go)}><polygon points={A.join(' ')} fill={C.violet} opacity="0.3" stroke={C.violet} strokeWidth="2.5" />{marks}</g>
      <T x={262} y={110} size={17} o={ok}>מתכסים בדיוק!</T><T x={262} y={140} size={20} c={C.coral} o={ok}>צ.ז.צ</T>
      <T x={95} y={205} size={13} o={mk}>צלע, זווית שביניהן, צלע</T>
    </g>
  );
}

/* ---------- פברואר ---------- */
function Sides({ s }) {
  const u = 24, good = useP(s, 2), fold = useAnim(s === 0 ? 0 : 1, 2000), end = useP(s, 3);
  const a = lerp(3, 5, good), b = lerp(4, 6, good), c = 8, X0 = 84, Y0 = 165;
  const meet = a + b > c;
  const A = meet ? Math.acos(clamp((a * a + c * c - b * b) / (2 * a * c))) : 0, B = meet ? Math.acos(clamp((b * b + c * c - a * a) / (2 * b * c))) : 0;
  const aa = lerp(rad(100), A, fold), bb = lerp(rad(100), B, fold);
  const P = [X0 + a * u * Math.cos(aa), Y0 - a * u * Math.sin(aa)], Q = [X0 + c * u - b * u * Math.cos(bb), Y0 - b * u * Math.sin(bb)];
  return (
    <g>
      {meet && fold > 0.98 && <polygon points={`${X0},${Y0} ${X0 + c * u},${Y0} ${P}`} fill={C.grass} opacity={0.18 * good} />}
      <Ln x1={X0} y1={Y0} x2={X0 + c * u} y2={Y0} c={C.ink} w={5} /><Ln x1={X0} y1={Y0} x2={P[0]} y2={P[1]} c={C.sky} w={5} /><Ln x1={X0 + c * u} y1={Y0} x2={Q[0]} y2={Q[1]} c={C.coral} w={5} />
      <Dot x={P[0]} y={P[1]} c={C.sky} /><Dot x={Q[0]} y={Q[1]} c={C.coral} />
      <T x={180} y={190} math>8</T>
      <T x={180} y={34} size={18} math o={s < 2 ? 1 : 0}>3 + 4 &lt; 8</T><T x={180} y={34} size={18} math o={good} c={C.grass}>5 + 6 &gt; 8 ✓</T>
      <T x={180} y={212} size={13} o={end}>שתי הקצרות יחד חייבות להיות ארוכות מהארוכה</T>
    </g>
  );
}

function System({ s }) {
  const g = grid({ x0: 50, y0: 195, u: 24, nx: 7, ny: 7 });
  const a = useP(s, 0), b = useP(s, 1, 1500), hit = useP(s, 2), end = useP(s, 3);
  return (
    <g>
      <Axes g={g} /><Line g={g} m={1} b={1} p={a} c={C.sky} /><Line g={g} m={-1} b={5} p={b} c={C.coral} />
      <circle cx={g.X(2)} cy={g.Y(3)} r={6 + 10 * hit} fill="none" stroke={C.violet} strokeWidth="3" opacity={hit} /><Dot x={g.X(2)} y={g.Y(3)} c={C.violet} r={6} o={hit} />
      <T x={290} y={50} c={C.sky} math size={16}>y = x + 1</T><T x={290} y={78} c={C.coral} math size={16} o={b}>y = −x + 5</T><T x={290} y={116} c={C.violet} size={19} math o={hit}>(2 , 3)</T>
      <T x={290} y={154} size={14} math c={C.sky} o={end}>2 + 1 = 3 ✓</T><T x={290} y={178} size={14} math c={C.coral} o={end}>−2 + 5 = 3 ✓</T>
    </g>
  );
}

/* ---------- מרץ ---------- */
function Exterior({ s }) {
  // A(110,45) B(50,165) C(210,165): זוויות מחושבות מהקואורדינטות
  const A = [120, 45], B = [50, 165], K = [210, 165];
  const ang = (p, q) => (Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI;
  const b1 = ang(B, A), c1 = ang(K, A), al = 180 - b1 - (180 - c1);
  const ext = useP(s, 1), mvB = useP(s, 2, 1700), mvA = useP(s, 3, 1700), end = useP(s, 4);
  const deg = (v) => `${Math.round(v)}°`;
  const a0A = 360 - (180 - b1); // כיוון הצלע AB מתוך A
  return (
    <g>
      <polygon points={`${A} ${B} ${K}`} fill="rgba(13,110,110,0.06)" stroke={C.teal} strokeWidth="2.5" />
      <Ln x1={K[0]} y1={K[1]} x2={330} y2={165} p={ext} c={C.ink} dash="6 5" />
      <Wedge x={K[0]} y={K[1]} r={44} a0={0} a1={c1} c={C.sun} o={0.25 * ext} />
      <Wedge x={B[0]} y={B[1]} a0={0} a1={b1} c={C.sky} /><Wedge x={A[0]} y={A[1]} a0={a0A} a1={a0A + al} c={C.coral} />
      <Wedge x={lerp(B[0], K[0], mvB)} y={165} r={30} a0={0} a1={b1} c={C.sky} o={0.65 * clamp(mvB * 4)} />
      <Wedge x={lerp(A[0], K[0], mvA)} y={lerp(A[1], K[1], mvA)} r={30} a0={lerp(a0A - 360, b1, mvA)} a1={lerp(a0A - 360, b1, mvA) + al} c={C.coral} o={0.65 * clamp(mvA * 4)} />
      <T x={92} y={156} size={12} math>{deg(b1)}</T><T x={A[0] + 2} y={88} size={12} math>{deg(al)}</T>
      <T x={276} y={60} size={15} c={C.ink} o={ext}>זווית חיצונית</T>
      <T x={276} y={204} size={17} math o={end}>{`${Math.round(b1)}° + ${Math.round(al)}° = ${Math.round(c1)}°`}</T>
    </g>
  );
}

function Isosceles({ s }) {
  const med = useP(s, 1), fold = useAnim(s === 2 ? 1 : 0, 2200), end = useP(s, 3);
  const k = 1 - 2 * fold;
  return (
    <g>
      <polygon points="180,25 100,175 180,175" fill={C.teal} opacity="0.25" stroke={C.teal} strokeWidth="2.5" />
      <g transform={`translate(180 0) scale(${k} 1)`}><polygon points="0,25 80,175 0,175" fill={C.violet} opacity="0.3" stroke={C.violet} strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></g>
      <Ln x1={180} y1={25} x2={180} y2={175} p={med} c={C.coral} w={3.5} />
      <Wedge x={100} y={175} a0={0} a1={62} c={C.sky} o={0.5 * clamp(med + end)} />{fold < 0.05 && <Wedge x={260} y={175} a0={118} a1={180} c={C.sky} o={0.5 * clamp(med + end)} />}
      <rect x={180} y={163} width={12} height={12} fill="none" stroke={C.coral} strokeWidth="2" opacity={end} />
      <g opacity={end}><path d="M140,169 V181 M220,169 V181" stroke={C.ink} strokeWidth="3" /><Wedge x={180} y={25} r={34} a0={242} a1={270} c={C.sun} /><Wedge x={180} y={25} r={34} a0={270} a1={298} c={C.sun} /></g>
      <T x={308} y={70} size={13} o={end}>חוצה זווית</T><T x={308} y={100} size={13} o={end}>גובה</T><T x={308} y={130} size={13} o={end}>תיכון</T>
      <T x={180} y={205} size={13} o={end}>קטע אחד, שלושה תפקידים</T>
    </g>
  );
}

function Similar({ s }) {
  const k = useAnim(s >= 1 ? 2 : 1, 2000), till = useP(s, 2, 2200), end = useP(s, 3);
  const tri = (x, y, z) => `${x},${y} ${x + 56 * z},${y} ${x + 16 * z},${y - 44 * z}`;
  const cells = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]];
  return (
    <g>
      <polygon points={tri(36, 175, 1)} fill={C.sky} opacity="0.5" stroke={C.sky} strokeWidth="2.5" />
      <polygon points={tri(150, 175, k)} fill={C.coral} opacity={0.35 * (1 - till * 0.6)} stroke={C.coral} strokeWidth="2.5" />
      {cells.map(([a, b, flip], i) => {
        const o = clamp(till * 4 - i);
        const x = 150 + a * 56 + b * 16, y = 175 - b * 44;
        const pts = flip ? `${150 + 56},175 ${150 + 16},131 ${150 + 72},131` : tri(x, y, 1);
        return <polygon key={i} points={pts} fill={[C.sky, C.sun, C.violet, C.teal][i]} opacity={0.6 * o} stroke="#fff" strokeWidth="1.5" />;
      })}
      <T x={64} y={192} math>5</T><T x={150 + 28 * k} y={192} math c={C.coral}>{k > 1.95 ? 10 : ''}</T>
      <T x={64} y={210} size={12} math o={clamp(k - 1)}>k = 2</T>
      <T x={308} y={70} size={14} c={C.coral} o={clamp(k - 1)}>צלעות: פי 2</T><T x={308} y={98} size={14} c={C.violet} o={end}>שטח: פי 4</T><T x={308} y={124} size={15} math o={end}>2² = 4</T>
    </g>
  );
}

const CONV = [0.6, 0.5, 0.4, 0.42, 0.36, 0.24, 0.26, 0.33, 0.34, 0.31, 0.28, 0.29, 0.31, 0.305, 0.3, 0.298, 0.302, 0.3];
function Probability({ s }) {
  const red = useP(s, 1), fr = useP(s, 2), conv = useP(s, 3, 3500);
  const gx = (i) => 190 + i * 9, gy = (v) => 185 - v * 180, last = conv * (CONV.length - 1);
  const pts = CONV.filter((_, i) => i <= last).map((v, i) => `${gx(i)},${gy(v)}`).join(' ');
  return (
    <g>
      <path d="M30,80 Q20,190 85,190 Q150,190 140,80 Z" fill={C.grid} stroke={C.slate} strokeWidth="2" />
      {seq(10).map((i) => { const isRed = i % 3 === 0 && i < 9; return <circle key={i} cx={54 + (i % 4) * 21 + (i >= 8 ? 21 : 0)} cy={162 - Math.floor(i / 4) * 27} r={9.5 + (isRed ? 1.5 * red : 0)} fill={isRed ? C.coral : C.sky} opacity={isRed ? 1 : 1 - 0.65 * red} />; })}
      <g opacity={fr}><T x={60} y={36} size={13} c={C.coral}>3 אדומים</T><line x1={26} x2={94} y1={42} y2={42} stroke={C.ink} strokeWidth="2" /><T x={60} y={58} size={13}>10 כדורים</T><T x={122} y={47} size={17} math>= 0.3</T></g>
      <g opacity={clamp(conv * 6)}>
        <line x1={186} x2={346} y1={185} y2={185} stroke={C.ink} /><line x1={186} x2={186} y1={60} y2={185} stroke={C.ink} /><Ln x1={186} y1={gy(0.3)} x2={346} y2={gy(0.3)} c={C.coral} dash="6 4" w={2} />
        <polyline points={pts} fill="none" stroke={C.teal} strokeWidth="3" /><T x={332} y={gy(0.3) + 17} size={12} c={C.coral} math>0.3</T><T x={266} y={203} size={12} w={500}>מספר הניסיונות</T><T x={266} y={52} size={12} w={500}>שכיחות יחסית של אדום</T>
      </g>
    </g>
  );
}

/* ---------- אפריל–מאי ---------- */
function Solutions({ s }) {
  const g = grid({ x0: 50, y0: 195, u: 24, nx: 7, ny: 7 });
  const mm = useAnim([-0.5, 1, 1, 1][s], 2000), b = useAnim([5.5, 4, 1, 1][s], 2000), one = useAnim(s === 0 ? 1 : 0), par = useAnim(s === 1 ? 1 : 0), same = useP(s, 2);
  const x = Math.abs(1 - mm) > 0.02 ? (b - 1) / (1 - mm) : -1;
  return (
    <g>
      <Axes g={g} /><Line g={g} m={1} b={1} c={C.sky} /><Line g={g} m={mm} b={b} c={C.coral} dash={same > 0.9 ? '9 9' : undefined} />
      {x > 0 && x < 6 && <Dot x={g.X(x)} y={g.Y(x + 1)} c={C.violet} r={7} />}
      <T x={292} y={60} size={13} o={one}>שיפועים שונים</T><T x={292} y={88} size={18} c={C.violet} o={one}>פתרון אחד</T>
      <T x={292} y={60} size={13} o={par}>אותו שיפוע</T><T x={292} y={88} size={18} c={C.coral} o={par}>אין פתרון</T>
      <T x={292} y={60} size={13} o={same}>אותו ישר בדיוק</T><T x={292} y={88} size={18} c={C.teal} o={same}>אינסוף פתרונות</T>
    </g>
  );
}

function Box3D({ s }) {
  const A = [70, 165], B = [210, 165], D = [130, 125], E = [270, 125], up = 85;
  const base = useP(s, 1), dg = useP(s, 1, 1500), tri = useP(s, 2), sp = useP(s, 2, 1700), end = useP(s, 3);
  const e = (p, q, dash) => <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.teal} strokeWidth="2" strokeDasharray={dash} />;
  const u = (p) => [p[0], p[1] - up];
  return (
    <g>
      <polygon points={`${A} ${B} ${E} ${D}`} fill={C.sky} opacity={0.08 + 0.2 * base} /><polygon points={`${A} ${E} ${u(E)}`} fill={C.sun} opacity={0.3 * tri} />
      {e(A, B)}{e(B, E)}{e(A, D, '4 4')}{e(D, E, '4 4')}{e(u(A), u(B))}{e(u(B), u(E))}{e(u(A), u(D))}{e(u(D), u(E))}{e(A, u(A))}{e(B, u(B))}{e(E, u(E))}{e(D, u(D), '4 4')}
      <Ln x1={A[0]} y1={A[1]} x2={E[0]} y2={E[1]} p={dg} c={C.sky} w={4} /><Ln x1={E[0]} y1={E[1]} x2={E[0]} y2={E[1] - up} p={tri} c={C.violet} w={4} /><Ln x1={A[0]} y1={A[1]} x2={E[0]} y2={E[1] - up} p={sp} c={C.coral} w={4.5} />
      <T x={140} y={182} math>4</T><T x={252} y={152} math>3</T><T x={286} y={84} math c={C.violet}>12</T>
      <T x={184} y={160} math c={C.sky} o={dg}>5</T><T x={150} y={100} math c={C.coral} size={17} o={end}>13</T>
      <T x={90} y={208} size={13} math c={C.sky} o={dg}>3² + 4² = 5²</T><T x={256} y={208} size={13} math c={C.coral} o={end}>5² + 12² = 13²</T>
    </g>
  );
}

function Inequality({ s }) {
  const X = (n) => 180 + n * 28, ray = useAnim(s === 0 || s === 1 ? 1 : 0, 1500), flip = useP(s, 3, 2400), num = useP(s, 2), end = useP(s, 4);
  const sign = lerp(1, -1, flip), y = (d) => 110 - Math.sin(Math.PI * flip) * d;
  return (
    <g>
      <line x1={18} x2={342} y1={110} y2={110} stroke={C.ink} strokeWidth="2" />
      {seq(11).map((i) => <g key={i}><line x1={X(i - 5)} x2={X(i - 5)} y1={105} y2={115} stroke={C.ink} /><T x={X(i - 5)} y={132} size={12} w={500} math>{String(i - 5).replace('-', '−')}</T></g>)}
      <Ln x1={X(2)} y1={110} x2={338} y2={110} p={ray * (s >= 1 || ray < 1 ? 1 : 1)} c={C.teal} w={6} o={ray} />
      <circle cx={X(2)} cy={110} r={7} fill="#fbfaf7" stroke={C.teal} strokeWidth="3" opacity={ray} />
      <T x={180} y={50} size={20} math c={C.teal} o={ray}>x &gt; 2</T>
      <Dot x={X(1 * sign)} y={y(30)} c={C.sky} r={9} o={num} /><Dot x={X(4 * sign)} y={y(60)} c={C.coral} r={9} o={num} />
      <T x={180} y={50} size={20} math o={num * (1 - flip)}>1 &lt; 4</T><T x={180} y={50} size={20} math c={C.coral} o={flip}>−1 &gt; −4</T>
      <T x={180} y={180} size={15} o={flip * (1 - end)}>כפלנו ב-(1−), והסדר התהפך</T>
      <T x={180} y={180} size={18} math o={end}>−2x &lt; 6   ⟹   x &gt; −3</T>
    </g>
  );
}

function Shop({ s }) {
  const sec = useP(s, 1), go = useP(s, 2, 1800), end = useP(s, 3);
  const it = (e, x, y, o = 1) => <text x={x} y={y} fontSize="34" textAnchor="middle" opacity={o}>{e}</text>;
  return (
    <g>
      {it('🍕', 70, 70)}{it('🍕', 120, 70, 1 - go * 0.85)}{it('🥤', 170, 70, 1 - go * 0.85)}<T x={262} y={66} size={20} math>= 58</T>
      <g opacity={sec}>{it('🍕', 120, 140 - 70 * go, 1 - go)}{it('🥤', 170, 140 - 70 * go, 1 - go)}<T x={262} y={136} size={20} math>= 33</T></g>
      <Ln x1={98} y1={58} x2={192} y2={58} p={go} c={C.coral} w={4} />
      <T x={24} y={136} size={24} c={C.coral} o={go} math>−</T>
      <line x1={40} x2={320} y1={160} y2={160} stroke={C.ink} strokeWidth="2" opacity={go} />
      <g opacity={end}>{it('🍕', 70, 202)}<T x={262} y={198} size={22} c={C.teal} math>= 25</T></g>
    </g>
  );
}

/* ---------- העשרה ---------- */
function Sqrt({ s }) {
  const side = useAnim([2, 3, Math.sqrt(5), Math.sqrt(5)][s], 1800), end = useP(s, 3), u = 42, X = (n) => 40 + (n * 280) / 4;
  return (
    <g>
      <rect x={40} y={150 - side * u} width={side * u} height={side * u} fill={C.violet} opacity="0.35" stroke={C.violet} strokeWidth="2.5" />
      <T x={40 + (side * u) / 2} y={154 - (side * u) / 2} size={15}>{`שטח ${Math.round(side * side * 10) / 10}`}</T>
      <line x1={30} x2={335} y1={185} y2={185} stroke={C.ink} strokeWidth="2" />{seq(5).map((n) => <g key={n}><line x1={X(n)} x2={X(n)} y1={180} y2={190} stroke={C.ink} /><T x={X(n)} y={205} size={12} w={500} math>{n}</T></g>)}
      <Dot x={X(side)} y={185} c={C.coral} r={7} />
      <T x={258} y={60} size={14}>אורך הצלע</T><T x={258} y={88} size={22} c={C.coral} math>{end > 0.5 ? '√5 = 2.236067…' : s === 2 ? '?' : (Math.round(side * 100) / 100).toString()}</T>
      <T x={258} y={118} size={13} o={end}>לא נגמר ולא חוזר על עצמו</T>
    </g>
  );
}
function Foil({ s }) {
  const top = useP(s, 1), low = useP(s, 2), o = [clamp(top * 2), clamp(top * 2 - 1), clamp(low * 2), clamp(low * 2 - 1)];
  const end = useP(s, 3), x0 = 60, y0 = 40, X = 90, a = 36, b = 54;
  const R = [[x0, y0, X, X, C.violet, 'x²'], [x0 + X, y0, b, X, C.sky, '3x'], [x0, y0 + X, X, a, C.coral, '2x'], [x0 + X, y0 + X, b, a, C.sun, '6']];
  return (
    <g>
      <rect x={x0} y={y0} width={X + b} height={X + a} fill="#fff" stroke={C.ink} strokeWidth="2" />
      {R.map(([x, y, w, h, c, t], i) => <g key={t} opacity={o[i]}><rect x={x} y={y} width={w} height={h} fill={c} opacity="0.4" stroke={c} strokeWidth="2" /><T x={x + w / 2} y={y + h / 2 + 5} math>{t}</T></g>)}
      <T x={x0 + X / 2} y={32} math>x</T><T x={x0 + X + b / 2} y={32} math>3</T><T x={44} y={y0 + X / 2 + 5} math>x</T><T x={44} y={y0 + X + a / 2 + 5} math>2</T>
      <T x={285} y={70} size={16} math>(x+2)(x+3)</T><T x={285} y={110} size={14} math o={end}>x² + 3x + 2x + 6</T><T x={285} y={144} size={17} math c={C.teal} o={end}>x² + 5x + 6</T>
    </g>
  );
}
function Factor({ s }) {
  const t = useP(s, 1, 2000), lab = useP(s, 2), end = useP(s, 3);
  return (
    <g>
      {seq(6).map((i) => { const r = Math.floor(i / 2), k = i % 2; return <g key={`x${i}`} transform={`translate(${lerp(24 + i * 34, 50 + k * 46, t)} ${lerp(50, 50 + r * 44, t)})`}><rect width={30} height={34} rx={5} fill={C.violet} /><T x={15} y={22} c="#fff" math>x</T></g>; })}
      {seq(9).map((i) => { const r = Math.floor(i / 3), k = i % 3; return <circle key={`o${i}`} cx={lerp(238 + (i % 5) * 20, 154 + k * 22, t)} cy={lerp(58 + Math.floor(i / 5) * 20, 67 + r * 44, t)} r={8} fill={C.sun} />; })}
      <T x={180} y={28} size={18} math>6x + 9</T>
      <T x={270} y={90} size={14} o={lab}>3 שורות שוות</T><T x={270} y={116} size={14} o={lab} math>2x + 3</T><T x={270} y={158} size={20} c={C.teal} math o={end}>= 3(2x + 3)</T>
    </g>
  );
}

export const SCENES8 = {
  'g8-ratio-proportion-scale': { Draw: Ratio, steps: [m`מחלקים $100$ ש"ח בין שני חברים **ביחס $2:3$**. איך יודעים כמה מקבל כל אחד?`, m`$2+3=5$, אז מחלקים את הסכום ל-$5$ חלקים שווים. כל חלק: $100:5=20$ ש"ח.`, m`חבר אחד מקבל $2$ חלקים, והשני $3$ חלקים.`, m`$40$ ש"ח ו-$60$ ש"ח. **קודם מוצאים כמה שווה חלק אחד**, ואז כופלים.`] },
  'g8-parallel-angles': { Draw: Parallel, steps: [m`שני ישרים מקבילים, וישר שלישי שחותך את שניהם.`, m`מודדים זווית אחת ליד הישר העליון: $55°$.`, m`מחליקים אותה לאורך החותך עד הישר התחתון. היא מתאימה בדיוק! אלה זוויות **מתאימות**, והן שוות.`, m`מסובבים את הזווית העליונה לצד השני שלה. עכשיו שתי הזוויות בין הישרים, בצורת **Z**: אלה זוויות **מתחלפות**, וגם הן שוות.`, m`ובאותו צד של החותך? הזוויות **החד-צדדיות** משלימות ל-$180°$.`] },
  'g8-percent': { Draw: Percent, steps: [m`אחוז הוא חלק מתוך $100$. לכן מחלקים את השלם, $200$ ש"ח, ל-$100$ משבצות.`, m`$30\%$ הם פשוט $30$ משבצות מתוך המאה.`, m`כמה שווה משבצת אחת? $200:100=2$ ש"ח.`, m`$30$ משבצות של $2$ ש"ח הן $60$ ש"ח. לכן $30\%$ מ-$200$ הם $60$.`] },
  'g8-pythagoras': { Draw: Pythagoras, steps: [m`משולש **ישר-זווית** עם ניצבים $3$ ו-$4$. הצלע הארוכה, מול הזווית הישרה, נקראת **יתר**.`, m`בונים ריבוע על הניצב הקצר: $3\cdot3=9$ משבצות.`, m`בונים ריבוע על הניצב השני: $4\cdot4=16$ משבצות.`, m`עכשיו מעבירים את **כל** המשבצות אל הצד של היתר…`, m`והן ממלאות בדיוק ריבוע של $5\cdot5$! לכן $3^2+4^2=5^2$. זה **משפט פיתגורס**.`] },
  'g8-circle': { Draw: Circle, steps: [m`**רדיוס** $r$ הוא המרחק מהמרכז אל המעגל.`, m`**קוטר** חוצה את המעגל דרך המרכז, ואורכו $2r$.`, m`נפרוס את המעגל לקו ישר. הקוטר נכנס בו $3$ פעמים ועוד קצת, תמיד! המספר הזה הוא $\pi\approx3.14$. לכן **ההיקף** הוא $2\pi r$.`, m`ומה השטח? חותכים את העיגול לפרוסות דקות ומסדרים אותן לסירוגין.`, m`קיבלנו כמעט מלבן: צלע אחת היא חצי היקף, $\pi r$, והשנייה היא $r$. לכן **השטח** הוא $\pi r^2$.`] },
  'g8-cylinder-cone': { Draw: Cylinder, steps: [m`**גליל**, כמו קופסת שימורים. מאילו צורות הוא עשוי?`, m`מורידים את המכסה ואת התחתית: **שני עיגולים** ברדיוס $r$.`, m`חותכים את הדופן ופורסים: יוצא **מלבן**! צלע אחת היא הגובה $h$, והשנייה היא היקף העיגול, $2\pi r$.`, m`עכשיו **חרוט** עם אותו בסיס ואותו גובה. כמה פעמים צריך למלא אותו כדי למלא את הגליל?`, m`בדיוק **שלוש**. לכן נפח החרוט הוא שליש מנפח הגליל: $\dfrac{\pi r^2h}{3}$.`] },
  'g8-frequency': { Draw: Frequency, steps: [m`$20$ תלמידים בחרו ספורט אהוב. כל נקודה היא תלמיד. מבולגן, נכון?`, m`מסדרים כל בחירה בעמודה משלה.`, m`סופרים כל עמודה. המספר הוא ה**שכיחות**.`, m`מחלקים כל שכיחות ב-$20$ ומקבלים **שכיחות יחסית**. כדורגל: $\frac{8}{20}=40\%$. הסכום תמיד $100\%$.`] },
  'g8-transformations': { Draw: Transform, steps: [m`משולש במערכת צירים. נזיז אותו בשלוש דרכים, ונראה מה משתנה.`, m`**הזזה:** כל הנקודות זזות אותו מרחק ובאותו כיוון.`, m`**שיקוף:** הציר הוא מראה. כל נקודה עוברת לצד השני ונשארת באותו מרחק ממנו.`, m`**סיבוב:** כל הצורה מסתובבת סביב נקודה אחת. כאן $180°$ סביב הראשית.`, m`בכל שלוש הדרכים המשולש נשאר **חופף** למקורי: אותם אורכים ואותן זוויות.`] },
  'g8-functions-intro': { Draw: FunctionScene, steps: [m`**פונקציה** היא כמו מכונה: מכניסים $3$, המכונה כופלת ב-$2$ ומוסיפה $1$, ויוצא $7$.`, m`מכניסים עוד מספרים ורושמים **בטבלה**.`, m`כל שורה בטבלה הופכת ל**נקודה** במערכת צירים.`, m`מחברים את הנקודות ומקבלים **גרף**. המילים, הנוסחה, הטבלה והגרף מתארים את אותה פונקציה.`] },
  'g8-rate-of-change': { Draw: Slope, steps: [m`הולכים על הישר משמאל לימין, כמו על שביל בהר.`, m`עושים **צעד אחד ימינה**…`, m`וכדי לחזור לישר צריך לעלות **$2$ למעלה**.`, m`בכל צעד קורה אותו דבר. לכן הקצב **אחיד**, והגרף ישר.`, m`השיפוע הוא העלייה חלקי הצעד: $m=\frac{2}{1}=2$.`] },
  'g8-linear-fn': { Draw: LinearFn, steps: [m`הישר $y=mx+b$. שני מספרים קובעים אותו: $m$ ו-$b$.`, m`**מגדילים את $m$:** הישר נעשה תלול יותר.`, m`**$m$ שלילי:** הישר יורד. שימו לב, הנקודה על ציר $y$ לא זזה.`, m`**מגדילים את $b$:** כל הישר עולה למעלה, והתלילות נשארת.`, m`**$b$ שלילי:** הישר חותך את ציר $y$ מתחת לראשית. $m$ הוא הכיוון, ו-$b$ הוא נקודת ההתחלה.`] },
  'g8-linear-eq-of-line': { Draw: EqOfLine, steps: [m`יש לנו רק שתי נקודות. איך מוצאים את המשוואה של הישר?`, m`קודם **השיפוע**: $2$ ימינה, $2$ למעלה. $m=\frac22=1$.`, m`ממשיכים את הישר עד שהוא פוגש את ציר $y$.`, m`הוא חותך ב-$1$, ולכן $b=1$. המשוואה: $y=x+1$. (אפשר גם בלי ציור: מציבים נקודה ומוצאים את $b$.)`] },
  'g8-equations': { Draw: Balance, steps: [m`משוואה היא **מאזניים**. בצד אחד שתי קופסאות $x$ ו-$3$ כדורים, ובצד השני $11$ כדורים.`, m`מורידים $3$ כדורים **משני הצדדים**. המאזניים נשארים מאוזנים.`, m`שתי קופסאות שוות $8$. מחלקים את שני הצדדים ל-$2$: כל קופסה שווה $4$.`, m`**תמיד בודקים:** מציבים $4$ במשוואה המקורית, ומקבלים $11$.`] },
  'g8-stats-prob': { Draw: Center, steps: [m`לחמישה ילדים יש $6,2,9,3,5$ קלפים. איך מתארים את כולם במספר אחד?`, m`**ממוצע:** מי שיש לו הרבה נותן למי שיש לו מעט, עד שלכולם יש אותו דבר.`, m`יש $25$ קלפים ל-$5$ ילדים, ולכן לכל אחד יוצא $5$.`, m`**חציון:** חוזרים לנתונים המקוריים, ומסדרים מהקטן לגדול.`, m`לוקחים את זה שעומד בדיוק באמצע: $5$.`, m`**טווח:** הגדול ביותר פחות הקטן ביותר, $9-2=7$. הוא מראה כמה הנתונים מפוזרים.`] },
  'g8-word-problems': { Draw: Cars, steps: [m`המרחק בין שתי ערים הוא $300$ ק"מ. שתי מכוניות יוצאות זו לקראת זו. מתי ייפגשו?`, m`אחרי שעה: אחת עברה $60$ ק"מ, והשנייה $90$ ק"מ. **יחד** $150$ ק"מ.`, m`אחרי עוד שעה הן נפגשות. הדרכים של שתיהן יחד ממלאות את כל המרחק.`, m`וזו בדיוק **המשוואה**: $60t+90t=300$. לכן $150t=300$, ו-$t=2$ שעות.`] },
  'g8-data-models': { Draw: Models, steps: [m`יש לנו רק שתי מדידות.`, m`אם מניחים שהשינוי אחיד, אפשר לחבר אותן בקו ישר.`, m`**אינטרפולציה:** מעריכים ערך **בין** המדידות, על הקו.`, m`**אקסטרפולציה:** ממשיכים את הקו **מעבר** למדידות.`, m`אבל זהירות! מחוץ לתחום שמדדנו, המציאות יכולה להשתנות. ככל שמתרחקים, סומכים פחות.`] },
  'g8-congruence': { Draw: Congruence, steps: [m`שני משולשים בכיוונים שונים. האם הם זהים?`, m`יודעים רק שלושה דברים: שתי צלעות שוות, וגם **הזווית שביניהן** שווה.`, m`מזיזים ומסובבים את הסגול אל הירוק…`, m`הם מתכסים בדיוק. שלושה נתונים נכונים מספיקים! זה משפט החפיפה **צ.ז.צ**.`] },
  'g8-triangle-sides': { Draw: Sides, steps: [m`צלע אחת באורך $8$, ובקצותיה שני מקלות באורך $3$ ו-$4$. האם ייסגר משולש?`, m`משכיבים אותם זה לקראת זה… והם **לא מגיעים** להיפגש. $3+4$ קטן מ-$8$.`, m`מאריכים ל-$5$ ו-$6$. עכשיו הם נפגשים, כי $5+6$ גדול מ-$8$.`, m`זה הכלל: **סכום של כל שתי צלעות גדול מהשלישית**.`] },
  'g8-equations-system': { Draw: System, steps: [m`למשוואה $y=x+1$ יש אינסוף פתרונות. כל נקודה על הישר היא פתרון.`, m`גם למשוואה השנייה יש ישר משלה.`, m`רק נקודה אחת נמצאת **על שני הישרים יחד**: $(2,3)$. זה הפתרון של המערכת.`, m`בודקים: $x=2$, $y=3$ מתאים לשתי המשוואות.`] },
  'g8-exterior-angle': { Draw: Exterior, steps: [m`משולש. נסתכל על שתי הזוויות הצבועות.`, m`ממשיכים את הצלע התחתונה. הזווית שנוצרת בחוץ נקראת **זווית חיצונית**.`, m`מעתיקים אליה את הזווית הכחולה…`, m`ואחריה את האדומה…`, m`הן ממלאות אותה בדיוק! **זווית חיצונית שווה לסכום שתי הזוויות הפנימיות הרחוקות ממנה.**`] },
  'g8-triangle-median-isosceles': { Draw: Isosceles, steps: [m`משולש **שווה-שוקיים**: שתי צלעות שוות.`, m`מורידים קו מהקודקוד העליון לאמצע הבסיס: זה **תיכון**.`, m`מקפלים את המשולש לאורך הקו. שני החצאים מתכסים בדיוק!`, m`לכן זוויות הבסיס שוות, והקו הזה הוא גם **תיכון**, גם **גובה** וגם **חוצה זווית**.`] },
  'g8-similarity': { Draw: Similar, steps: [m`משולש קטן, ולידו עותק שלו.`, m`מגדילים את העותק פי $2$. הזוויות לא השתנו, וכל צלע גדלה פי $2$. אלה משולשים **דומים**, ו**יחס הדמיון** הוא $2$.`, m`ומה קרה לשטח? ננסה למלא את הגדול במשולשים קטנים.`, m`נכנסו **ארבעה**. האורך גדל פי $2$, והשטח פי $2^2=4$.`] },
  'g8-probability': { Draw: Probability, steps: [m`בשקית $10$ כדורים. מוציאים אחד בלי להסתכל. מה הסיכוי לאדום?`, m`סופרים את **הרצויים**: $3$ כדורים אדומים.`, m`מחלקים **בכל** הכדורים: $\frac{3}{10}=0.3$. זו ההסתברות.`, m`ובמציאות? בהתחלה התוצאות קופצות. אחרי הרבה ניסיונות, השכיחות היחסית מתקרבת ל-$0.3$.`] },
  'g8-system-solutions': { Draw: Solutions, steps: [m`לישרים שיפועים שונים, ולכן הם נחתכים **פעם אחת**: פתרון אחד.`, m`מסובבים ישר אחד עד שהשיפועים שווים. עכשיו הם **מקבילים** ולא ייפגשו: אין פתרון.`, m`ואם גם $b$ שווה? הישרים מתלכדים, וכל נקודה משותפת: **אינסוף פתרונות**.`] },
  'g8-pythagoras-3d': { Draw: Box3D, steps: [m`תיבה שמידותיה $3$, $4$ ו-$12$. מה אורך המקל הארוך ביותר שנכנס בה, מפינה לפינה?`, m`קודם **אלכסון הרצפה**: פיתגורס עם $3$ ו-$4$ נותן $5$.`, m`עכשיו יש משולש ישר-זווית חדש, עומד: האלכסון $5$, והגובה $12$.`, m`פיתגורס שוב: $5^2+12^2=169$, ולכן **האלכסון המרחבי** הוא $13$.`] },
  'g8-linear-inequalities': { Draw: Inequality, steps: [m`$x>2$ הוא לא מספר אחד, אלא **כל המספרים** שימינה מ-$2$.`, m`העיגול ריק, כי $2$ עצמו לא נכלל. ב-$\ge$ העיגול מלא.`, m`עכשיו שימו לב למשהו מוזר. $1$ קטן מ-$4$.`, m`כופלים את שניהם ב-$(-1)$. הם קופצים לצד השני, ו**הסדר מתהפך**: $-1$ גדול מ-$-4$.`, m`לכן: כשכופלים או מחלקים אי-שוויון **במספר שלילי, הופכים את הסימן**.`] },
  'g8-system-word-problems': { Draw: Shop, steps: [m`שתי פיצות ושתייה עולות $58$ ש"ח.`, m`פיצה ושתייה עולות $33$ ש"ח. כמה עולה פיצה?`, m`מורידים את הקנייה השנייה מהראשונה. פיצה אחת ושתייה אחת מתבטלות…`, m`ונשארת **פיצה אחת**: $58-33=25$ ש"ח. בדיוק כמו לחסר שתי משוואות.`] },
  'g8-irrational-numbers': { Draw: Sqrt, steps: [m`לריבוע ששטחו $4$ יש צלע באורך $2$. לכן $\sqrt4=2$.`, m`לריבוע ששטחו $9$ יש צלע באורך $3$. לכן $\sqrt9=3$.`, m`ומה הצלע של ריבוע ששטחו $5$? משהו בין $2$ ל-$3$.`, m`$\sqrt5=2.236067\ldots$ הספרות לא נגמרות ולא חוזרות במחזור. זה מספר **אי-רציונלי**.`] },
  'g8-algebra-technique': { Draw: Foil, steps: [m`$(x+2)(x+3)$ הוא שטח של מלבן שצלעותיו $x+2$ ו-$x+3$.`, m`מחלקים אותו לחלקים. $x$ כפול $x$, ו-$x$ כפול $3$…`, m`ואז $2$ כפול $x$, ו-$2$ כפול $3$. **כל איבר כפול כל איבר.**`, m`מחברים את ארבעת החלקים: $x^2+5x+6$.`] },
  'g8-factoring': { Draw: Factor, steps: [m`$6x+9$: שש קופסאות של $x$, ותשעה כדורים.`, m`מנסים לסדר הכול בשורות שוות.`, m`יצאו $3$ שורות, ובכל שורה $2x+3$.`, m`לכן $6x+9=3(2x+3)$. $3$ הוא **הגורם המשותף**.`] },
};
