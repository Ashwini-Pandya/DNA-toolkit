import { AlertTriangle, BarChart3, Percent, Ruler } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { CopyButton } from '@/components/CopyButton';
import type {
  AnalysisErrors,
  AnalysisLoading,
  AnalysisResults,
} from '@/types/dna';

interface CompositionResultsProps {
  results: AnalysisResults;
  loading: AnalysisLoading;
  errors: AnalysisErrors;
  selectedOps: string[];
}

const BASE_BAR_COLORS: Record<string, string> = {
  A: '#059669',
  T: '#e11d48',
  G: '#0284c7',
  C: '#0d9488',
};

export function CompositionResults({
  results,
  loading,
  errors,
  selectedOps,
}: CompositionResultsProps) {
  const showLength =
    selectedOps.includes('total_nucleotides') ||
    results.total_nucleotides !== undefined ||
    loading.total_nucleotides ||
    errors.total_nucleotides;

  const showGc =
    selectedOps.includes('gc_content') ||
    results.gc_content !== undefined ||
    loading.gc_content ||
    errors.gc_content;

  const showFreq =
    selectedOps.includes('nucleotide_frequency') ||
    results.nucleotide_frequency !== undefined ||
    loading.nucleotide_frequency ||
    errors.nucleotide_frequency;

  if (!showLength && !showGc && !showFreq) return null;

  const gcValue = results.gc_content?.gc_content;
  const counts = results.nucleotide_frequency?.nucleotide_count;
  const chartData = counts
    ? [
        { base: 'A', label: 'Adenine (A)', count: counts.A },
        { base: 'T', label: 'Thymine (T)', count: counts.T },
        { base: 'G', label: 'Guanine (G)', count: counts.G },
        { base: 'C', label: 'Cytosine (C)', count: counts.C },
      ]
    : [];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Sequence Length */}
        {showLength && (
          <Card className="flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Ruler className="h-4 w-4 text-emerald-600" />
                    Sequence Length
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Total base-pair count of the input sequence.
                  </CardDescription>
                </div>
                {results.total_nucleotides && (
                  <CopyButton
                    value={`${results.total_nucleotides.nucleotide_length} bp`}
                    toastMessage="Sequence length copied"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="mt-auto">
              {loading.total_nucleotides ? (
                <Skeleton className="h-12 w-32" />
              ) : errors.total_nucleotides ? (
                <ErrorInline message={errors.total_nucleotides} />
              ) : results.total_nucleotides ? (
                <div className="pt-1">
                  <div className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-mono">
                    {results.total_nucleotides.nucleotide_length.toLocaleString()}
                    <span className="ml-1.5 text-base font-medium text-slate-500 dark:text-slate-400">
                      bp
                    </span>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        )}

        {/* GC Content */}
        {showGc && (
          <Card className="flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Percent className="h-4 w-4 text-teal-600" />
                    GC Content
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Proportion of Guanine (G) and Cytosine (C) nucleotides.
                  </CardDescription>
                </div>
                {gcValue !== undefined && (
                  <CopyButton
                    value={`${gcValue.toFixed(2)}%`}
                    toastMessage="GC content copied"
                  />
                )}
              </div>
            </CardHeader>
            <CardContent className="mt-auto">
              {loading.gc_content ? (
                <div className="space-y-2.5">
                  <Skeleton className="h-9 w-28" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ) : errors.gc_content ? (
                <ErrorInline message={errors.gc_content} />
              ) : gcValue !== undefined ? (
                <div className="space-y-3 pt-1">
                  <div className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-mono">
                    {gcValue.toFixed(2)}%
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(0, gcValue))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Nucleotide Frequency */}
      {showFreq && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <BarChart3 className="h-4 w-4 text-emerald-600" />
                  Nucleotide Frequency
                </CardTitle>
                <CardDescription className="mt-0.5">
                  Distribution of Adenine (A), Thymine (T), Guanine (G), and Cytosine (C) bases.
                </CardDescription>
              </div>
              {counts && (
                <div className="shrink-0">
                  <CopyButton
                    value={`A: ${counts.A}, T: ${counts.T}, G: ${counts.G}, C: ${counts.C}`}
                    toastMessage="Nucleotide counts copied"
                  />
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading.nucleotide_frequency ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
                <Skeleton className="h-48 w-full" />
              </div>
            ) : errors.nucleotide_frequency ? (
              <ErrorInline message={errors.nucleotide_frequency} />
            ) : counts ? (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
                  {chartData.map((item) => (
                    <div
                      key={item.base}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.label}
                        </span>
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: BASE_BAR_COLORS[item.base] }}
                        />
                      </div>
                      <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {item.count}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="h-52 w-full lg:col-span-7">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#94a3b8"
                        strokeOpacity={0.25}
                      />
                      <XAxis
                        dataKey="base"
                        tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                        axisLine={{ stroke: '#94a3b8', strokeOpacity: 0.4 }}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }}
                        contentStyle={{
                          borderRadius: '8px',
                          borderColor: '#334155',
                          backgroundColor: '#0f172a',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={56}>
                        {chartData.map((entry) => (
                          <Cell
                            key={entry.base}
                            fill={BASE_BAR_COLORS[entry.base]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ErrorInline({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/80 dark:bg-red-950/50 dark:text-red-300">
      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
      <span>{message}</span>
    </div>
  );
}
