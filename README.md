# RAG Document Assistant

A retrieval-augmented generation (RAG) app that lets you upload PDF documents and ask questions about their contents. The backend is built with FastAPI, LangChain, Pinecone, and Groq; the frontend uses React and Vite.

## How it works

1. Upload a PDF in the frontend.
2. The API extracts its text and splits it into 500-character chunks with 200-character overlap.
3. Sentence Transformers creates embeddings locally; the chunks and metadata are stored in Pinecone.
4. For a question, the app retrieves the three most similar chunks and sends them as context to Groq.
5. The assistant responds using the retrieved context.

## Requirements

- Python 3.12
- Node.js and npm
- Groq and Pinecone API keys
- A Pinecone index named `rag-documents` with 384 dimensions, cosine metric, and AWS `us-east-1` region

Create the Pinecone index before starting the backend if it does not already exist.

## Configure environment

Create a `.env` file in the project root:

```env
GROQ_API_KEY=
PINECONE_API_KEY=
```

Add your own keys locally. Do not commit `.env` or paste API keys into source files.

## Run the backend

From the project root, create and activate a virtual environment, then install dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Start the API:

```powershell
uvicorn app.main:app --reload
```

The API runs at `http://127.0.0.1:8000`; interactive API documentation is at `http://127.0.0.1:8000/docs`.

## Run the frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The frontend calls the backend at `http://127.0.0.1:8000`.
