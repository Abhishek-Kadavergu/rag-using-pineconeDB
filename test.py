from app.retrieval.retriever import retrieve_documents


query = "What projects have I developed?"

results = retrieve_documents(
    query=query,
    k=3
)

for i, (doc, score) in enumerate(results):

    print(f"\n--- Result {i + 1} ---")

    print("Score:", score)

    print("Content:")
    print(doc.page_content)

    print("Metadata:")
    print(doc.metadata)