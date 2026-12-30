import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, MemoryRouter, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import GameHUD from './components/ui/GameHUD';

// Each page is its own chunk, downloaded only when a visitor actually
// navigates there — a first-time visitor no longer has to fetch every
// page's code just to see the home page.
const HomePage = lazy(() => import('./pages/HomePage'));
const UnitsPage = lazy(() => import('./pages/UnitsPage'));
const TopicsPage = lazy(() => import('./pages/TopicsPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const StationPage = lazy(() => import('./pages/StationPage'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const CheckPage = lazy(() => import('./pages/CheckPage'));
const SetPage = lazy(() => import('./pages/SetPage'));
const StoryPage = lazy(() => import('./pages/StoryPage'));
const ProofPage = lazy(() => import('./pages/ProofPage'));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const WorksheetsPage = lazy(() => import('./pages/WorksheetsPage'));
const WorksheetPage = lazy(() => import('./pages/WorksheetPage'));
const PrintSheetsPage = lazy(() => import('./pages/PrintSheetsPage'));
const CustomTestPage = lazy(() => import('./pages/CustomTestPage'));
const ParentDashboardPage = lazy(() => import('./pages/ParentDashboardPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const FormulasPage = lazy(() => import('./pages/FormulasPage'));
const CalculatorTipsPage = lazy(() => import('./pages/CalculatorTipsPage'));
const CheatSheetPage = lazy(() => import('./pages/CheatSheetPage'));
const FunctionExplorerPage = lazy(() => import('./pages/FunctionExplorerPage'));

/** בגרסת ניסיון (VITE_PREVIEW) האתר לא יושב בשורש של כתובת, ולכן הניווט נשמר בזיכרון ומתחיל בכיתה ה'. */
const PREVIEW = Boolean(import.meta.env.VITE_PREVIEW);
const Router = PREVIEW ? MemoryRouter : BrowserRouter;

/** דף חדש נפתח מלמעלה; בחזרה אחורה הדפדפן שומר את המקום. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== 'POP' && !hash) window.scrollTo(0, 0);
  }, [pathname, hash, type]);
  return null;
}

function PageLoading() {
  return (
    <div className="rounded-2xl bg-white/80 p-8 text-center text-[var(--color-slate)] shadow-sm ring-1 ring-black/5">
      טוען…
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Router {...(PREVIEW ? { initialEntries: ['/grade/5/topics'] } : {})}>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <header
            className="bg-white/60 backdrop-blur-sm print:hidden"
            style={{
              borderBottom: '3px solid transparent',
              borderImage:
                'linear-gradient(90deg, var(--color-teal), var(--color-sky), var(--color-violet), var(--color-berry), var(--color-sunshine)) 1',
            }}
          >
            <div className="mx-auto flex max-w-5xl flex-nowrap items-center justify-between gap-2 px-3 py-2 text-xs font-medium text-[var(--color-slate)] sm:gap-4 sm:px-4 sm:py-4 sm:text-sm">
              <Link
                to="/"
                className="flex shrink-0 items-center gap-1.5 font-[family-name:var(--font-display)] text-[var(--color-ink)] sm:gap-2"
              >
                <span aria-hidden="true" className="text-base sm:text-xl">
                  🧮
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-base sm:text-xl">מתמטיקל</span>
                  <span className="hidden text-xs font-normal text-[var(--color-slate)] sm:block">
                    תרגול מתמטיקה
                  </span>
                </span>
              </Link>
              <nav className="contents">
                <Link to="/search" className="shrink-0 whitespace-nowrap hover:text-[var(--color-teal)]" aria-label="חיפוש נושא">
                  <span aria-hidden="true">🔍</span>
                  <span className="hidden sm:inline"> חיפוש</span>
                </Link>
                <Link to="/functions" className="shrink-0 whitespace-nowrap hover:text-[var(--color-teal)]" aria-label="סייר הפונקציות">
                  <span aria-hidden="true">📈</span>
                  <span className="hidden sm:inline"> פונקציות</span>
                </Link>
                <Link to="/calculator" className="shrink-0 whitespace-nowrap hover:text-[var(--color-teal)]" aria-label="טיפים למחשבון">
                  <span aria-hidden="true">🧮</span>
                  <span className="hidden sm:inline"> טיפים למחשבון</span>
                </Link>
                <Link to="/custom-test" className="shrink-0 whitespace-nowrap hover:text-[var(--color-teal)]">
                  <span className="sm:hidden">מבחן</span>
                  <span className="hidden sm:inline">מבחן מותאם</span>
                </Link>
                <Link to="/parent" className="shrink-0 whitespace-nowrap hover:text-[var(--color-violet)]">
                  <span className="sm:hidden">התקדמות</span>
                  <span className="hidden sm:inline">ההתקדמות שלי</span>
                </Link>
                <GameHUD />
              </nav>
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 print:max-w-none print:p-0">
            <Suspense fallback={<PageLoading />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/custom-test" element={<CustomTestPage />} />
                <Route path="/parent" element={<ParentDashboardPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/calculator" element={<CalculatorTipsPage />} />
                <Route path="/functions" element={<FunctionExplorerPage />} />
                <Route path="/cheatsheet/:topicId" element={<CheatSheetPage />} />
                <Route path="/formulas/:grade" element={<FormulasPage />} />
                <Route path="/formulas/:grade/units/:units" element={<FormulasPage />} />
                <Route path="/formulas/:grade/track/:track" element={<FormulasPage />} />
                <Route path="/grade/:grade" element={<UnitsPage />} />
                <Route path="/grade/:grade/topics" element={<TopicsPage />} />
                <Route path="/grade/:grade/track/:track" element={<TopicsPage />} />
                <Route path="/grade/:grade/units/:units" element={<TopicsPage />} />
                <Route path="/quiz/:topicId" element={<QuizPage />} />
                <Route path="/station/:topicId" element={<StationPage />} />
                <Route path="/practice/:topicId/:level" element={<PracticePage />} />
                <Route path="/review/:month" element={<PracticePage />} />
                <Route path="/review/:grade/:month" element={<PracticePage />} />
                <Route path="/check/:grade/:month" element={<CheckPage />} />
                <Route path="/set/:setId" element={<SetPage />} />
                <Route path="/story/:topicId" element={<StoryPage />} />
                <Route path="/proof/:topicId" element={<ProofPage />} />
                <Route path="/learn/:topicId" element={<LessonPage />} />
                <Route path="/grade/:grade/worksheets" element={<WorksheetsPage />} />
                <Route path="/grade/:grade/units/:units/worksheets" element={<WorksheetsPage />} />
                <Route path="/grade/:grade/track/:track/worksheets" element={<WorksheetsPage />} />
                <Route path="/worksheet/:topicId" element={<WorksheetPage />} />
                <Route path="/grade/:grade/print-sheets" element={<PrintSheetsPage />} />
                <Route path="/grade/:grade/units/:units/print-sheets" element={<PrintSheetsPage />} />
                <Route path="/print-sheets/:series" element={<PrintSheetsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </Router>
    </GameProvider>
  );
}
