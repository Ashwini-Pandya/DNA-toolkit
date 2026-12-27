# GeneLab – DNA Sequence Analyzer

A modern scientific web application for DNA sequence analysis, built with **React, TypeScript, Vite, Tailwind CSS, Lucide Icons, and Recharts**, integrated with the **FastAPI** backend in `backend/`.

## Supported Backend Capabilities

All biological computations are performed by the FastAPI backend (`backend/main.py` & `backend/dna_function.py`):

| Operation | Endpoint | Description |
| --- | --- | --- |
| Health Check | `GET /` | Verifies API availability |
| Sequence Length | `POST /total_nucleotides` | Returns total base-pair count (`bp`) |
| GC Content | `POST /gc_content` | Calculates percentage of Guanine (G) and Cytosine (C) |
| Nucleotide Frequency | `POST /nucleotide_frequency` | Counts individual `A`, `T`, `G`, `C` nucleotides |
| Reverse Complement | `POST /reverse_complement` | Generates the 5′→3′ complementary strand |
| mRNA Transcription | `POST /transcription` | Converts DNA `T` bases to RNA `U` |
| Protein Translation | `POST /translate` | Translates mRNA triplets to 3-letter and 1-letter amino acids |
| ORF Finder | `POST /orf` | Finds the first `ATG` start codon and translates the reading frame |

---

## Getting Started

### 1. Start the FastAPI Backend

```bash
cd backend
python -m uvicorn main:app --reload
```

The backend runs on `http://localhost:8000` by default and allows CORS from `http://localhost:5173` and `http://localhost:5174`.

### 2. Configure & Start the Frontend

From the project root:

```bash
npm install
```

Create `.env` (or copy `.env.example`):

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Type-check (`tsc --noEmit`) and build production bundle
- `npm run lint` — Run Oxlint
- `npm run preview` — Preview production build
