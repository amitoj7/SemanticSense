# SemanticSense

**Enterprise Knowledge Intelligence powered by retrieval-augmented AI.**

SemanticSense is a full-stack AI knowledge platform for classifying documents, retrieving high-signal evidence, generating grounded answers, explaining model decisions, and monitoring AI system quality through executive analytics.

It is built as a production-shaped system, not a static mockup: typed Next.js UI, reusable product components, API contracts, FastAPI services, sample enterprise datasets, Docker support, Railway deployment config, and CI validation.

![SemanticSense logo](frontend/public/semanticsense-logo.svg)

## What It Does

- Upload, classify, and manage enterprise documents.
- Predict multiple categories with confidence scores and explainability.
- Search semantically across documents instead of relying on keyword matches.
- Retrieve context through a vector-search-shaped pipeline.
- Generate RAG responses with citations and follow-up prompts.
- Inspect important keywords, attention-style heatmaps, and category reasoning.
- Monitor latency, throughput, confidence, recall, usage, and error rates.

## Product Workflow

```mermaid
flowchart LR
  A["Enterprise documents"] --> B["Text normalization"]
  B --> C["DistilBERT-style multi-label classifier"]
  B --> D["BGE-M3-style embedding layer"]
  D --> E["FAISS-style vector index"]
  E --> F["Retriever"]
  C --> G["Context builder"]
  F --> G
  G --> H["Grounded RAG answer"]
  H --> I["Citations + explainability + analytics"]
```

## Architecture

```mermaid
flowchart TB
  subgraph Frontend["Next.js 15 Frontend"]
    UI["Landing page + SaaS dashboard"]
    Hooks["React Query API hooks"]
    Charts["Recharts analytics"]
    XAI["Explainable AI views"]
  end

  subgraph Backend["FastAPI Backend"]
    API["REST endpoints"]
    Classifier["Classification service"]
    Search["Semantic search service"]
    RAG["RAG orchestration service"]
  end

  subgraph ML["Model Layer"]
    DistilBERT["DistilBERT fine-tuning path"]
    BGE["BGE-M3 embeddings path"]
    FAISS["FAISS vector retrieval path"]
  end

  UI --> Hooks --> API
  API --> Classifier --> DistilBERT
  API --> Search --> BGE --> FAISS
  API --> RAG --> Search
  API --> Charts
  API --> XAI
```

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js 15 App Router, TypeScript, TailwindCSS, React Query |
| UI | Premium responsive layout, custom SVG logo, Lucide icons, shadcn-inspired components |
| Motion/Charts | CSS micro-interactions, Recharts dashboards |
| Backend | FastAPI, Pydantic, deterministic mock ML services |
| ML Path | DistilBERT, BGE-M3, FAISS, RAG orchestration |
| Deployment | Railway, Docker, Docker Compose |
| Quality | ESLint, TypeScript, production Next build, Python compile check |

## Pages

- `/` - premium landing page, product narrative, architecture, research highlights
- `/platform` - executive AI dashboard
- `/platform/classification` - multi-label classification workspace
- `/platform/search` - Perplexity-style semantic search
- `/platform/rag` - grounded RAG chat with citations
- `/platform/analytics` - KPI and performance analytics
- `/platform/datasets` - dataset registry and coverage
- `/platform/xai` - explainability module
- `/platform/monitoring` - operations dashboard
- `/platform/settings` - model and enterprise controls

## Benchmarks and Data

SemanticSense is structured around recognized NLP and retrieval benchmarks:

- **RCV1-v2** for multi-label classification: 800,000+ Reuters articles and 100+ categories.
- **MS MARCO** for retrieval: millions of search queries and passages.

Displayed target metrics:

- F1 Score: `0.89+`
- Retrieval Recall@10: `92%`
- Hallucination reduction: `35%`
- Search latency: `<150ms`
- Query coverage: `95%`

## Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Open [http://localhost:8000/docs](http://localhost:8000/docs).

## Quality Checks

```bash
cd frontend
npm run lint
npm run typecheck
npm run build

cd ../backend
python -m py_compile app/*.py
```

## Railway Deployment

This repository includes `railway.json` for one-click deployment of the Next.js frontend from the repository root.

Build command:

```bash
npm --prefix frontend ci && npm --prefix frontend run build
```

Start command:

```bash
npm --prefix frontend run start -- --hostname 0.0.0.0 --port $PORT
```

To deploy FastAPI as a second Railway service, point the service at `backend/` and use:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

## Docker

```bash
docker compose up --build
```

Frontend: [http://localhost:3000](http://localhost:3000)  
Backend: [http://localhost:8000](http://localhost:8000)

## Real ML Integration

The backend currently uses deterministic mock services in `backend/app/mock_ml.py` so the project runs immediately. To connect real inference:

1. Replace `classify_text` with a DistilBERT multi-label classifier fine-tuned on RCV1-v2.
2. Replace `semantic_search` with BGE-M3 embeddings stored in FAISS.
3. Replace `rag_answer` with an LLM call that receives retrieved chunks and citation metadata.
4. Keep the Pydantic schemas stable so the frontend contract remains unchanged.

## Repository Workflow

```mermaid
flowchart LR
  A["Feature branch"] --> B["ESLint"]
  B --> C["TypeScript"]
  C --> D["Next production build"]
  D --> E["Backend compile check"]
  E --> F["Deploy to Railway"]
```

## Built By

Made with love by **Amitoj Singh**, 2026.
