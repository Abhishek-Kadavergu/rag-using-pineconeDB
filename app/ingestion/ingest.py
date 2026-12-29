import hashlib

from app.vectorstore.vector_store import get_vector_store
from app.ingestion.document_loader import load_pdf
from app.ingestion.text_splitter import split_documents


def generate_chunk_id(chunk, index):

    source = chunk.metadata.get("source", "")
    page = chunk.metadata.get("page", "")

    content = (
        f"{source}:{page}:{index}:{chunk.page_content}"
    )

    return hashlib.sha256(
        content.encode("utf-8")
    ).hexdigest()


def ingest_pdf(file_path: str):

    # 1. Load PDF
    documents = load_pdf(file_path)

    # 2. Split into chunks
    chunks = split_documents(documents)

    # 3. Generate stable IDs
    ids = [
        generate_chunk_id(chunk, i)
        for i, chunk in enumerate(chunks)
    ]

    # 4. Connect to Pinecone
    vector_store = get_vector_store()

    # 5. Generate embeddings and store vectors
    vector_store.add_documents(
        documents=chunks,
        ids=ids
    )

    print(f"Successfully ingested {len(chunks)} chunks!")

    return len(chunks)