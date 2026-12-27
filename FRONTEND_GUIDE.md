# GeneLab Frontend Guide (React + TypeScript / `.tsx`)

This guide explains how the GeneLab frontend works, what `.tsx` and `.ts` files do, and how data flows between the UI and your FastAPI backend.

---

## 1. What is `.tsx` vs `.ts`?

- **`.ts` (TypeScript)**: Plain TypeScript code with no HTML-like UI markup. Used for API calls, type definitions, helper functions, and custom hooks (e.g., `src/api/dnaApi.ts`, `src/types/dna.ts`, `src/hooks/useTheme.ts`).
- **`.tsx` (TypeScript + JSX)**: TypeScript files that return React UI elements (HTML-like tags such as `<div>`, `<button>`, `<Card>`). Every React component in `src/components/` and `src/App.tsx` is a `.tsx` file.
- **Why TypeScript?** If a backend response has a field named `nucleotide_length` and you accidentally write `nucleotidelength` in a component, TypeScript catches the typo at build time before you even open the browser.

---

## 2. How the App Boots

1. **`index.html`** defines `<div id="root"></div>` and loads `/src/main.tsx`.
2. **`src/main.tsx`** mounts the root `<App />` component into `#root` and imports `src/index.css` (which loads Tailwind CSS and configures class-based dark mode).
3. **`src/App.tsx`** is the main coordinator: it holds the current page state, sequence input, selected analyses, API results, loading flags, and error messages.

---

## 3. Folder Structure & Responsibilities

| Path | Role |
| --- | --- |
| `src/types/dna.ts` | TypeScript `interface` definitions matching the exact JSON shapes returned by `backend/main.py` |
| `src/api/dnaApi.ts` | Centralized `fetch` wrapper (`dnaApi` & `runOperationById`) using `VITE_API_BASE_URL` |
| `src/config/operations.ts` | List of the 7 supported analyses (`ANALYSIS_OPERATIONS`) |
| `src/utils/sequence.ts` | Input normalization (strips spaces/newlines, uppercases), `A/T/G/C` validation, and example sequences |
| `src/hooks/useTheme.ts` | Manages `'dark'` / `'light'` mode, defaults to `'dark'`, and saves the choice in `localStorage` |
| `src/components/ui/` | Reusable styled primitives (`Button`, `Card`, `Badge`, `Skeleton`) |
| `src/components/Sidebar.tsx` | Navigation (`Overview`, `Sequence Analyzer`, `User Guide`) and live backend health status |
| `src/components/SequenceInputCard.tsx` | DNA textarea, example buttons, validation banner, operation checkboxes, and Analyze button |
| `src/components/ResultsDashboard.tsx` | Empty state, "Copy All Results", and layout for the 3 result groups below |
| `src/components/results/CompositionResults.tsx` | Sequence Length, GC Content progress bar, and Nucleotide Frequency bar chart (Recharts) |
| `src/components/results/SequenceTransformResults.tsx` | Reverse Complement and mRNA Transcription cards with color-coded bases |
| `src/components/results/TranslationOrfResults.tsx` | Codon-to-amino-acid grid, 3-letter/1-letter protein sequences, and ORF start/stop display |
| `src/components/OverviewSection.tsx` | Platform Overview page listing supported features |
| `src/components/DocsSection.tsx` | Researcher User Guide & Troubleshooting page |

---

## 4. End-to-End Data Flow (When You Click "Analyze Sequence")

1. **User Input (`SequenceInputCard.tsx`)**
   - Typing into the `<textarea>` calls `onSequenceChange`, updating `sequence` state in `App.tsx`.
   - `validateDnaSequence(sequence)` runs on every render to show the live `bp` count and warn immediately if non-`ATGC` characters are present.
2. **Triggering Analysis (`App.tsx` → `handleAnalyze`)**
   - `App.tsx` validates the sequence, marks each selected operation as `loading[opId] = true`, and clears previous results.
   - `Promise.allSettled(...)` calls `runOperationById(opId, cleanDna)` for all selected operations **in parallel** so one slow or failing request doesn't block the others.
3. **HTTP Request (`src/api/dnaApi.ts`)**
   - `postDna(endpoint, dna)` sends a `POST` request to `${VITE_API_BASE_URL}${endpoint}` with JSON `{ "dna": "..." }`.
   - If the server is unreachable or returns a non-2xx status, it throws an `ApiError` with a readable message.
4. **Rendering Results (`ResultsDashboard.tsx` & `src/components/results/*`)**
   - While `loading[opId]` is `true`, each card renders a `<Skeleton />` placeholder.
   - When the response arrives, `results[opId]` is populated and the card renders the formatted biological data (chart, colored DNA/RNA strand, or codon alignment grid) with a `<CopyButton />`.
   - If an endpoint fails, `errors[opId]` renders an inline error banner in that card without crashing the rest of the dashboard.

---

## 5. Key React Patterns Used

- **`useState`**: Stores UI state (`sequence`, `selectedOps`, `results`, `loading`, `errors`, `activeSection`). Updating state triggers React to re-render only the affected UI.
- **`useEffect`**: Runs side effects after render—used in `App.tsx` to check backend health (`GET /`) once on mount, and in `useTheme.ts` to add/remove the `dark` class on `<html>`.
- **Props**: Data and callback functions passed down from `App.tsx` into child components (for example, `SequenceInputCard` receives `sequence` and `onSequenceChange`).
- **Conditional Rendering**: Expressions like `{loading.gc_content ? <Skeleton /> : ...}` switch cleanly between loading, error, and result states.
