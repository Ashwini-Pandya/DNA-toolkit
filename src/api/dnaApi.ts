import type {
  AnalysisOperationId,
  DnaRequestPayload,
  GcContentResponse,
  HealthResponse,
  NucleotideFrequencyResponse,
  OrfResponse,
  ReverseComplementResponse,
  TotalNucleotidesResponse,
  TranscriptionResponse,
  TranslateResponse,
} from '@/types/dna';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
).replace(/\/+$/, '');

export class ApiError extends Error {
  status?: number;
  endpoint: string;

  constructor(message: string, endpoint: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.endpoint = endpoint;
    this.status = status;
  }
}

async function requestJson<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  } catch (err) {
    const detail =
      err instanceof Error ? err.message : 'Network request failed';
    throw new ApiError(
      `Unable to reach backend at ${API_BASE_URL}. (${detail})`,
      endpoint,
    );
  }

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const errorBody = (await response.json()) as {
        detail?: string;
        message?: string;
      };
      if (errorBody?.detail) {
        errorMessage = errorBody.detail;
      } else if (errorBody?.message) {
        errorMessage = errorBody.message;
      }
    } catch {
      // Backend may return plain text on unhandled 500 errors
    }
    throw new ApiError(errorMessage, endpoint, response.status);
  }

  return (await response.json()) as T;
}

function postDna<T>(
  endpoint: string,
  dna: string,
  signal?: AbortSignal,
): Promise<T> {
  const payload: DnaRequestPayload = { dna };
  return requestJson<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(payload),
    signal,
  });
}

export const dnaApi = {
  checkHealth: (signal?: AbortSignal) =>
    requestJson<HealthResponse>('/', { method: 'GET', signal }),

  getGcContent: (dna: string, signal?: AbortSignal) =>
    postDna<GcContentResponse>('/gc_content', dna, signal),

  getReverseComplement: (dna: string, signal?: AbortSignal) =>
    postDna<ReverseComplementResponse>('/reverse_complement', dna, signal),

  getTranscription: (dna: string, signal?: AbortSignal) =>
    postDna<TranscriptionResponse>('/transcription', dna, signal),

  getNucleotideFrequency: (dna: string, signal?: AbortSignal) =>
    postDna<NucleotideFrequencyResponse>('/nucleotide_frequency', dna, signal),

  getTotalNucleotides: (dna: string, signal?: AbortSignal) =>
    postDna<TotalNucleotidesResponse>('/total_nucleotides', dna, signal),

  translateDna: (dna: string, signal?: AbortSignal) =>
    postDna<TranslateResponse>('/translate', dna, signal),

  findOrf: (dna: string, signal?: AbortSignal) =>
    postDna<OrfResponse>('/orf', dna, signal),
};

export async function runOperationById(
  operationId: AnalysisOperationId,
  dna: string,
  signal?: AbortSignal,
) {
  switch (operationId) {
    case 'gc_content':
      return dnaApi.getGcContent(dna, signal);
    case 'reverse_complement':
      return dnaApi.getReverseComplement(dna, signal);
    case 'transcription':
      return dnaApi.getTranscription(dna, signal);
    case 'nucleotide_frequency':
      return dnaApi.getNucleotideFrequency(dna, signal);
    case 'total_nucleotides':
      return dnaApi.getTotalNucleotides(dna, signal);
    case 'translate':
      return dnaApi.translateDna(dna, signal);
    case 'orf':
      return dnaApi.findOrf(dna, signal);
  }
}
