export interface DnaRequestPayload {
  dna: string;
}

export interface HealthResponse {
  message: string;
}

export interface GcContentResponse {
  gc_content: number;
  message: string;
}

export interface ReverseComplementResponse {
  reverse_complement: string;
  message: string;
}

export interface TranscriptionResponse {
  transcription: string;
  message: string;
}

export interface NucleotideCounts {
  A: number;
  T: number;
  G: number;
  C: number;
}

export interface NucleotideFrequencyResponse {
  nucleotide_count: NucleotideCounts;
  message: string;
}

export interface TotalNucleotidesResponse {
  nucleotide_length: number;
  message: string;
}

export interface TranslateResponse {
  codons: string[];
  three_letter: string;
  one_letter: string;
  message: string;
}

export interface OrfProteinSequence {
  codons: string[];
  stop_codon: string;
  three_letter: string;
  one_letter: string;
}

export interface OrfResponse {
  start_position: number;
  orf_sequence: string;
  protein_sequence: OrfProteinSequence;
  message: string;
}

export type AnalysisOperationId =
  | 'gc_content'
  | 'reverse_complement'
  | 'transcription'
  | 'nucleotide_frequency'
  | 'total_nucleotides'
  | 'translate'
  | 'orf';

export interface AnalysisResults {
  gc_content?: GcContentResponse;
  reverse_complement?: ReverseComplementResponse;
  transcription?: TranscriptionResponse;
  nucleotide_frequency?: NucleotideFrequencyResponse;
  total_nucleotides?: TotalNucleotidesResponse;
  translate?: TranslateResponse;
  orf?: OrfResponse;
}

export type AnalysisErrors = Partial<Record<AnalysisOperationId, string>>;
export type AnalysisLoading = Partial<Record<AnalysisOperationId, boolean>>;
