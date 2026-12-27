import {
  AlertCircle,
  CheckSquare,
  Eraser,
  FlaskConical,
  Play,
  RotateCcw,
  Sparkles,
  Square,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ANALYSIS_OPERATIONS } from '@/config/operations';
import type { AnalysisOperationId } from '@/types/dna';
import {
  EXAMPLE_SEQUENCES,
  validateDnaSequence,
} from '@/utils/sequence';
import { cn } from '@/lib/utils';

interface SequenceInputCardProps {
  sequence: string;
  onSequenceChange: (value: string) => void;
  selectedOps: AnalysisOperationId[];
  onToggleOp: (op: AnalysisOperationId) => void;
  onSelectAllOps: () => void;
  onClearOps: () => void;
  onAnalyze: () => void;
  onResetResults: () => void;
  isAnalyzing: boolean;
  hasResults: boolean;
}

export function SequenceInputCard({
  sequence,
  onSequenceChange,
  selectedOps,
  onToggleOp,
  onSelectAllOps,
  onClearOps,
  onAnalyze,
  onResetResults,
  isAnalyzing,
  hasResults,
}: SequenceInputCardProps) {
  const validation = validateDnaSequence(sequence);
  const showValidationError = sequence.length > 0 && !validation.isValid;
  const allSelected = selectedOps.length === ANALYSIS_OPERATIONS.length;

  return (
    <Card className="border-slate-200 dark:border-slate-800 shadow-xs">
      <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FlaskConical className="h-5 w-5 text-emerald-600" />
              DNA Sequence Input
            </CardTitle>
            <CardDescription className="mt-0.5">
              Enter or paste a raw DNA sequence using standard bases (A, T, G, C). Whitespace is normalized automatically.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="font-mono">
              {validation.normalized.length} bp
            </Badge>
            {validation.isValid && (
              <Badge variant="default">Valid DNA</Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 pt-5">
        {/* Textarea */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="dna-sequence-input"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              5′ → 3′ Template Sequence
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-400 dark:text-slate-500 mr-1 hidden sm:inline">
                Load example:
              </span>
              {EXAMPLE_SEQUENCES.map((ex) => (
                <Button
                  key={ex.id}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onSequenceChange(ex.sequence)}
                  title={ex.description}
                  className="h-7 px-2.5 text-xs"
                >
                  <Sparkles className="h-3 w-3 text-emerald-600" />
                  {ex.label}
                </Button>
              ))}
            </div>
          </div>

          <textarea
            id="dna-sequence-input"
            value={sequence}
            onChange={(e) => onSequenceChange(e.target.value)}
            placeholder="Paste raw DNA sequence here, e.g. CCCATGAAAGGGTTTTAAACC"
            rows={4}
            spellCheck={false}
            className={cn(
              'w-full rounded-lg border bg-slate-50/70 p-3.5 font-mono text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950',
              showValidationError
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20 dark:border-red-700'
                : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-slate-700',
            )}
          />

          {showValidationError && validation.error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/80 dark:bg-red-950/50 dark:text-red-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
              <span>{validation.error}</span>
            </div>
          )}
        </div>

        {/* Operation Selection */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Analysis Operations ({selectedOps.length}/{ANALYSIS_OPERATIONS.length} selected)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={allSelected ? onClearOps : onSelectAllOps}
                className="text-xs font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 cursor-pointer"
              >
                {allSelected ? 'Deselect all' : 'Select all'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ANALYSIS_OPERATIONS.map((op) => {
              const checked = selectedOps.includes(op.id);
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => onToggleOp(op.id)}
                  aria-pressed={checked}
                  className={cn(
                    'flex items-start gap-2.5 rounded-lg border p-2.5 text-left transition-colors cursor-pointer',
                    checked
                      ? 'border-emerald-500/60 bg-emerald-50/60 text-slate-900 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-slate-100'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800/70',
                  )}
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 mt-0.5 text-slate-400 dark:text-slate-500" />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold leading-tight">
                      {op.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {op.shortDescription}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onSequenceChange('')}
              disabled={!sequence || isAnalyzing}
            >
              <Eraser className="h-3.5 w-3.5" />
              Clear Input
            </Button>
            {hasResults && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onResetResults}
                disabled={isAnalyzing}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Results
              </Button>
            )}
          </div>

          <Button
            type="button"
            size="lg"
            onClick={onAnalyze}
            disabled={!validation.isValid || selectedOps.length === 0 || isAnalyzing}
            className="min-w-[170px]"
          >
            <Play className="h-4 w-4" />
            {isAnalyzing ? 'Analyzing...' : 'Analyze Sequence'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
