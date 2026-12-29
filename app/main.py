from contextlib import asynccontextmanager
import tempfile


from app.generation.rag_chain import generate_answer
from fastapi import FastAPI, Request, UploadFile, File, HTTPException

from app.embeddings.embedding_model import get_embedding_model
from app.vectorstore.vector_store import get_vector_store
from app.retrieval.retriever import retrieve_documents
import os
import shutil
from app.ingestion.ingest_document import ingest_document
from fastapi.middleware.cors import CORSMiddleware
from app.ingestion.delete import delete_document



@asynccontextmanager
async def lifespan(app: FastAPI):

    print("Initializing RAG application...")

    # Load embedding model
    get_embedding_model()

    # Initialize vector store
    app.state.vector_store = get_vector_store()

    print("RAG application initialized successfully!")

    yield

    print("Shutting down RAG application...")


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "RAG API is running"}





@app.get("/retrieve")
def retrieve(query: str, request: Request):

    vector_store = request.app.state.vector_store

    results = retrieve_documents(
        vector_store=vector_store,
        query=query,
        k=3
    )

    return [
        {
            "content": doc.page_content,
            "score": score,
            "metadata": doc.metadata
        }
        for doc, score in results
    ]


@app.get("/chat")
def chat(query: str, request: Request):

    vector_store = request.app.state.vector_store

    answer = generate_answer(
        vector_store=vector_store,
        query=query
    )

    return {
        "question": query,
        "answer": answer
    }



@app.post("/ingest")
def ingest(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported"
        )

    temp_path = None

    try:
        # Create a temporary PDF file
        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".pdf"
        ) as temp_file:

            temp_path = temp_file.name

            shutil.copyfileobj(file.file, temp_file)

        # Ingest PDF into Pinecone
        result = ingest_document(temp_path)

        return {
            "message": "Document ingested successfully",
            **result
        }

    finally:
        # Delete temporary PDF
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

        file.file.close()




@app.delete("/documents/{document_id}")
def remove_document(document_id: str):

    delete_document(document_id)

    return {
        "message": "Document deleted successfully",
        "document_id": document_id
    }