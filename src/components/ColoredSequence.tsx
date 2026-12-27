import { formatSequenceBlocks } from '@/utils/sequence';

const BASE_COLORS: Record<string, string> = {
  A: 'text-emerald-700 dark:text-emerald-400',
  T: 'text-rose-600 dark:text-rose-400',
  U: 'text-amber-600 dark:text-amber-400',
  G: 'text-sky-700 dark:text-sky-400',
  C: 'text-teal-700 dark:text-teal-400',
};

interface ColoredSequenceProps {
  sequence: string;
  groupSize?: number;
}

export function ColoredSequence({
  sequence,
  groupSize = 10,
}: ColoredSequenceProps) {
  if (!sequence) {
    return (
      <span className="font-mono text-xs text-slate-400 italic">
        Empty sequence
      </span>
    );
  }

  const blocks = formatSequenceBlocks(sequence, groupSize);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/70 p-3 font-mono text-sm leading-relaxed tracking-wide break-all max-h-56 overflow-y-auto">
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {blocks.map((block, blockIdx) => (
          <span key={blockIdx} className="inline-flex">
            {block.split('').map((base, charIdx) => (
              <span
                key={charIdx}
                className={BASE_COLORS[base.toUpperCase()] ?? 'text-slate-700'}
              >
                {base}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
