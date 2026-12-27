import { useCallback, useEffect, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { dnaApi, runOperationById } from '@/api/dnaApi';
import { ALL_OPERATION_IDS } from '@/config/operations';
import { validateDnaSequence } from '@/utils/sequence';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import type {
  AnalysisErrors,
  AnalysisLoading,
  AnalysisOperationId,
  AnalysisResults,
} from '@/types/dna';
import {
  Sidebar,
  type BackendStatus,
  type NavSection,
} from '@/components/Sidebar';
import { SequenceInputCard } from '@/components/SequenceInputCard';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { OverviewSection } from '@/components/OverviewSection';
import { DocsSection } from '@/components/DocsSection';

const SECTION_META: Record<NavSection, { title: string; subtitle?: string }> = {
  analyzer: {
    title: 'DNA Sequence Analyzer',
    subtitle: 'Explore, analyze and understand your DNA sequences.',
  },
  overview: {
    title: 'Platform Overview',
  },
  docs: {
    title: 'User Guide',
    subtitle: 'Quick reference for preparing sequences and interpreting results.',
  },
};

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<NavSection>('analyzer');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [backendStatus, setBackendStatus] = useState<BackendStatus>('checking');
  const [backendMessage, setBackendMessage] = useState<string>('');

  const [sequence, setSequence] = useState<string>('');
  const [selectedOps, setSelectedOps] =
    useState<AnalysisOperationId[]>(ALL_OPERATION_IDS);
  const [analyzedSequence, setAnalyzedSequence] = useState<string | null>(null);

  const [results, setResults] = useState<AnalysisResults>({});
  const [loading, setLoading] = useState<AnalysisLoading>({});
  const [errors, setErrors] = useState<AnalysisErrors>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const checkBackendHealth = useCallback(async () => {
    setBackendStatus('checking');
    try {
      const res = await dnaApi.checkHealth();
      setBackendStatus('online');
      setBackendMessage(res.message);
    } catch {
      setBackendStatus('offline');
      setBackendMessage('');
    }
  }, []);

  useEffect(() => {
    let active = true;
    dnaApi
      .checkHealth()
      .then((res) => {
        if (!active) return;
        setBackendStatus('online');
        setBackendMessage(res.message);
      })
      .catch(() => {
        if (!active) return;
        setBackendStatus('offline');
        setBackendMessage('');
      });
    return () => {
      active = false;
    };
  }, []);

  function handleToggleOp(opId: AnalysisOperationId) {
    setSelectedOps((prev) =>
      prev.includes(opId) ? prev.filter((id) => id !== opId) : [...prev, opId],
    );
  }

  function handleResetResults() {
    setResults({});
    setErrors({});
    setLoading({});
    setAnalyzedSequence(null);
  }

  async function handleAnalyze() {
    const validation = validateDnaSequence(sequence);
    if (!validation.isValid) {
      toast.error(validation.error ?? 'Invalid DNA sequence');
      return;
    }
    if (selectedOps.length === 0) {
      toast.error('Select at least one analysis operation.');
      return;
    }

    const cleanDna = validation.normalized;
    setIsAnalyzing(true);
    setAnalyzedSequence(cleanDna);
    setResults({});
    setErrors({});

    const nextLoading: AnalysisLoading = {};
    for (const opId of selectedOps) {
      nextLoading[opId] = true;
    }
    setLoading(nextLoading);

    const settled = await Promise.allSettled(
      selectedOps.map(async (opId) => {
        const data = await runOperationById(opId, cleanDna);
        return { opId, data };
      }),
    );

    const nextResults: AnalysisResults = {};
    const nextErrors: AnalysisErrors = {};
    let successCount = 0;
    let failCount = 0;

    settled.forEach((outcome, index) => {
      const opId = selectedOps[index];
      if (outcome.status === 'fulfilled') {
        successCount += 1;
        // Assign typed response to matching result slot
        Object.assign(nextResults, { [opId]: outcome.value.data });
      } else {
        failCount += 1;
        nextErrors[opId] =
          outcome.reason instanceof Error
            ? outcome.reason.message
            : 'Analysis request failed';
      }
    });

    setResults(nextResults);
    setErrors(nextErrors);
    setLoading({});
    setIsAnalyzing(false);

    if (successCount > 0 && failCount === 0) {
      toast.success(
        `Completed ${successCount} DNA analysis operation${successCount > 1 ? 's' : ''}.`,
      );
      setBackendStatus('online');
    } else if (successCount > 0 && failCount > 0) {
      toast.warning(
        `Completed ${successCount} operation(s), ${failCount} failed.`,
      );
    } else {
      toast.error('All analysis requests failed. Verify the backend is running.');
      void checkBackendHealth();
    }
  }

  const hasResults =
    Object.values(results).some((v) => v !== undefined) ||
    Object.values(errors).some(Boolean);

  const meta = SECTION_META[activeSection];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Toaster position="top-right" richColors theme={theme} />

      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        backendStatus={backendStatus}
        backendMessage={backendMessage}
        onCheckHealth={() => void checkBackendHealth()}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95 backdrop-blur-xs">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
                  {meta.title}
                </h1>
                {meta.subtitle && (
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                    {meta.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                aria-label={
                  theme === 'dark'
                    ? 'Switch to light mode'
                    : 'Switch to dark mode'
                }
                title={
                  theme === 'dark'
                    ? 'Switch to light mode'
                    : 'Switch to dark mode'
                }
                className="h-8 px-2.5"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" />
                    <span className="hidden sm:inline">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-slate-600" />
                    <span className="hidden sm:inline">Dark</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeSection === 'analyzer' && (
            <div className="space-y-6">
              <SequenceInputCard
                sequence={sequence}
                onSequenceChange={setSequence}
                selectedOps={selectedOps}
                onToggleOp={handleToggleOp}
                onSelectAllOps={() => setSelectedOps(ALL_OPERATION_IDS)}
                onClearOps={() => setSelectedOps([])}
                onAnalyze={() => void handleAnalyze()}
                onResetResults={handleResetResults}
                isAnalyzing={isAnalyzing}
                hasResults={hasResults}
              />

              <ResultsDashboard
                results={results}
                loading={loading}
                errors={errors}
                selectedOps={selectedOps}
                analyzedSequence={analyzedSequence}
              />
            </div>
          )}

          {activeSection === 'overview' && (
            <OverviewSection
              backendStatus={backendStatus}
              onGoToAnalyzer={() => setActiveSection('analyzer')}
            />
          )}

          {activeSection === 'docs' && <DocsSection />}
        </main>
      </div>
    </div>
  );
}

export default App;
