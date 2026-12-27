import { ArrowRight, CheckCircle2, Dna } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ANALYSIS_OPERATIONS } from '@/config/operations';
import type { BackendStatus } from '@/components/Sidebar';

interface OverviewSectionProps {
  backendStatus?: BackendStatus;
  onGoToAnalyzer: () => void;
}

export function OverviewSection({ onGoToAnalyzer }: OverviewSectionProps) {
  return (
    <div className="space-y-6">
      {/* Hero Summary */}
      <Card className="border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="default">GeneLab Platform</Badge>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Computational DNA Sequence Analysis Workspace
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Analyze nucleotide composition, GC content, complementary strands,
              mRNA transcripts, codon translations, and open reading frames in
              one workspace.
            </p>
          </div>
          <Button onClick={onGoToAnalyzer} size="lg" className="shrink-0">
            <Dna className="h-4 w-4" />
            Open Sequence Analyzer
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Supported Features */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Supported Features ({ANALYSIS_OPERATIONS.length})
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ANALYSIS_OPERATIONS.map((op) => (
            <Card key={op.id} className="flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{op.name}</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {op.scientificNote}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
