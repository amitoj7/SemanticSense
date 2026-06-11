from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .mock_ml import classify_text, rag_answer, semantic_search
from .schemas import ClassifyRequest, ClassificationResponse, RagRequest, RagResponse, SearchRequest, SearchResult

app = FastAPI(title="SemanticSense API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "semanticsense-api"}


@app.post("/classify", response_model=ClassificationResponse)
def classify(payload: ClassifyRequest) -> ClassificationResponse:
    return classify_text(payload.text)


@app.post("/search", response_model=list[SearchResult])
def search(payload: SearchRequest) -> list[SearchResult]:
    return semantic_search(payload.query)


@app.post("/rag", response_model=RagResponse)
def rag(payload: RagRequest) -> RagResponse:
    return rag_answer(payload.question)


@app.get("/analytics")
def analytics() -> dict[str, object]:
    return {
        "f1_score": 0.89,
        "recall_at_10": 0.92,
        "hallucination_reduction": 0.35,
        "search_latency_ms": 128,
        "query_coverage": 0.95,
    }

