import { Link } from 'react-router-dom';
import { getTopicById } from '../data/curriculum';
import { setsFor } from '../data/sets';
import { accentFor } from '../lib/palette';

function StationLink({ s, accent }) {
  const t = getTopicById(s.id);
  return (
    <li>
      <Link
        to={`/station/${s.id}`}
        className="group flex h-full items-center gap-4 rounded-2xl bg-white p-3 sm:p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl sm:h-14 sm:w-14 sm:text-2xl" style={{ backgroundColor: accent.bg, color: accent.text }}>
          {s.emoji}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-snug text-[var(--color-ink)]">{t.title}</span>
          <span className="mt-0.5 hidden text-sm leading-relaxed sm:block text-[var(--color-slate)]">{t.description}</span>
          {s.until && <span className="mt-1 block text-xs font-semibold" style={{ color: accent.text }}>ממשיכים גם ב{s.until}</span>}
        </span>
        <span aria-hidden="true" className="text-xl text-[var(--color-slate)] transition group-hover:-translate-x-1">←</span>
      </Link>
    </li>
  );
}

/** כל השנה על דף אחד, לפי החודשים של משרד החינוך. */
export default function JourneyPage({ track }) {
  const g = track.grade;
  const now = new Date().getMonth() + 1;
  const jump = (id) => document.getElementById(`month-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="space-y-8" dir="rtl">
      <div>
        <Link to="/" className="text-sm text-[var(--color-teal)] hover:underline">← לכל הכיתות</Link>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)] sm:text-4xl">מתמטיקה ל{track.name}</h1>
        <p className="mt-2 max-w-2xl text-[var(--color-slate)]">
          כל נושאי השנה, לפי הסדר שבו לומדים אותם בבית הספר. בוחרים נושא ומתחילים: הנפשה קצרה, הסבר, דוגמאות פתורות ותרגול.
        </p>
      </div>

      <Link to={`/check/${g}/now`} className="flex items-center gap-4 rounded-2xl bg-[var(--color-teal)] p-4 text-white shadow-sm transition hover:bg-[var(--color-teal-dark)] sm:p-5">
        <span aria-hidden="true" className="text-3xl">🧭</span>
        <span className="flex-1">
          <span className="block text-lg font-bold">לא בטוחים מאיפה להתחיל?</span>
          <span className="block text-sm text-white/90">בדיקה קצרה על מה שכבר למדתם השנה. בסוף רואים מה יושב טוב ולאיזה נושא כדאי לחזור.</span>
        </span>
        <span aria-hidden="true" className="text-xl">←</span>
      </Link>

      <nav aria-label="מעבר לחודש" className="sticky top-0 z-20 -mx-4 overflow-x-auto bg-[var(--color-paper)]/95 px-4 py-2 backdrop-blur-sm">
        <div className="flex w-max gap-2">
          {track.months.map((mo) => (
            <button
              key={mo.id}
              type="button"
              onClick={() => jump(mo.id)}
              className={`min-h-11 rounded-full px-4 text-sm font-bold ${mo.num === now ? 'bg-[var(--color-teal)] text-white' : 'bg-white text-[var(--color-ink)] ring-1 ring-black/10 hover:ring-[var(--color-teal)]'}`}
            >
              {mo.name}
            </button>
          ))}
        </div>
      </nav>

      <div className="space-y-8 sm:space-y-10">
        {track.months.map((mo, i) => {
          const accent = accentFor(i);
          return (
            <section key={mo.id} id={`month-${mo.id}`} className="scroll-mt-20" aria-labelledby={`h-${mo.id}`}>
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 id={`h-${mo.id}`} className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">{mo.name}</h2>
                {mo.num === now && <span className="rounded-full bg-[var(--color-teal)] px-3 py-1 text-xs font-bold text-white">עכשיו בכיתה</span>}
                <Link to={`/check/${g}/${mo.id}`} className="ms-auto py-1 text-sm font-semibold text-[var(--color-teal)] underline-offset-4 hover:underline">מוכנים ל{mo.name}? בדיקה קצרה</Link>
              </div>
              {mo.more && (
                <p className="mb-3 text-sm text-[var(--color-slate)]">
                  ממשיכים החודש:{' '}
                  {mo.more.map((id, k) => (
                    <span key={id}>
                      {k > 0 && ' · '}
                      <Link to={`/station/${id}`} className="inline-block py-1 font-semibold text-[var(--color-teal)] underline-offset-4 hover:underline">{getTopicById(id).title}</Link>
                    </span>
                  ))}
                </p>
              )}
              <ul className="grid gap-2 sm:gap-3 md:grid-cols-2">
                {mo.stations.map((s) => <StationLink key={s.id} s={s} accent={accent} />)}
                <li>
                  <Link
                    to={`/review/${g}/${mo.stations.length ? mo.id : 'year'}`}
                    className="flex h-full items-center gap-4 rounded-2xl border-2 border-dashed p-3 sm:min-h-20 sm:p-4 transition hover:bg-white"
                    style={{ borderColor: accent.solid }}
                  >
                    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center text-xl sm:h-14 sm:w-14 sm:text-2xl">🔁</span>
                    <span>
                      <span className="block font-bold text-[var(--color-ink)]">{mo.stations.length ? `חזרה על ${mo.name}` : 'חזרה על כל השנה'}</span>
                      <span className="block text-sm text-[var(--color-slate)]">{mo.stations.length ? '12 שאלות מעורבבות מנושאי החודש' : '20 שאלות מכל הנושאים'}</span>
                    </span>
                  </Link>
                </li>
              </ul>
            </section>
          );
        })}

        {setsFor(g).length > 0 && (
          <section aria-labelledby="h-sets">
            <h2 id="h-sets" className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">{g === 8 ? 'מבחנים מסכמים' : 'חידות אתגר'}</h2>
            <p className="mt-1 text-sm text-[var(--color-slate)]">{g === 8 ? 'שאלות פתוחות עם סעיפים, ובסוף ציון ופתרון מלא.' : 'למי שרוצה לחשוב קצת אחרת. לכל חידה יש רמזים ופתרון.'}</p>
            <ul className="mt-3 grid gap-2 sm:gap-3 md:grid-cols-2">
              {setsFor(g).map((s) => (
                <li key={s.id}>
                  <Link to={`/set/${s.id}`} className="flex h-full items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
                    <span aria-hidden="true" className="text-3xl">{s.emoji}</span>
                    <span>
                      <span className="block text-lg font-bold text-[var(--color-ink)]">{s.title}</span>
                      <span className="block text-sm text-[var(--color-slate)]">{s.about}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="h-extra">
          <h2 id="h-extra" className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">{track.extraTitle}</h2>
          <ul className="mt-3 grid gap-2 sm:gap-3 md:grid-cols-2">
            {track.extra.map((s) => <StationLink key={s.id} s={s} accent={accentFor(1)} />)}
          </ul>
        </section>

        <section aria-labelledby="h-print" className="rounded-2xl bg-white/80 p-5 ring-1 ring-black/5">
          <h2 id="h-print" className="font-bold text-[var(--color-ink)]">להדפסה ולסיכום</h2>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[var(--color-teal)]">
            <Link className="py-2 font-semibold underline-offset-4 hover:underline" to={`/grade/${g}/worksheets`}>דפי עבודה ומבדקים</Link>
            {!import.meta.env.VITE_PREVIEW && <Link className="py-2 font-semibold underline-offset-4 hover:underline" to={`/grade/${g}/print-sheets`}>דפי תרגילים להדפסה</Link>}
            {track.formulas && <Link className="py-2 font-semibold underline-offset-4 hover:underline" to={`/formulas/${g}`}>דף נוסחאות</Link>}
          </div>
        </section>
        <p className="text-sm text-[var(--color-slate)]">
          הסדר לפי{' '}
          <a className="underline" href={track.source.url} target="_blank" rel="noreferrer">
            {track.source.label}
          </a>
          . בכל בית ספר הקצב יכול להיות קצת אחר.
        </p>
      </div>
    </div>
  );
}
