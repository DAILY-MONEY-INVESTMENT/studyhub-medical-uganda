import zipfile, re, json, os, glob
import xml.etree.ElementTree as ET

folder = os.path.expanduser("~/storage/shared/AAAAA/web notes/1.1")
files = glob.glob(os.path.join(folder, "*anatomy*")) + glob.glob(os.path.join(folder, "*Anatomy*"))
if not files:
    print("❌ Could not find anatomy file in:", folder)
    print("Files there:", os.listdir(folder) if os.path.exists(folder) else "FOLDER NOT FOUND")
    raise SystemExit(1)

pptx_path = files[0]
print("Reading:", pptx_path)

zf = zipfile.ZipFile(pptx_path)
ns = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main'}

slides_list = []
for name in zf.namelist():
    m = re.match(r'ppt/slides/slide(\d+)\.xml$', name)
    if m:
        slides_list.append((int(m.group(1)), name))

slides_list.sort(key=lambda x: x[0])
print("Total slides found:", len(slides_list))

slides = {}
for num, path in slides_list:
    root = ET.fromstring(zf.read(path))
    lines = []
    for p in root.findall('.//a:p', ns):
        text = "".join(t.text for t in p.findall('.//a:t', ns) if t.text).strip()
        if text:
            lines.append(text)
    slides[str(num)] = lines

with open("extracted_anatomy1.json", "w", encoding="utf-8") as f:
    json.dump(slides, f, ensure_ascii=False, indent=2)

print("✅ Saved extracted_anatomy1.json")
print("\n--- SLIDE HEADINGS (every 10th + keyword hits) ---")
keywords = ["CELL", "TISSUE", "BLOOD", "HEART", "CARDIO", "LYMPH", "DIGEST", "SKELET", "MUSC", "FIRST AID", "FRACTURE", "BURN", "SHOCK", "CPR", "BLEED"]
for n in sorted(int(k) for k in slides.keys()):
    lines = slides[str(n)]
    first = lines[0] if lines else ""
    if n <= 25 or n % 15 == 0 or any(k in first.upper() for k in keywords):
        print(f"Slide {n}: {first[:75]}")
