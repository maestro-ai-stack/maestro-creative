# PDF Manipulation Reference

Tools and techniques for general-purpose PDF processing beyond XeLaTeX document
generation. For form filling, see `forms.md`. For advanced JavaScript libraries
(pdf-lib) and pypdfium2, see `reference.md`.

--------------------------------------------------------------------------------

## pypdf -- Basic Operations

```python
from pypdf import PdfReader, PdfWriter

# Read and extract text
reader = PdfReader("document.pdf")
for page in reader.pages:
    print(page.extract_text())

# Merge PDFs
writer = PdfWriter()
for pdf_file in ["doc1.pdf", "doc2.pdf", "doc3.pdf"]:
    for page in PdfReader(pdf_file).pages:
        writer.add_page(page)
with open("merged.pdf", "wb") as f:
    writer.write(f)

# Split PDF (one page per file)
reader = PdfReader("input.pdf")
for i, page in enumerate(reader.pages):
    w = PdfWriter()
    w.add_page(page)
    with open(f"page_{i+1}.pdf", "wb") as f:
        w.write(f)

# Rotate pages
page = PdfReader("input.pdf").pages[0]
page.rotate(90)

# Extract metadata
meta = PdfReader("document.pdf").metadata
print(f"Title: {meta.title}, Author: {meta.author}")

# Encrypt / decrypt
writer.encrypt("userpassword", "ownerpassword")

# Add watermark
watermark = PdfReader("watermark.pdf").pages[0]
for page in PdfReader("document.pdf").pages:
    page.merge_page(watermark)
    writer.add_page(page)
```

--------------------------------------------------------------------------------

## pdfplumber -- Text and Table Extraction

```python
import pdfplumber
import pandas as pd

with pdfplumber.open("document.pdf") as pdf:
    for page in pdf.pages:
        # Extract text preserving layout
        print(page.extract_text())

        # Extract tables -> list of lists
        for table in page.extract_tables():
            df = pd.DataFrame(table[1:], columns=table[0])
            print(df)
```

--------------------------------------------------------------------------------

## reportlab -- Create PDFs Programmatically

Use for simple PDF creation (CVs, receipts, simple reports) when XeLaTeX is
overkill.

```python
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet

doc = SimpleDocTemplate("output.pdf", pagesize=letter)
styles = getSampleStyleSheet()
story = [
    Paragraph("Report Title", styles['Title']),
    Spacer(1, 12),
    Paragraph("Body text content.", styles['Normal']),
    PageBreak(),
    Paragraph("Page 2", styles['Heading1']),
]
doc.build(story)
```

--------------------------------------------------------------------------------

## CLI Tools

```bash
# pdftotext (poppler-utils) -- extract text
pdftotext input.pdf output.txt
pdftotext -layout input.pdf output.txt       # preserve layout
pdftotext -f 1 -l 5 input.pdf output.txt     # pages 1-5

# qpdf -- merge, split, rotate, decrypt
qpdf --empty --pages file1.pdf file2.pdf -- merged.pdf
qpdf input.pdf --pages . 1-5 -- pages1-5.pdf
qpdf input.pdf output.pdf --rotate=+90:1
qpdf --password=pw --decrypt encrypted.pdf decrypted.pdf

# pdftk (if available)
pdftk file1.pdf file2.pdf cat output merged.pdf
pdftk input.pdf burst                         # split all pages

# pdfimages -- extract images
pdfimages -j input.pdf output_prefix
```

--------------------------------------------------------------------------------

## OCR for Scanned PDFs (pytesseract)

```python
import pytesseract
from pdf2image import convert_from_path

images = convert_from_path('scanned.pdf')
for i, image in enumerate(images):
    text = pytesseract.image_to_string(image)
    print(f"Page {i+1}:\n{text}")
```

--------------------------------------------------------------------------------

## Quick Reference

| Task               | Best Tool     | Key API / Command                   |
|--------------------|---------------|-------------------------------------|
| Merge PDFs         | pypdf         | `writer.add_page(page)`            |
| Split PDFs         | pypdf         | One page per PdfWriter              |
| Extract text       | pdfplumber    | `page.extract_text()`              |
| Extract tables     | pdfplumber    | `page.extract_tables()`            |
| Create simple PDFs | reportlab     | Canvas or Platypus                  |
| CLI merge/split    | qpdf          | `qpdf --empty --pages ...`         |
| OCR scanned PDFs   | pytesseract   | Convert to image first              |
| Fill PDF forms     | pypdf/pdf-lib | See `forms.md`                      |
| Official documents | XeLaTeX       | See main `SKILL.md`                 |
