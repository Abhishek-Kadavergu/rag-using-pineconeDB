


def retrieve_documents(vector_store, query: str, k: int = 3):

    results = vector_store.similarity_search_with_score(
        query=query,
        k=k
    )

    return results