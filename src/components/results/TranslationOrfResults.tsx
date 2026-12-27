import { AlertTriangle, Cpu, SearchCode } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { CopyButton } from '@/components/CopyButton';
import { ColoredSequence } from '@/components/ColoredSequence';
import type {
  AnalysisErrors,
  AnalysisLoading,
  AnalysisResults,
} from '@/types/dna';
import { cn } from '@/lib/utils';

interface TranslationOrfResultsProps {
  results: AnalysisResults;
  loading: AnalysisLoading;
  errors: AnalysisErrors;
  selectedOps: string[];
}

export function TranslationOrfResults({
  results,
  loading,
  errors,
  selectedOps,
}: TranslationOrfResultsProps) {
  const showTranslate =
    selectedOps.includes('translate') ||
    results.translate !== undefined ||
    loading.translate ||
    errors.translate;

  const showOrf =
    selectedOps.includes('orf') ||
    results.orf !== undefined ||
    loading.orf ||
    errors.orf;

  if (!showTranslate && !showOrf) return null;

  return (
    <div className="space-y-4">
      {/* Protein Translation */}
      {showTranslate && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Cpu className="h-4 w-4 text-emerald-600" />
                  Protein Translation
                </CardTitle>
                <CardDescription className="mt-0.5">
                  Translates mRNA codons in triplets until sequence end or a stop codon (UAA, UAG, UGA).
                </CardDescription>
              </div>
              {results.translate && (
                <div className="shrink-0">
                  <CopyButton
                    value={`3-letter: ${results.translate.three_letter}\n1-letter: ${results.translate.one_letter}`}
                    toastMessage="Protein translation copied"
                  />
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading.translate ? (
              <div className="space-y-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : errors.translate ? (
              <ErrorBanner message={errors.translate} />
            ) : results.translate ? (
              <ProteinSequenceDetails
                codons={results.translate.codons}
                threeLetter={results.translate.three_letter}
                oneLetter={results.translate.one_letter}
              />
            ) : null}
          </CardContent>
        </Card>
      )}

      {/* ORF Finder */}
      {showOrf && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <SearchCode className="h-4 w-4 text-teal-600" />
                  Open Reading Frame (ORF) Finder
                </CardTitle>
                <CardDescription className="mt-0.5">
                  Detects the first ATG start codon and translates the downstream reading frame.
                </CardDescription>
              </div>
              {results.orf && results.orf.start_position !== -1 && (
                <div className="shrink-0">
                  <CopyButton
                    value={`ORF Sequence: ${results.orf.orf_sequence}\nProtein (1-letter): ${results.orf.protein_sequence.one_letter}`}
                    toastMessage="ORF results copied"
                  />
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading.orf ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-48" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : errors.orf ? (
              <ErrorBanner message={errors.orf} />
            ) : results.orf ? (
              results.orf.start_position === -1 ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-800 dark:border-amber-900/80 dark:bg-amber-950/50 dark:text-amber-300">
                  No <span className="font-mono font-semibold">ATG</span> start
                  codon was detected in this sequence.
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="default" className="font-mono">
                      Start Position: {results.orf.start_position} (0-indexed)
                    </Badge>
                    {results.orf.protein_sequence.stop_codon ? (
                      <Badge variant="teal" className="font-mono">
                        Stop Codon: {results.orf.protein_sequence.stop_codon}
                      </Badge>
                    ) : (
                      <Badge variant="warning">
                        No downstream stop codon reached
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Extracted ORF Sequence
                      </span>
                      <CopyButton
                        value={results.orf.orf_sequence}
                        toastMessage="ORF sequence copied"
                      />
                    </div>
                    <ColoredSequence sequence={results.orf.orf_sequence} />
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      ORF Protein Translation
                    </h4>
                    <ProteinSequenceDetails
                      codons={results.orf.protein_sequence.codons}
                      threeLetter={results.orf.protein_sequence.three_letter}
                      oneLetter={results.orf.protein_sequence.one_letter}
                    />
                  </div>
                </div>
              )
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ProteinSequenceDetails({
  codons,
  threeLetter,
  oneLetter,
}: {
  codons: string[];
  threeLetter: string;
  oneLetter: string;
}) {
  const threeList = threeLetter ? threeLetter.split('-') : [];
  const oneList = oneLetter ? oneLetter.split('') : [];

  if (codons.length === 0) {
    return (
      <p className="text-xs text-slate-500 italic">
        Sequence contains fewer than 3 bases — no complete codons to translate.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {/* Codon alignment grid */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Codon-to-Amino-Acid Alignment ({codons.length} codons)
        </span>
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60 p-3 max-h-56 overflow-y-auto">
          {codons.map((codon, idx) => {
            const aa3 = threeList[idx] ?? '—';
            const aa1 = oneList[idx] ?? '—';
            const isStart = idx === 0 && codon === 'AUG';
            const isStop = aa1 === '*';
            return (
              <div
                key={`${codon}-${idx}`}
                className={cn(
                  'flex flex-col items-center rounded-md border px-2 py-1 font-mono text-xs',
                  isStop
                    ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/80 dark:bg-rose-950/60 dark:text-rose-300'
                    : isStart
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
                )}
              >
                <span className="text-[11px] font-semibold">{codon}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {aa3}
                </span>
                <span className="text-[11px] font-bold">{aa1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3-letter & 1-letter summary rows */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60 p-3">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Three-Letter Sequence
            </span>
            <CopyButton
              value={threeLetter}
              toastMessage="3-letter amino acid sequence copied"
            />
          </div>
          <p className="font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 break-all">
            {threeLetter}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60 p-3">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              One-Letter Sequence
            </span>
            <CopyButton
              value={oneLetter}
              toastMessage="1-letter amino acid sequence copied"
            />
          </div>
          <p className="font-mono text-sm font-semibold tracking-wider text-slate-900 dark:text-slate-100 break-all">
            {oneLetter}
          </p>
        </div>
      </div>
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/80 dark:bg-red-950/50 dark:text-red-300">
      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
      <span>{message}</span>
    </div>
  );
}
