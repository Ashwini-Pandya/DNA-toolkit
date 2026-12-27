import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dna_function import gc_content, reverse_complement, transcription, count_nucleotides, total_nucleotides, translate_dna, orf_finder
#python -m uvicorn main:app --reload

DEFAULT_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:5174",
]

raw_origins = os.getenv("ALLOWED_ORIGINS", "") or os.getenv("FRONTEND_URL", "")
env_origins = [
    origin.strip().rstrip("/")
    for origin in raw_origins.split(",")
    if origin.strip()
]

allow_all_origins = "*" in env_origins
allowed_origins = ["*"] if allow_all_origins else list(dict.fromkeys(DEFAULT_ORIGINS + env_origins))

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=not allow_all_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "DNA Toolkit API is working!"}

@app.post("/gc_content")
async def calculate_gc_content(data: dict):
    dna = data.get("dna", "").upper()
    return {"gc_content": gc_content(dna), "message": "GC content calculated successfully."}

@app.post("/reverse_complement")
async def calculate_reverse_complement(data: dict):
    dna = data.get("dna", "").upper()

    result = reverse_complement(dna)

    return {
        "reverse_complement": result,
        "message": "Reverse complement calculated successfully."
    }

@app.post("/transcription")
async def calculate_transcription(data: dict):
    dna = data.get("dna", "").upper()

    result = transcription(dna)

    return {
        "transcription": result,
        "message": "transcription calculated successfully."
    }

@app.post("/nucleotide_frequency")
async def nucleotide_count(data: dict):
    dna = data.get("dna", "").upper()

    result = count_nucleotides(dna)

    return {
    "nucleotide_count": result,
    "message": "Nucleotide counted successfully"
}

@app.post("/total_nucleotides")
async def total_bases(data: dict):
    dna = data.get("dna", "").upper()

    result = total_nucleotides(dna)

    return {
    "nucleotide_length": result,
    "message": "Nucleotide length counted successfully"
}

@app.post("/translate")
async def translation(data: dict):

    dna = data.get("dna", "")
    result = translate_dna(dna)
    return {
        "codons": result["codons"],
        "three_letter": result["three_letter"],
        "one_letter": result["one_letter"],
        "message": "DNA translated successfully"
    }

@app.post("/orf")
async def orf_sequence(data: dict):

    dna = data.get("dna", "")
    result = orf_finder(dna)
    return {
        "start_position": result["start_position"],
        "orf_sequence": result["orf_sequence"],
        "protein_sequence": result["protein_sequence"],
        "message": "ORF found successfully"
    }
