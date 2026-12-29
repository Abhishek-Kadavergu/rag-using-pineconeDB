from app.ingestion.document_loader import load_pdf
from app.ingestion.text_splitter import split_documents

PDF_PATH = "app/documents/sample.pdf"

documents = load_pdf(PDF_PATH)
# print(documents)
print("Total pages:", len(documents))

chunks = split_documents(documents)

print("Total chunks:", len(chunks))

for i, chunk in enumerate(chunks[:3]):

    print(f"\n--- Chunk {i + 1} ---")
    print(chunk.page_content)
