def count_nucleotides(dna):
    A = dna.count('A')
    T = dna.count('T')
    G = dna.count('G')
    C = dna.count('C')
    return {
        "A": A,
        "T": T,
        "G": G,
        "C": C
    }

def gc_content(dna):
    G = dna.count('G')
    C = dna.count('C')
    gc_content = (G + C) / len(dna) * 100
    return gc_content


def reverse_complement(dna):
    reverse_complement = ""
    complement = {'A': 'T', 'T': 'A', 'G': 'C', 'C': 'G'}

    for base in dna:
        if base in complement:
            reverse_complement += complement[base]

    return reverse_complement[::-1]


def transcription(dna):
    rna = dna.replace('T', 'U')
    return rna

def total_nucleotides(dna):
    total = len(dna)
    return total


# Genetic code dictionary
# Each codon maps to (3-letter abbreviation, 1-letter abbreviation)


# Genetic code dictionary
# Each codon maps to (3-letter abbreviation, 1-letter abbreviation)

codon_table = {
    "UUU": ("Phe", "F"), "UUC": ("Phe", "F"),
    "UUA": ("Leu", "L"), "UUG": ("Leu", "L"),

    "UCU": ("Ser", "S"), "UCC": ("Ser", "S"),
    "UCA": ("Ser", "S"), "UCG": ("Ser", "S"),

    "UAU": ("Tyr", "Y"), "UAC": ("Tyr", "Y"),
    "UAA": ("Stop", "*"), "UAG": ("Stop", "*"),

    "UGU": ("Cys", "C"), "UGC": ("Cys", "C"),
    "UGA": ("Stop", "*"), "UGG": ("Trp", "W"),

    "CUU": ("Leu", "L"), "CUC": ("Leu", "L"),
    "CUA": ("Leu", "L"), "CUG": ("Leu", "L"),

    "CCU": ("Pro", "P"), "CCC": ("Pro", "P"),
    "CCA": ("Pro", "P"), "CCG": ("Pro", "P"),

    "CAU": ("His", "H"), "CAC": ("His", "H"),
    "CAA": ("Gln", "Q"), "CAG": ("Gln", "Q"),

    "CGU": ("Arg", "R"), "CGC": ("Arg", "R"),
    "CGA": ("Arg", "R"), "CGG": ("Arg", "R"),

    "AUU": ("Ile", "I"), "AUC": ("Ile", "I"),
    "AUA": ("Ile", "I"), "AUG": ("Met", "M"),

    "ACU": ("Thr", "T"), "ACC": ("Thr", "T"),
    "ACA": ("Thr", "T"), "ACG": ("Thr", "T"),

    "AAU": ("Asn", "N"), "AAC": ("Asn", "N"),
    "AAA": ("Lys", "K"), "AAG": ("Lys", "K"),

    "AGU": ("Ser", "S"), "AGC": ("Ser", "S"),
    "AGA": ("Arg", "R"), "AGG": ("Arg", "R"),

    "GUU": ("Val", "V"), "GUC": ("Val", "V"),
    "GUA": ("Val", "V"), "GUG": ("Val", "V"),

    "GCU": ("Ala", "A"), "GCC": ("Ala", "A"),
    "GCA": ("Ala", "A"), "GCG": ("Ala", "A"),

    "GAU": ("Asp", "D"), "GAC": ("Asp", "D"),
    "GAA": ("Glu", "E"), "GAG": ("Glu", "E"),

    "GGU": ("Gly", "G"), "GGC": ("Gly", "G"),
    "GGA": ("Gly", "G"), "GGG": ("Gly", "G")
}


def translate_dna(dna):

    dna = dna.upper().replace(" ", "")

    # Validate DNA
    if not dna:
        raise ValueError("DNA sequence cannot be empty")

    for base in dna:
        if base not in "ATGC":
            raise ValueError("Invalid DNA sequence")

    # Convert DNA to mRNA
    mrna = dna.replace("T", "U")

    # Initialize lists
    amino_acids_3 = []
    amino_acids_1 = []
    translated_codons = []
    stop_codon = ""

    # Read mRNA in groups of 3
    for i in range(0, len(mrna)-2, 3):

        codon = mrna[i:i+3]

        aa_3, aa_1 = codon_table[codon]

        translated_codons.append(codon)
        amino_acids_3.append(aa_3)
        amino_acids_1.append(aa_1)

        # Stop translation at stop codon
        if aa_1 == "*":
           stop_codon = codon
           break

    print(translated_codons)
    print("-".join(amino_acids_3))
    print("".join(amino_acids_1))
    
    return {
        "codons": translated_codons,
        "stop_codon": stop_codon,
        "three_letter": "-".join(amino_acids_3),
        "one_letter": "".join(amino_acids_1)
    }

def orf_finder(dna):
    dna = dna.upper().replace(" ", "")

    start_codon  = "AUG"
    seq = []
    '''for i in range(0, len(mrna)-2,3):
        codon = mrna[i:i+3]
        if codon == start_codon:
            orf_seq = orf_seq + codon
            seq.append(codon)
            break
        else:
            continue'''
    
    pos = dna.find("ATG")
    orf_seq = dna[pos:]
        
    translated_protein = translate_dna(orf_seq)
    
    return {
        "start_position": pos,
        "orf_sequence": orf_seq,
        "protein_sequence": translated_protein
        }

'''result = orf_finder("CCCATGAAAGGGTTTTAAACC")

print("Start position:", result["start_position"])
print("ORF sequence:", result["orf_sequence"])
print("Protein sequence:", result["protein_sequence"])

translate_dna("CCCATGAAAGGGTTTTAAACC")'''

