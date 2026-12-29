from app.vectorstore.pinecone_client import get_index

index = get_index()

index.delete(
    delete_all=True,
    namespace="documents"
)

print("All vectors deleted!")