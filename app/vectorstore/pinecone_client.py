from pinecone import Pinecone, ServerlessSpec

from app.core.config import (
    PINECONE_API_KEY,
    PINECONE_INDEX_NAME
)

pc = Pinecone(api_key=PINECONE_API_KEY)


def create_index():

    existing_indexes = [
        index.name for index in pc.list_indexes()
    ]

    if PINECONE_INDEX_NAME not in existing_indexes:

        pc.create_index(
            name=PINECONE_INDEX_NAME,
            dimension=384,
            metric="cosine",
            spec=ServerlessSpec(
                cloud="aws",
                region="us-east-1"
            )
        )

        print("Pinecone index created successfully!")

    else:
        print("Index already exists!")


def get_index():
    return pc.Index(PINECONE_INDEX_NAME)