import re

with open(r'C:\Users\PC\.gemini\antigravity\brain\d59f79c3-f891-44d2-9fbe-ccc2b301ab19\examen.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Remove all XML tags
text = re.sub(r'<[^>]+>', ' ', text)
# Clean up extra spaces
text = re.sub(r'\s+', ' ', text)

# Find 'Entregables'
idx = text.lower().find('entregable')
if idx != -1:
    print(text[idx:idx+1500])
else:
    print("Not found")
