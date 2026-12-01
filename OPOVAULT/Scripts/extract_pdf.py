#!/usr/bin/env python3
"""Extreu el text d'un PDF pàgina a pàgina (per regenerar el temari des dels manuals New).

Ús:  python extract_pdf.py <ruta.pdf>
Requereix pypdf (crear venv al scratchpad: python3 -m venv env && env/bin/pip install pypdf).
"""
import sys
from pypdf import PdfReader

r = PdfReader(sys.argv[1])
print(f"### PÀGINES: {len(r.pages)} ###\n")
for i, p in enumerate(r.pages):
    t = p.extract_text() or ""
    print(f"\n===== PÀG {i+1} =====\n{t}")
