import sys
import zipfile
import re
import os

def extract_text_from_pptx(pptx_path):
    if not os.path.exists(pptx_path):
        print(f"File not found: {pptx_path}")
        return

    try:
        with zipfile.ZipFile(pptx_path, 'r') as z:
            # Find all slides
            slide_files = [f for f in z.namelist() if f.startswith('ppt/slides/slide') and f.endswith('.xml')]
            # Sort them by slide number (e.g., slide1.xml, slide2.xml)
            slide_files.sort(key=lambda x: int(re.search(r'slide(\d+)\.xml', x).group(1)))
            
            # Also find notes pages
            notes_files = [f for f in z.namelist() if f.startswith('ppt/notesSlides/notesSlide') and f.endswith('.xml')]
            
            for i, slide in enumerate(slide_files):
                print(f"--- SLIDE {i+1} ---")
                xml_content = z.read(slide).decode('utf-8')
                # Extract text using a simple regex to get text inside a:t elements
                text_blocks = re.findall(r'<a:t>(.*?)</a:t>', xml_content)
                print("Text: " + " ".join(text_blocks))
                
                # Check for corresponding notes
                notes_name = f'ppt/notesSlides/notesSlide{i+1}.xml'
                if notes_name in notes_files:
                    notes_xml = z.read(notes_name).decode('utf-8')
                    notes_text = re.findall(r'<a:t>(.*?)</a:t>', notes_xml)
                    print("\n[AUTHOR NOTES]:")
                    print(" ".join(notes_text))
                print("\n")
                
    except Exception as e:
        print(f"Error extracting {pptx_path}: {str(e)}")

if __name__ == "__main__":
    extract_text_from_pptx(sys.argv[1])
