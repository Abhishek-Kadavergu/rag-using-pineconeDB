from app.vectorstore.pinecone_client import get_index


def delete_document(document_id: str):

    index = get_index()

    index.delete(
        filter={
            "document_id": {"$eq": document_id}
        },
        namespace="documents"
    )

    return True