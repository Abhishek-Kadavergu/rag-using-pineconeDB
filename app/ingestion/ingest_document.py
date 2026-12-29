import hashlib
import uuid
from pathlib import Path

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from app.vectorstore.vector_store import get_vector_store


def ingest_document(file_path: str):

    # Generate a unique ID for this document
    document_id = str(uuid.uuid4())
    filename = Path(file_path).name

    # Load PDF
    loader = PyPDFLoader(file_path)
    documents = loader.load()

    # Split into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=200
    )

    chunks = splitter.split_documents(documents)

    # Generate chunk IDs and attach document metadata
    ids = []

    for i, chunk in enumerate(chunks):

        chunk.metadata["document_id"] = document_id
        chunk.metadata["filename"] = filename

        content = f"{document_id}:{i}:{chunk.page_content}"
        chunk_id = hashlib.sha256(content.encode()).hexdigest()

        ids.append(chunk_id)

    # Store in Pinecone
    vector_store = get_vector_store()
    vector_store.add_documents(
        documents=chunks,
        ids=ids
    )

    return {
        "document_id": document_id,
        "filename": filename,
        "chunks_added": len(chunks)
    }