from __future__ import annotations

from time import perf_counter

from .schemas import Citation, ClassificationLabel, ClassificationResponse, RagResponse, SearchResult


DOCUMENTS = [
    SearchResult(
        title="Q2 Supplier Concentration Risk Memo",
        relevance_score=0.94,
        source="Board Intelligence",
        category="Supply Chain",
        preview="Three component suppliers represent 61% of constrained inventory exposure across APAC lanes.",
    ),
    SearchResult(
        title="Cloud Security Incident Retrospective",
        relevance_score=0.91,
        source="Security Operations",
        category="Cybersecurity",
        preview="The anomaly originated from an over-permissive workload identity and was contained in 17 minutes.",
    ),
    SearchResult(
        title="Revenue Recognition Policy Update",
        relevance_score=0.88,
        source="Finance Controls",
        category="Corporate Finance",
        preview="New multi-year enterprise contracts require automated review before close to avoid deferred revenue drift.",
    ),
    SearchResult(
        title="European AI Act Readiness Assessment",
        relevance_score=0.86,
        source="Legal Research",
        category="Regulatory Risk",
        preview="High-risk model inventory coverage improved to 95%, with remaining gaps concentrated in vendor systems.",
    ),
]


def classify_text(text: str) -> ClassificationResponse:
    start = perf_counter()
    lowered = text.lower()
    labels = [
        ("Corporate Finance", "revenue", 0.89),
        ("Regulatory Risk", "risk", 0.92),
        ("Supply Chain", "supplier", 0.87),
        ("Cybersecurity", "security", 0.85),
        ("Market Intelligence", "market", 0.78),
    ]
    scored = []
    for label, keyword, baseline in labels:
        boost = 0.06 if keyword in lowered else 0.0
        scored.append(
            ClassificationLabel(
                label=label,
                confidence=min(0.98, baseline + boost),
                reasoning=f"Detected terminology and context aligned with {label.lower()} decision workflows.",
            )
        )
    elapsed_ms = max(95, int((perf_counter() - start) * 1000) + 104)
    return ClassificationResponse(latency_ms=elapsed_ms, labels=sorted(scored, key=lambda item: item.confidence, reverse=True)[:4])


def semantic_search(query: str) -> list[SearchResult]:
    lowered = query.lower()
    results = []
    for index, document in enumerate(DOCUMENTS):
        boost = 0.03 if document.category.lower().split()[0] in lowered else 0
        results.append(document.model_copy(update={"relevance_score": min(0.98, document.relevance_score + boost - index * 0.004)}))
    return sorted(results, key=lambda item: item.relevance_score, reverse=True)


def rag_answer(question: str) -> RagResponse:
    top_sources = semantic_search(question)[:3]
    return RagResponse(
        answer=(
            "The strongest evidence points to a cross-functional operational risk pattern across supplier exposure, "
            "cloud identity controls, and regulatory readiness. SemanticSense recommends prioritizing supplier redundancy, "
            "access-policy remediation, and executive-level AI governance reporting."
        ),
        citations=[Citation(title=item.title, source=item.source, quote=item.preview, score=item.relevance_score) for item in top_sources],
        follow_ups=[
            "Which business units are most exposed?",
            "Show highest confidence evidence only",
            "Convert this into an executive summary",
        ],
    )

