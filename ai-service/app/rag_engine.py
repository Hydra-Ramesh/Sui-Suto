"""
RAG Engine for Sui-Suto AI Service
Uses ChromaDB for vector storage and retrieval
"""
import json
import os
import chromadb
from chromadb.config import Settings

KNOWLEDGE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "knowledge_base")
CHROMA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "chroma_db")

# Initialize ChromaDB
client = chromadb.PersistentClient(path=CHROMA_DIR)

def get_or_create_collection():
    """Get or create the knowledge base collection."""
    return client.get_or_create_collection(
        name="sui_suto_knowledge",
        metadata={"hnsw:space": "cosine"}
    )

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> list[str]:
    """Split text into overlapping chunks."""
    chunks = []
    words = text.split()
    for i in range(0, len(words), chunk_size - overlap):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
    return chunks

def load_json_knowledge(filepath: str) -> list[dict]:
    """Load and chunk JSON knowledge base file."""
    with open(filepath, "r") as f:
        data = json.load(f)

    documents = []
    
    # Flatten JSON into readable text chunks
    def flatten_json(obj, prefix=""):
        texts = []
        if isinstance(obj, dict):
            for key, value in obj.items():
                new_prefix = f"{prefix} > {key}" if prefix else key
                if isinstance(value, (str, int, float, bool)):
                    texts.append(f"{new_prefix}: {value}")
                elif isinstance(value, list):
                    for i, item in enumerate(value):
                        if isinstance(item, dict):
                            texts.extend(flatten_json(item, f"{new_prefix}[{i}]"))
                        else:
                            texts.append(f"{new_prefix}: {item}")
                elif isinstance(value, dict):
                    texts.extend(flatten_json(value, new_prefix))
        return texts

    flat_texts = flatten_json(data)
    # Group into logical chunks
    current_chunk = []
    for text in flat_texts:
        current_chunk.append(text)
        if len(" ".join(current_chunk)) > 400:
            documents.append({
                "text": "\n".join(current_chunk),
                "source": os.path.basename(filepath),
                "type": "json_knowledge"
            })
            current_chunk = []
    if current_chunk:
        documents.append({
            "text": "\n".join(current_chunk),
            "source": os.path.basename(filepath),
            "type": "json_knowledge"
        })
    return documents

def load_markdown_knowledge(filepath: str) -> list[dict]:
    """Load and chunk markdown knowledge base file."""
    with open(filepath, "r") as f:
        content = f.read()

    documents = []
    # Split by headers
    sections = content.split("\n## ")
    for section in sections:
        if not section.strip():
            continue
        chunks = chunk_text(section, chunk_size=200, overlap=30)
        for chunk in chunks:
            documents.append({
                "text": chunk.strip(),
                "source": os.path.basename(filepath),
                "type": "markdown_knowledge"
            })
    return documents

def ingest_knowledge_base():
    """Load all knowledge base files into ChromaDB."""
    collection = get_or_create_collection()
    
    # Check if already ingested
    if collection.count() > 0:
        print(f"Knowledge base already loaded ({collection.count()} documents)")
        return collection

    all_docs = []

    if os.path.exists(KNOWLEDGE_DIR):
        for filename in os.listdir(KNOWLEDGE_DIR):
            filepath = os.path.join(KNOWLEDGE_DIR, filename)
            if filename.endswith(".json"):
                all_docs.extend(load_json_knowledge(filepath))
            elif filename.endswith(".md"):
                all_docs.extend(load_markdown_knowledge(filepath))

    if not all_docs:
        print("No knowledge base files found")
        return collection

    # Add to ChromaDB
    ids = [f"doc_{i}" for i in range(len(all_docs))]
    texts = [doc["text"] for doc in all_docs]
    metadatas = [{"source": doc["source"], "type": doc["type"]} for doc in all_docs]

    collection.add(
        documents=texts,
        metadatas=metadatas,
        ids=ids,
    )

    print(f"Ingested {len(all_docs)} documents into ChromaDB")
    return collection

def retrieve_context(query: str, n_results: int = 3) -> str:
    """Retrieve relevant context from the knowledge base."""
    collection = get_or_create_collection()
    
    if collection.count() == 0:
        return ""

    results = collection.query(
        query_texts=[query],
        n_results=min(n_results, collection.count()),
    )

    if not results["documents"] or not results["documents"][0]:
        return ""

    context_parts = []
    for doc, meta in zip(results["documents"][0], results["metadatas"][0]):
        context_parts.append(f"[Source: {meta['source']}]\n{doc}")

    return "\n\n---\n\n".join(context_parts)

def reingest():
    """Force re-ingest of all knowledge base documents."""
    collection = get_or_create_collection()
    # Delete existing
    if collection.count() > 0:
        ids = collection.get()["ids"]
        if ids:
            collection.delete(ids=ids)
    return ingest_knowledge_base()
