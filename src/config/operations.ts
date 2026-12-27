import type { AnalysisOperationId } from '@/types/dna';

export interface OperationMetadata {
  id: AnalysisOperationId;
  name: string;
  endpoint: string;
  shortDescription: string;
  scientificNote: string;
  category: 'composition' | 'transformation' | 'coding';
}

export const ANALYSIS_OPERATIONS: OperationMetadata[] = [
  {
    id: 'total_nucleotides',
    name: 'Sequence Length',
    endpoint: 'POST /total_nucleotides',
    shortDescription: 'Total base-pair count (bp) in the submitted DNA strand.',
    scientificNote: 'Measures total nucleotide length of the input sequence.',
    category: 'composition',
  },
  {
    id: 'gc_content',
    name: 'GC Content',
    endpoint: 'POST /gc_content',
    shortDescription: 'Percentage of Guanine (G) and Cytosine (C) bases.',
    scientificNote:
      'GC-rich regions exhibit higher thermal stability due to three hydrogen bonds per G–C pair.',
    category: 'composition',
  },
  {
    id: 'nucleotide_frequency',
    name: 'Nucleotide Frequency',
    endpoint: 'POST /nucleotide_frequency',
    shortDescription: 'Individual counts for Adenine, Thymine, Guanine, and Cytosine.',
    scientificNote:
      'Base composition distribution across A, T, G, and C nucleotides.',
    category: 'composition',
  },
  {
    id: 'reverse_complement',
    name: 'Reverse Complement',
    endpoint: 'POST /reverse_complement',
    shortDescription: 'Antiparallel complementary DNA strand (5′→3′).',
    scientificNote:
      'Pairs A↔T and G↔C and reverses strand orientation to represent the opposite DNA strand.',
    category: 'transformation',
  },
  {
    id: 'transcription',
    name: 'mRNA Transcription',
    endpoint: 'POST /transcription',
    shortDescription: 'Converts DNA Thymine (T) bases into RNA Uracil (U).',
    scientificNote:
      'Generates the corresponding messenger RNA (mRNA) transcript sequence.',
    category: 'transformation',
  },
  {
    id: 'translate',
    name: 'Protein Translation',
    endpoint: 'POST /translate',
    shortDescription: 'Decodes mRNA triplets into 3-letter and 1-letter amino acids.',
    scientificNote:
      'Reads codons in triplets from position 0 until the end of sequence or a stop codon (UAA, UAG, UGA).',
    category: 'coding',
  },
  {
    id: 'orf',
    name: 'ORF Finder',
    endpoint: 'POST /orf',
    shortDescription: 'Locates the first ATG start codon and translates the reading frame.',
    scientificNote:
      'Identifies the first ATG start site and translates downstream codons up to a stop codon.',
    category: 'coding',
  },
];

export const ALL_OPERATION_IDS: AnalysisOperationId[] = ANALYSIS_OPERATIONS.map(
  (op) => op.id,
);
