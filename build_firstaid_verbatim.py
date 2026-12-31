import json, re, os

raw = open("extracted_raw/first_aid_ocr.txt", encoding="utf-8").read()
topics = json.load(open("data/topics.json", encoding="utf-8"))

# Split by page markers
pages = re.split(r'===== PAGE .*? =====', raw)
pages = [p.strip() for p in pages if p.strip()]
print("Total OCR pages:", len(pages))

# Helper to find page ranges by keyword in page text
def find_pages(keywords, start_default=1):
    hits = []
    for idx, text in enumerate(pages, start=1):
        up = text.upper()
        if any(k.upper() in up for k in keywords):
            hits.append(idx)
    return hits

# Print first 3 lines of every page to see structure
for idx, text in enumerate(pages, start=1):
    lines = [l.strip() for l in text.splitlines() if l.strip() and l.strip() != "- L"]
    first = lines[0][:75] if lines else ""
    print(f"Page {idx}: {first}")

# Save pages overview for mapping
json.dump(pages, open("extracted_raw/firstaid_pages.json", "w"), ensure_ascii=False, indent=2)
