import sys
import zipfile
import re
import os

def extract_text_from_docx(docx_path):
    if not os.path.exists(docx_path):
        print(f"File not found: {docx_path}")
        return

    out_path = r'C:\Users\PC\.gemini\antigravity\brain\d59f79c3-f891-44d2-9fbe-ccc2b301ab19\examen.txt'
    try:
        with zipfile.ZipFile(docx_path, 'r') as z:
            xml_content = z.read('word/document.xml').decode('utf-8')
            # Extract text
            text_blocks = re.findall(r'<w:t(?:[^>]*)>(.*?)</w:t>', xml_content)
            
            with open(out_path, 'w', encoding='utf-8') as f:
                f.write("\n".join(text_blocks))
            print(f"Successfully wrote to {out_path}")
                
    except Exception as e:
        print(f"Error extracting {docx_path}: {str(e)}")

if __name__ == "__main__":
    extract_text_from_docx(sys.argv[1])
