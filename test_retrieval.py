import time

from app.embeddings.embedding_model import get_embedding_model
from app.vectorstore.pinecone_client import get_index

query = "What projects have I developed?"

embeddings = get_embedding_model()
index = get_index()

# Warm-up
query_vector = embeddings.embed_query(query)
index.query(
    vector=query_vector,
    top_k=3,
    namespace="documents",
    include_metadata=True
)

# Benchmark
for i in range(5):
    start = time.perf_counter()

    query_vector = embeddings.embed_query(query)

    embedding_time = time.perf_counter()

    index.query(
        vector=query_vector,
        top_k=3,
        namespace="documents",
        include_metadata=True
    )

    end = time.perf_counter()

    print(
        f"Run {i + 1}: "
        f"Embedding={(embedding_time - start) * 1000:.2f} ms | "
        f"Pinecone={(end - embedding_time) * 1000:.2f} ms | "
        f"Total={(end - start) * 1000:.2f} ms"
    )