from app.llm.groq import llm
from app.generation.prompt import SYSTEM_PROMPT
from app.retrieval.retriever import retrieve_documents


def generate_answer(vector_store, query: str):

    # Retrieve relevant documents
    results = retrieve_documents(
        vector_store=vector_store,
        query=query,
        k=3
    )

    # Build context
    context = "\n\n".join(
        doc.page_content for doc, score in results
    )

    # Build prompt
    prompt = f"""
            {SYSTEM_PROMPT}

            User Question:
            {query}

            Answer:
            """

    # Generate response
    response = llm.invoke(
        prompt.format(context=context)
    )

    return response.content