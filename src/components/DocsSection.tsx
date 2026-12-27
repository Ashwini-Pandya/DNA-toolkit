import { BookOpen, HelpCircle, Lightbulb } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const WORKFLOW_STEPS = [
  {
    step: '1. Prepare Your Sequence',
    detail:
      'Paste a raw DNA sequence using Adenine (A), Thymine (T), Guanine (G), and Cytosine (C). Lowercase letters and spaces or line breaks are normalized automatically.',
  },
  {
    step: '2. Choose Analyses',
    detail:
      'Toggle any combination of composition, strand transformation, or coding analyses, or use an example sequence to test the workflow immediately.',
  },
  {
    step: '3. Inspect & Export',
    detail:
      'Review charts, color-coded strands, and codon alignments in the Result view. Use individual Copy buttons or Copy All Results to export findings.',
  },
];

const INTERPRETATION_TIPS = [
  {
    topic: 'Color Coding',
    note: 'Sequences are grouped into 10-base blocks with distinct colors for A, T, U, G, and C to make motifs easier to scan.',
  },
  {
    topic: 'Protein Translation vs. ORF Finder',
    note: 'Protein Translation reads triplets starting from the first base of your input, whereas ORF Finder scans for the first ATG start codon before translating.',
  },
  {
    topic: 'No ATG Found',
    note: 'If your sequence does not contain an ATG triplet, ORF Finder will report that no start codon was detected rather than translating an unanchored frame.',
  },
];

const TROUBLESHOOTING = [
  {
    issue: 'Invalid Character Warning',
    fix: 'Remove FASTA headers (lines starting with ">"), numbers, or ambiguous bases (such as N) so only A, T, G, and C remain.',
  },
  {
    issue: 'Analysis Service Offline',
    fix: 'Check the status indicator in the bottom-left sidebar and click the refresh icon once the analysis server is running.',
  },
];

export function DocsSection() {
  return (
    <div className="space-y-6">
      {/* Quick Workflow */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            How to Analyze a Sequence
          </CardTitle>
          <CardDescription>
            Three steps from raw nucleotides to biological insights.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.step}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reading Results & Help */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              Interpreting Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {INTERPRETATION_TIPS.map((tip) => (
              <div
                key={tip.topic}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {tip.topic}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {tip.note}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Help &amp; Troubleshooting
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {TROUBLESHOOTING.map((item) => (
              <div
                key={item.issue}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {item.issue}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.fix}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
