from pydantic import BaseModel


class ClassifyRequest(BaseModel):
    text: str


class ClassificationLabel(BaseModel):
    label: str
    confidence: float
    reasoning: str


class ClassificationResponse(BaseModel):
    latency_ms: int
    labels: list[ClassificationLabel]


class SearchRequest(BaseModel):
    query: str


class SearchResult(BaseModel):
    title: str
    relevance_score: float
    source: str
    category: str
    preview: str


class RagRequest(BaseModel):
    question: str


class Citation(BaseModel):
    title: str
    source: str
    quote: str
    score: float


class RagResponse(BaseModel):
    answer: str
    citations: list[Citation]
    follow_ups: list[str]

