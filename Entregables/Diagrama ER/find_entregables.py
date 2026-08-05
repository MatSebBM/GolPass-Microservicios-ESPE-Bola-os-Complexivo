import re

out_path = r'C:\Users\PC\.gemini\antigravity\brain\d59f79c3-f891-44d2-9fbe-ccc2b301ab19\examen.txt'
with open(out_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()
    
for i, line in enumerate(lines):
    if 'entregable' in line.lower() or 'evidencia' in line.lower() or 'entregar' in line.lower() or 'rúbrica' in line.lower() or 'rubrica' in line.lower():
        # print context around the match
        start = max(0, i - 5)
        end = min(len(lines), i + 20)
        print(f"--- Match at line {i} ---")
        for j in range(start, end):
            print(f"{j}: {lines[j].strip()}")
        print("\n\n")
