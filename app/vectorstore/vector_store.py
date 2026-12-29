from functools import lru_cache

from langchain_pinecone import PineconeVectorStore

from app.core.config import PINECONE_INDEX_NAME
from app.vectorstore.pinecone_client import get_index
from app.embeddings.embedding_model import get_embedding_model

@lru_cache(maxsize=1)
def get_vector_store():

    embeddings = get_embedding_model()

    index = get_index()

    vector_store = PineconeVectorStore(
        index=index,
        embedding=embeddings,
        namespace="documents"
    )

    return vector_store