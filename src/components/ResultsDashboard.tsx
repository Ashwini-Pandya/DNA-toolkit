import { Dna } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { CopyButton } from '@/components/CopyButton';
import { CompositionResults } from '@/components/results/CompositionResults';
import { SequenceTransformResults } from '@/components/results/SequenceTransformResults';
import { TranslationOrfResults } from '@/components/results/TranslationOrfResults';
import type {
  AnalysisErrors,
  AnalysisLoading,
  AnalysisOperationId,
  AnalysisResults,
} from '@/types/dna';

interface ResultsDashboardProps {
  results: AnalysisResults;
  loading: AnalysisLoading;
  errors: AnalysisErrors;
  selectedOps: AnalysisOperationId[];
  analyzedSequence: string | null;
}

function buildAllResultsSummary(
  sequence: string | null,
  results: AnalysisResults,
): string {
  const lines: string[] = [];
  if (sequence) {
    lines.push(`Input DNA (${sequence.length} bp): ${sequence}`);
  }
  if (results.total_nucleotides) {
    lines.push(
      `Sequence Length: ${results.total_nucleotides.nucleotide_length} bp`,
    );
  }
  if (results.gc_content) {
    lines.push(`GC Content: ${results.gc_content.gc_content.toFixed(2)}%`);
  }
  if (results.nucleotide_frequency) {
    const c = results.nucleotide_frequency.nucleotide_count;
    lines.push(`Nucleotide Counts: A=${c.A}, T=${c.T}, G=${c.G}, C=${c.C}`);
  }
  if (results.reverse_complement) {
    lines.push(
      `Reverse Complement: ${results.reverse_complement.reverse_complement}`,
    );
  }
  if (results.transcription) {
    lines.push(`mRNA Transcription: ${results.transcription.transcription}`);
  }
  if (results.translate) {
    lines.push(`Protein (3-letter): ${results.translate.three_letter}`);
    lines.push(`Protein (1-letter): ${results.translate.one_letter}`);
  }
  if (results.orf) {
    lines.push(`ORF Start Position: ${results.orf.start_position}`);
    if (results.orf.start_position !== -1) {
      lines.push(`ORF Sequence: ${results.orf.orf_sequence}`);
      lines.push(
        `ORF Protein (1-letter): ${results.orf.protein_sequence.one_letter}`,
      );
    }
  }
  return lines.join('\n');
}

export function ResultsDashboard({
  results,
  loading,
  errors,
  selectedOps,
  analyzedSequence,
}: ResultsDashboardProps) {
  const hasAnyLoading = Object.values(loading).some(Boolean);
  const hasAnyResult = Object.values(results).some((v) => v !== undefined);
  const hasAnyError = Object.values(errors).some(Boolean);

  if (!hasAnyLoading && !hasAnyResult && !hasAnyError) {
    return (
      <Card className="border-dashed border-slate-300 bg-white/70 dark:border-slate-700 dark:bg-slate-900/50">
        <CardContent className="flex flex-col items-center justify-center py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/70 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70">
            <Dna className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
            Ready for Sequence Analysis
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Enter a DNA sequence above or load an example, select your desired
            analyses, and click{' '}
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Analyze Sequence
            </span>{' '}
            to view the results.
          </p>
        </CardContent>
      </Card>
    );
  }

  const allSummary = hasAnyResult
    ? buildAllResultsSummary(analyzedSequence, results)
    : '';

  return (
    <section aria-label="Analysis Results" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Result
          </h2>
          {analyzedSequence && (
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Analyzed sequence: {analyzedSequence.slice(0, 32)}
              {analyzedSequence.length > 32 ? '…' : ''} ({analyzedSequence.length} bp)
            </p>
          )}
        </div>

        {hasAnyResult && (
          <CopyButton
            value={allSummary}
            label="Copy All Results"
            toastMessage="All analysis results copied"
          />
        )}
      </div>

      <CompositionResults
        results={results}
        loading={loading}
        errors={errors}
        selectedOps={selectedOps}
      />

      <SequenceTransformResults
        results={results}
        loading={loading}
        errors={errors}
        selectedOps={selectedOps}
      />

      <TranslationOrfResults
        results={results}
        loading={loading}
        errors={errors}
        selectedOps={selectedOps}
      />
    </section>
  );
}
