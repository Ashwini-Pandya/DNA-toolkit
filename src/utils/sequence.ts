export interface SequenceValidationResult {
  isValid: boolean;
  normalized: string;
  invalidChars: string[];
  error: string | null;
}

export function normalizeDnaInput(raw: string): string {
  return raw.replace(/\s+/g, '').toUpperCase();
}

export function validateDnaSequence(raw: string): SequenceValidationResult {
  const normalized = normalizeDnaInput(raw);

  if (!normalized) {
    return {
      isValid: false,
      normalized: '',
      invalidChars: [],
      error: 'Enter a DNA sequence containing A, T, G, and C bases.',
    };
  }

  const invalidMatches = normalized.match(/[^ATGC]/g);
  if (invalidMatches && invalidMatches.length > 0) {
    const uniqueInvalid = Array.from(new Set(invalidMatches));
    return {
      isValid: false,
      normalized,
      invalidChars: uniqueInvalid,
      error: `Invalid character${uniqueInvalid.length > 1 ? 's' : ''} detected: ${uniqueInvalid.join(', ')}. Only standard DNA bases (A, T, G, C) are supported.`,
    };
  }

  return {
    isValid: true,
    normalized,
    invalidChars: [],
    error: null,
  };
}

export interface ExampleSequence {
  id: string;
  label: string;
  description: string;
  sequence: string;
}

export const EXAMPLE_SEQUENCES: ExampleSequence[] = [
  {
    id: 'coding-orf',
    label: 'Coding Gene (with ORF)',
    description: 'Contains a 5′ UTR, ATG start codon, coding triplets, and TAA stop codon.',
    sequence: 'CCCATGAAAGGGTTTTAAACC',
  },
  {
    id: 'hemoglobin-beta',
    label: 'HBB Exon Fragment',
    description: 'Human beta-globin coding region fragment starting with ATG.',
    sequence: 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGGTAA',
  },
  {
    id: 'gc-rich',
    label: 'GC-Rich Motif',
    description: 'High-GC promoter-like sequence for composition and complement analysis.',
    sequence: 'GCGCATGGCGGCCGCCATGGCCGGCCGCTAG',
  },
];

export function formatSequenceBlocks(sequence: string, groupSize = 10): string[] {
  const blocks: string[] = [];
  for (let i = 0; i < sequence.length; i += groupSize) {
    blocks.push(sequence.slice(i, i + groupSize));
  }
  return blocks;
}
